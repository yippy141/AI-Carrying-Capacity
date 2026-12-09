import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { BASELINE, COUNTRIES, PARAMETERS, SECTORS, VERSION, ces, ceiling, configuredActors, exportRun, frontierAt, parseSharedRun, shareHash, simulate, validateControls, type Controls, type Run } from "./conversionEngine.ts";

const close = (a: number, b: number) => assert.ok(Math.abs(a-b) <= 1e-10 * Math.max(1, Math.abs(a), Math.abs(b)), `${a} != ${b}`);
function compare(actual: unknown, expected: unknown): void {
  if (typeof actual === "number" && typeof expected === "number") { close(actual, expected); return; }
  if (actual && expected && typeof actual === "object" && typeof expected === "object") {
    assert.deepEqual(Object.keys(actual), Object.keys(expected));
    for (const key of Object.keys(actual)) compare((actual as Record<string, unknown>)[key], (expected as Record<string, unknown>)[key]);
  } else assert.equal(actual, expected);
}
const variations: Partial<Controls>[] = [
  {}, {trajectory:"conservative"}, {trajectory:"rapid"}, {diffusionLag:0}, {diffusionLag:2}, {diffusionLag:3},
  {usReform:1}, {chinaAdaptation:-1}, {chinaAdaptation:1}, {verification:true}, {bypass:true},
  {softwareFeedback:false}, {bypass:true,bypassFailure:true}, {bypass:true,bypassDelay:5},
  {trajectory:"rapid",verification:true,bypass:true,chinaAdaptation:1,usReform:1},
  {trajectory:"conservative",diffusionLag:3,chinaAdaptation:-1,softwareFeedback:false}
];

test("independent Python mirror agrees on every output field in 16 scenarios", () => {
  const inputs = variations.map(v => ({...BASELINE,...v}));
  const python = JSON.parse(execFileSync("python3", ["scripts/acm_engine.py"], {input:JSON.stringify(inputs),maxBuffer:64*1024*1024}).toString()) as Run[];
  inputs.forEach((input,i) => compare(simulate(input), python[i]));
});
test("trajectory anchors, early doubling, and monotone reference scenarios", () => {
  for (const trajectory of ["conservative","baseline","rapid"] as const) {
    close(frontierAt(2025,trajectory),1); close(frontierAt(2020,trajectory),1);
    const values=Array.from({length:41},(_,i)=>frontierAt(2025+i/4,trajectory));
    assert.ok(values.every((v,i)=>i===0 || v>=values[i-1]));
  }
  close(frontierAt(2035,"conservative"),4.5);close(frontierAt(2035,"baseline"),18);
  close(frontierAt(2025+7/12,"baseline"),2);close(frontierAt(2030,"rapid"),60);close(frontierAt(2035,"rapid"),150);
});
test("correct CES limit, unit reference, and diminishing cognitive returns", () => {
  for (const s of Object.values(PARAMETERS.sectors)) {
    close(ces(1,1,s.alpha,s.sigma),1);
    const limit=ceiling(1,s.alpha,s.sigma);
    assert.ok(limit>1 && ces(50,1,s.alpha,s.sigma)<limit);
    close(ces(1e60,1,s.alpha,s.sigma),limit);
    assert.ok(ces(51,1,s.alpha,s.sigma)-ces(50,1,s.alpha,s.sigma) < ces(2,1,s.alpha,s.sigma)-1);
  }
  close(ces(50,1,.82,.65),10.650744914874245);
  close(ces(50,1,.25,.32),1.1449275074404017);
});
test("actor-relative baseline is one; stocks retain common sector units", () => {
  const r=simulate();
  assert.equal(r.snapshots.length,41);assert.equal(r.snapshots[40].year,2035);
  for(const c of COUNTRIES)for(const s of SECTORS)close(r.snapshots[0].actors[c].domains[s].speedup,1);
  for(const s of SECTORS){close(r.snapshots[0].actors.US.domains[s].capacity,100);close(r.snapshots[0].actors.US.domains[s].cognitive,1);}
  assert.notEqual(r.snapshots[0].actors.CN.domains.robotics_mfg.capacity,100);
});
test("equal parameters produce equal trajectories; labels never change the kernel", () => {
  const c={...BASELINE,bypass:true};
  const a=configuredActors(c);a.CN=structuredClone(a.US);
  const r=simulate(c,a);
  for(const row of r.snapshots) assert.deepEqual(row.actors.US,row.actors.CN);
  assert.ok(Object.values(r.crossovers).every(v=>v===null));
  const original=configuredActors(c), before=JSON.stringify(original);
  const first=simulate(c,original), swapped=simulate(c,{US:original.CN,CN:original.US});
  for(let i=0;i<41;i++){assert.deepEqual(first.snapshots[i].actors.US,swapped.snapshots[i].actors.CN);assert.deepEqual(first.snapshots[i].actors.CN,swapped.snapshots[i].actors.US);}
  assert.equal(JSON.stringify(original),before);
});
test("pipeline conservation and commissioning use opening stocks; all stage floors hold", () => {
  for(const v of variations){
    const r=simulate({...BASELINE,...v});
    for(let i=0;i<40;i++)for(const c of COUNTRIES)for(const s of SECTORS){
      const d=r.snapshots[i].actors[c].domains[s], next=r.snapshots[i+1].actors[c].domains[s];
      close(next.pipeline-d.pipeline,(d.starts-d.completions)*.25);
      close(next.capacity-d.capacity,(d.completions-d.depreciation)*.25);
      close(next.pipeline+next.capacity-d.pipeline-d.capacity,(d.starts-d.depreciation)*.25);
      assert.ok(d.pipeline>=0 && d.capacity>=0 && d.duration>=.25);
      for(const stage of d.stages) assert.ok(stage.duration>=stage.floor);
      if(i===0)close(d.completions,0);
    }
  }
});
test("zero investment gives no new commissions; fusion research cannot energize grid", () => {
  const a=configuredActors({...BASELINE});for(const c of COUNTRIES)a[c].investment.fill(0);
  const r=simulate({...BASELINE},a);
  for(const row of r.snapshots)for(const c of COUNTRIES)for(const s of SECTORS)close(row.actors[c].domains[s].completions,0);
  const normal=simulate(), b=configuredActors({...BASELINE});b.US.investment[3]*=100;
  const moreFusion=simulate({...BASELINE},b);
  for(let i=0;i<41;i++){
    close(normal.snapshots[i].actors.US.compute,moreFusion.snapshots[i].actors.US.compute);
    close(normal.snapshots[i].actors.US.domains.grid_energy.capacity,moreFusion.snapshots[i].actors.US.domains.grid_energy.capacity);
  }
});
test("permitting changes serial latency, not CES factors; supply changes factors, not latency", () => {
  const base=simulate().snapshots[0], reform=simulate({...BASELINE,usReform:1}).snapshots[0];
  close(base.actors.US.domains.robotics_mfg.velocity,reform.actors.US.domains.robotics_mfg.velocity);
  assert.ok(reform.actors.US.domains.robotics_mfg.duration<base.actors.US.domains.robotics_mfg.duration);
  const a=configuredActors({...BASELINE});a.US.roboticsSupply=1;
  const supply=simulate({...BASELINE},a).snapshots[0].actors.US.domains.robotics_mfg;
  close(supply.duration,base.actors.US.domains.robotics_mfg.duration);
  assert.ok(supply.velocity>base.actors.US.domains.robotics_mfg.velocity);
});
test("bypass has an elapsed-time gate; delay and failure cannot grant early relief", () => {
  const off=simulate(), on=simulate({...BASELINE,bypass:true}), failed=simulate({...BASELINE,bypass:true,bypassFailure:true}), delayed=simulate({...BASELINE,bypass:true,bypassDelay:5});
  for(const c of COUNTRIES){
    const end=on.snapshots[40].actors[c];assert.notEqual(end.discovery,null);close(end.qualification!-end.discovery!,3);
    for(let i=0;i<41;i++){
      const row=on.snapshots[i];
      if(row.year<end.qualification!)assert.deepEqual(row.actors[c].domains,off.snapshots[i].actors[c].domains);
      assert.deepEqual(failed.snapshots[i].actors[c].domains,off.snapshots[i].actors[c].domains);
      if(row.year<end.qualification!+5)assert.deepEqual(delayed.snapshots[i].actors[c].domains,off.snapshots[i].actors[c].domains);
    }
  }
  assert.ok(on.snapshots[40].actors.US.domains.robotics_mfg.capacity>off.snapshots[40].actors.US.domains.robotics_mfg.capacity);
});
test("country controls move crossings; no-crossover and reversed advantages are supported", () => {
  const base=simulate();
  for(const controls of [{diffusionLag:2},{usReform:1},{chinaAdaptation:-1}]) {
    const r=simulate({...BASELINE,...controls});
    assert.ok(r.crossovers.robotics_mfg!>base.crossovers.robotics_mfg!);
    assert.notEqual(r.snapshots[40].actors.US.domains.robotics_mfg.capacity+r.snapshots[40].actors.CN.domains.robotics_mfg.capacity,base.snapshots[40].actors.US.domains.robotics_mfg.capacity+base.snapshots[40].actors.CN.domains.robotics_mfg.capacity);
  }
  assert.equal(base.crossovers.software_rd,null);
  const a=configuredActors({...BASELINE});a.US.investment=a.US.investment.map(v=>v*4);a.CN.chipGrowth=.03;
  assert.equal(simulate({...BASELINE},a).crossovers.robotics_mfg,null);
});
test("share and exported inputs reproduce; malformed and stale runs fail", () => {
  const c={...BASELINE,bypass:true,chinaAdaptation:-1};
  assert.deepEqual(parseSharedRun(shareHash(c)),c);
  const r=simulate(c);assert.deepEqual(simulate(JSON.parse(exportRun(r)).controls),r);
  for(const raw of [{...c,diffusionLag:-1},{...c,verification:1},{...c,usReform:NaN},{...c,extra:1},{...c,trajectory:"unknown"}]) assert.throws(()=>validateControls(raw));
  assert.throws(()=>parseSharedRun(encodeURIComponent(JSON.stringify({version:"old",controls:c}))));
  assert.throws(()=>parseSharedRun("x".repeat(3001)));assert.equal(r.version,VERSION);
});
