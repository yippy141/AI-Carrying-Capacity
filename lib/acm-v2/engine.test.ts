import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

import {
  ACTORS,
  BASELINE_CONTROLS,
  DOMAINS,
  PRESETS,
  RIVAL_MODELS,
  buildActorConfigs,
  decodeShareQuery,
  encodeShareQuery,
  monteCarloBands,
  normalizeAllocation,
  shadowPrices,
  simulateV2,
  tornadoSensitivity,
  type Controls
} from "./engine.ts";

test("allocation normalization conserves strictly to 1.0 with and without VCAD cap", () => {
  const a = normalizeAllocation(0.6, 0.25, 0.35, 0.2, null);
  const sumA = Object.values(a).reduce((acc, v) => acc + v, 0);
  assert.ok(Math.abs(sumA - 1.0) < 1e-12, `Expected 1.0, got ${sumA}`);

  const capped = normalizeAllocation(0.55, 0.1, 0.2, 0.08, 0.2);
  const sumC = Object.values(capped).reduce((acc, v) => acc + v, 0);
  assert.ok(Math.abs(sumC - 1.0) < 1e-12);
  assert.ok(capped.capabilities_rd <= 0.2 + 1e-12);
  assert.ok(capped.industrial_inference > 0.2);
  assert.ok(capped.safety_idle > 0.07);
});

test("no silent min(1) compute clamp: 2x and 10x US compute strictly increase output", () => {
  const base = simulateV2(BASELINE_CONTROLS);
  const base2035 = base.snapshots.find((s) => s.year === 2035)!;

  const actors2x = buildActorConfigs(BASELINE_CONTROLS);
  actors2x.US.startB300e *= 2;
  const run2x = simulateV2(BASELINE_CONTROLS, actors2x);
  const s2x = run2x.snapshots.find((s) => s.year === 2035)!;

  const actors10x = buildActorConfigs(BASELINE_CONTROLS);
  actors10x.US.startB300e *= 10;
  const run10x = simulateV2(BASELINE_CONTROLS, actors10x);
  const s10x = run10x.snapshots.find((s) => s.year === 2035)!;

  assert.ok(
    s2x.actors.US.domains.software_cyber.capacity >
      base2035.actors.US.domains.software_cyber.capacity * 1.02,
    "2x US compute must materially lift software capability"
  );
  assert.ok(
    s10x.actors.US.domains.software_cyber.capacity >
      s2x.actors.US.domains.software_cyber.capacity * 1.05,
    "10x US compute must strictly exceed 2x US compute"
  );
  assert.ok(
    s10x.actors.US.domains.industrial_defense.capacity >
      base2035.actors.US.domains.industrial_defense.capacity,
    "10x US compute must lift industrial defense output"
  );
});

test("strict kernel symmetry: equal inputs match identically; swapped actors swap outputs", () => {
  const baseActors = buildActorConfigs(BASELINE_CONTROLS);
  const equal = {
    US: structuredClone(baseActors.US),
    CN: structuredClone(baseActors.US)
  };
  const eqRun = simulateV2(BASELINE_CONTROLS, equal);
  for (const snap of eqRun.snapshots) {
    assert.ok(Math.abs(snap.actors.US.ownCapability - snap.actors.CN.ownCapability) < 1e-12);
    for (const d of DOMAINS) {
      assert.ok(
        Math.abs(snap.actors.US.domains[d].capacity - snap.actors.CN.domains[d].capacity) < 1e-10
      );
    }
  }

  const orig = simulateV2(BASELINE_CONTROLS, baseActors);
  const swapped = simulateV2(BASELINE_CONTROLS, {
    US: structuredClone(baseActors.CN),
    CN: structuredClone(baseActors.US)
  });
  const oEnd = orig.snapshots.at(-1)!;
  const sEnd = swapped.snapshots.at(-1)!;
  for (const d of DOMAINS) {
    assert.ok(
      Math.abs(oEnd.actors.US.domains[d].capacity - sEnd.actors.CN.domains[d].capacity) < 1e-10
    );
    assert.ok(
      Math.abs(oEnd.actors.CN.domains[d].capacity - sEnd.actors.US.domains[d].capacity) < 1e-10
    );
  }
});

test("VCAD 20% pacing cap delays internal US milestone while increasing civilian inference", () => {
  const unpaced = simulateV2({ ...BASELINE_CONTROLS, usRdShare: 0.45, vcadCapActive: false });
  const paced = simulateV2({ ...BASELINE_CONTROLS, usRdShare: 0.45, vcadCapActive: true });

  const uM = unpaced.milestones.US.cap4x;
  const pM = paced.milestones.US.cap4x;
  assert.ok(uM !== null && pM !== null, "Both should cross 4x internal capability before 2040");
  assert.ok(pM > uM + 0.15, `Expected pacing delay >0.15 yr, got ${pM - uM}`);

  assert.ok(
    paced.snapshots[0].actors.US.allocation.industrial_inference >
      unpaced.snapshots[0].actors.US.allocation.industrial_inference
  );
  assert.ok(
    paced.snapshots[0].actors.US.allocation.safety_idle >
      unpaced.snapshots[0].actors.US.allocation.safety_idle
  );
});

test("cohort queue prevents quarter-1 partial commissioning of new projects", () => {
  const baseCtrl: Controls = { ...BASELINE_CONTROLS, rivalModel: "cohort_queue" };
  const a1 = buildActorConfigs(baseCtrl);
  const a2 = buildActorConfigs(baseCtrl);
  // Double investment in quarter 0 only affects future releases after full build queue
  a2.US.annualInvestment.science_materials *= 3;
  const r1 = simulateV2(baseCtrl, a1);
  const r2 = simulateV2(baseCtrl, a2);

  assert.equal(
    r1.snapshots[1].actors.US.domains.science_materials.capacity,
    r2.snapshots[1].actors.US.domains.science_materials.capacity,
    "New starts in Q0 cannot commission into operating stock in Q1 under cohort_queue"
  );
  assert.ok(
    r2.snapshots.at(-1)!.actors.US.domains.science_materials.capacity >
      r1.snapshots.at(-1)!.actors.US.domains.science_materials.capacity
  );
});

test("full-field TypeScript vs Python mirror parity across all 6 presets x 3 rivals (< 1e-9)", () => {
  const batch: Controls[] = [];
  for (const preset of PRESETS) {
    for (const rival of RIVAL_MODELS) {
      batch.push({ ...(preset.controls as Controls), rivalModel: rival });
    }
  }
  const stdout = execFileSync("python3", ["scripts/acm_v2_engine.py", "--batch"], {
    input: JSON.stringify(batch),
    encoding: "utf-8",
    maxBuffer: 64 * 1024 * 1024
  });
  const pyResults = JSON.parse(stdout) as Array<{
    snapshots: Array<{
      year: number;
      coerciveRatioUsCn: number;
      actors: Record<
        "US" | "CN",
        {
          usableB300e: number;
          ownCapability: number;
          accessibleCapability: number;
          annualTfpPp: number;
          domains: Record<
            string,
            { capacity: number; deltaY: number; totalYears: number; cutoffFloor: number }
          >;
        }
      >;
    }>;
  }>;

  assert.equal(pyResults.length, batch.length);
  let maxErr = 0;
  for (let bi = 0; bi < batch.length; bi++) {
    const ts = simulateV2(batch[bi]);
    const py = pyResults[bi];
    assert.equal(ts.snapshots.length, py.snapshots.length);
    for (let si = 0; si < ts.snapshots.length; si++) {
      const tsS = ts.snapshots[si];
      const pyS = py.snapshots[si];
      maxErr = Math.max(maxErr, Math.abs(tsS.coerciveRatioUsCn - pyS.coerciveRatioUsCn));
      for (const actor of ACTORS) {
        maxErr = Math.max(
          maxErr,
          Math.abs(tsS.actors[actor].usableB300e - pyS.actors[actor].usableB300e),
          Math.abs(tsS.actors[actor].ownCapability - pyS.actors[actor].ownCapability),
          Math.abs(tsS.actors[actor].annualTfpPp - pyS.actors[actor].annualTfpPp)
        );
        for (const d of DOMAINS) {
          const td = tsS.actors[actor].domains[d];
          const pd = pyS.actors[actor].domains[d];
          maxErr = Math.max(
            maxErr,
            Math.abs(td.capacity - pd.capacity),
            Math.abs(td.deltaY - pd.deltaY),
            Math.abs(td.totalYears - pd.totalYears),
            Math.abs(td.cutoffFloor - pd.cutoffFloor)
          );
        }
      }
    }
  }
  assert.ok(maxErr < 1e-9, `Max TS/Python divergence ${maxErr} exceeded 1e-9`);
});

test("URL share state roundtrips full view, domain, actor, quarter and modified controls", () => {
  const original = {
    presetId: "vcad-pacing-20",
    view: "tornado" as const,
    domain: "science_materials" as const,
    actorFocus: "CN" as const,
    inspectYear: 2037.5,
    showMc: false,
    showCutoff: true,
    controls: {
      ...(PRESETS.find((p) => p.id === "vcad-pacing-20")!.controls as Controls),
      diffusionLagMonths: 14,
      bypassEnabled: true,
      usRdShare: 0.28
    }
  };
  const encoded = encodeShareQuery(original);
  const decoded = decodeShareQuery(encoded);
  assert.deepEqual(decoded, original);
});

test("tornado sensitivity, shadow prices and seeded Monte Carlo are deterministic", () => {
  const t = tornadoSensitivity(BASELINE_CONTROLS, "industrial_defense", 2035, "ratio");
  assert.equal(t.length, 10);
  assert.ok(t[0].spread >= t[t.length - 1].spread);

  const sp = shadowPrices(BASELINE_CONTROLS, "US", "energy_grid", 2035);
  assert.equal(sp.length, 6);
  assert.equal(sp.filter((s) => s.isBinding).length, 1);

  const mc1 = monteCarloBands(BASELINE_CONTROLS, "software_cyber", 32, 42);
  const mc2 = monteCarloBands(BASELINE_CONTROLS, "software_cyber", 32, 42);
  assert.deepEqual(mc1, mc2);
  assert.ok(mc1.at(-1)!.usP90 >= mc1.at(-1)!.usP50);
  assert.ok(mc1.at(-1)!.usP50 >= mc1.at(-1)!.usP10);
});
