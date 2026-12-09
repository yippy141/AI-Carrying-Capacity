import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import {
  ACTORS,
  BASELINE_CONTROLS,
  DELIVERY_MODES,
  DOMAINS,
  PARAMS,
  PRESETS,
  SUBSTITUTABILITY_REGIMES,
  buildActorConfigs,
  cesFixedPhysicalCeiling,
  cesVelocity,
  computeStateCommandMetrics,
  decodeShareQuery,
  describeRelativeState,
  diffControlsFromPreset,
  effectiveSigma,
  encodeShareQuery,
  formatCoreEquationsText,
  inputSensitivities,
  monteCarloBands,
  normalizeAllocation,
  sanitizeControls,
  simulateV2,
  tornadoSensitivity,
  type Controls
} from "./engine.ts";

/** Deep recursive parity comparison across every field of TS and Python outputs. */
function assertDeepClose(a: unknown, b: unknown, path: string, tol = 1e-9): void {
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    if (typeof a === "number" && typeof b === "number") {
      const diff = Math.abs(a - b);
      const scale = Math.max(1, Math.abs(a), Math.abs(b));
      assert.ok(
        diff <= tol * scale,
        `Numeric mismatch at ${path}: TS=${a} vs PY=${b} (diff=${diff})`
      );
      return;
    }
    assert.strictEqual(a, b, `Value mismatch at ${path}: TS=${String(a)} vs PY=${String(b)}`);
    return;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    assert.ok(Array.isArray(a) && Array.isArray(b), `Array mismatch at ${path}`);
    assert.strictEqual(a.length, b.length, `Array length mismatch at ${path}`);
    for (let i = 0; i < a.length; i++) {
      assertDeepClose(a[i], b[i], `${path}[${i}]`, tol);
    }
    return;
  }
  const objA = a as Record<string, unknown>;
  const objB = b as Record<string, unknown>;
  const keysA = Object.keys(objA).sort();
  const keysB = Object.keys(objB).sort();
  assert.deepStrictEqual(keysA, keysB, `Key mismatch at ${path}`);
  for (const k of keysA) {
    assertDeepClose(objA[k], objB[k], `${path}.${k}`, tol);
  }
}

test("1. strict per-actor quarterly compute conservation across all presets (< 1e-11)", () => {
  for (const preset of PRESETS) {
    const run = simulateV2(preset.controls as Partial<Controls>, undefined, preset.id);
    for (const snap of run.snapshots) {
      for (const actor of ACTORS) {
        const a = snap.actors[actor];
        const bucketSum = Object.values(a.allocation).reduce((s, v) => s + v, 0);
        assert.ok(Math.abs(bucketSum - 1) < 1e-12, `${preset.id} ${actor} alloc sum=${bucketSum}`);
        const domSum = DOMAINS.reduce((s, d) => s + a.domains[d].domainComputeB300e, 0);
        const totalSpent = domSum + a.rdB300e + a.safetyB300e;
        assert.ok(
          Math.abs(totalSpent - a.usableB300e) < 1e-10 * Math.max(1, a.usableB300e),
          `${preset.id} ${actor} y=${snap.year}: spent=${totalSpent} vs usable=${a.usableB300e}`
        );
      }
    }
  }
});

test("2. state-command arithmetic reconciles to 1e-12 with zero double-haircut", () => {
  const m = computeStateCommandMetrics();
  assert.ok(Math.abs(m.usEffectiveB300e - 16 * 0.92 * 0.78 * 0.75 * 0.57) < 1e-12);
  assert.ok(Math.abs(m.cnEffectiveB300e - 1.5 * 0.72 * 0.65 * 0.95 * 0.68) < 1e-12);
  assert.ok(Math.abs(m.ratio - 4.908384 / 0.453492) < 1e-9);

  const run = simulateV2({ ...BASELINE_CONTROLS, computeLayer: "state_command" });
  const s0 = run.snapshots[0];
  assert.ok(
    Math.abs(s0.actors.US.usableB300e - m.usEffectiveB300e) < 1e-12,
    `US step 0 usable=${s0.actors.US.usableB300e} vs expected=${m.usEffectiveB300e}`
  );
  assert.ok(
    Math.abs(s0.actors.CN.usableB300e - m.cnEffectiveB300e) < 1e-12,
    `CN step 0 usable=${s0.actors.CN.usableB300e} vs expected=${m.cnEffectiveB300e}`
  );
});

test("3. exact null experiment produces zero deltaY and zero aiVelocityGainPct everywhere", () => {
  const nullControls: Controls = {
    ...BASELINE_CONTROLS,
    reinvestmentRate: 0,
    bypassEnabled: false,
    dualUseShockMode: false
  };
  const run = simulateV2(nullControls, undefined, null, {
    baseAlgoGrowthPerYear: 0,
    inferenceScaleExponent: 0
  });
  for (const snap of run.snapshots) {
    for (const actor of ACTORS) {
      assert.ok(
        Math.abs(snap.actors[actor].aiVelocityGainPct) < 1e-12,
        `Null aiVelocityGainPct non-zero: ${snap.actors[actor].aiVelocityGainPct}`
      );
      for (const dId of DOMAINS) {
        assert.ok(
          Math.abs(snap.actors[actor].domains[dId].deltaY) < 1e-12,
          `Null deltaY non-zero at ${actor} ${dId} y=${snap.year}: ${snap.actors[actor].domains[dId].deltaY}`
        );
      }
    }
  }
});

test("4. zero-start cohort queue drains exact opening WIP with zero residual", () => {
  const controls: Controls = { ...BASELINE_CONTROLS, deliveryMode: "cohort_queue" };
  const actors = buildActorConfigs(controls);
  for (const actor of ACTORS) {
    for (const dId of DOMAINS) {
      actors[actor].annualInvestment[dId] = 0;
    }
  }
  const run = simulateV2(controls, actors);
  const dt = PARAMS.dt;
  for (const actor of ACTORS) {
    for (const dId of DOMAINS) {
      const openWip = run.snapshots[0].actors[actor].domains[dId].pipeline;
      let totalReleased = 0;
      for (let i = 0; i < run.snapshots.length - 1; i++) {
        totalReleased += run.snapshots[i].actors[actor].domains[dId].completions * dt;
      }
      const endWip = run.snapshots[run.snapshots.length - 1].actors[actor].domains[dId].pipeline;
      assert.ok(
        Math.abs(openWip - (totalReleased + endWip)) < 1e-10,
        `${actor} ${dId}: open=${openWip} vs released+end=${totalReleased + endWip}`
      );
      assert.ok(endWip < 1e-10, `${actor} ${dId} retained stuck WIP=${endWip} after 14 years`);
    }
  }
});

test("5. log-space CES strictly obeys bounds, limits, continuity, and linear homogeneity", () => {
  const sigmas = [0, 1e-8, 1e-4, 0.05, 0.5, 0.999, 1.0, 1.001, 2.5, 1e4, 1e12, Infinity];
  for (const s of sigmas) {
    const v = cesVelocity(2, 4, 0.5, s);
    assert.ok(Number.isFinite(v), `Non-finite CES at sigma=${s}`);
    assert.ok(v >= 2 - 1e-12 && v <= 4 + 1e-12, `Bound violated at sigma=${s}: ${v}`);
    const scaled = cesVelocity(6, 12, 0.5, s);
    assert.ok(Math.abs(scaled - 3 * v) < 1e-9, `Homogeneity failed at sigma=${s}`);
  }
  assert.ok(Math.abs(cesVelocity(2, 4, 0.5, 0.0001) - 2.0) < 1e-3);
  assert.ok(Math.abs(cesVelocity(2, 4, 0.5, 1.0) - Math.SQRT2 * 2) < 1e-9);
  assert.ok(Math.abs(cesVelocity(2, 4, 0.5, Infinity) - 3.0) < 1e-9);
  assert.ok(Math.abs(cesVelocity(2, 4, 0.5, 0.9999) - cesVelocity(2, 4, 0.5, 1.0001)) < 1e-3);
});

test("6. domestic firm power is decoupled from cloud rentals, grid reform at t=0, and bites when grid inv=0", () => {
  const inst = buildActorConfigs({ ...BASELINE_CONTROLS, computeLayer: "installed" });
  const comp = buildActorConfigs({ ...BASELINE_CONTROLS, computeLayer: "company_used" });
  assert.strictEqual(inst.CN.openingPowerB300e, comp.CN.openingPowerB300e);
  assert.strictEqual(inst.US.openingPowerB300e, comp.US.openingPowerB300e);

  const ref0 = simulateV2({ ...BASELINE_CONTROLS, usGridReform: 0 });
  const ref1 = simulateV2({ ...BASELINE_CONTROLS, usGridReform: 1 });
  assert.strictEqual(
    ref0.snapshots[0].actors.US.powerCapB300e,
    ref1.snapshots[0].actors.US.powerCapB300e,
    "Prospective grid reform must not retroactively change opening 2026 Q4 power"
  );

  // Zero grid investment must materially cut 2040 powerCapB300e
  const baseRun = simulateV2(BASELINE_CONTROLS);
  const noGridActors = buildActorConfigs(BASELINE_CONTROLS);
  noGridActors.US.annualInvestment.energy_grid = 0;
  const noGridRun = simulateV2(BASELINE_CONTROLS, noGridActors);
  const pBase = baseRun.snapshots[baseRun.snapshots.length - 1].actors.US.powerCapB300e;
  const pZero = noGridRun.snapshots[noGridRun.snapshots.length - 1].actors.US.powerCapB300e;
  assert.ok(pZero < pBase * 0.5, `Zero grid investment barely moved power: ${pZero} vs ${pBase}`);

  // Powered compute monotonicity (chips + matching power) strictly lifts output; idle chips alone add 0 domestic energized compute when power-bound
  const pwr2x = buildActorConfigs(BASELINE_CONTROLS);
  pwr2x.US.installedStartB300e *= 2;
  pwr2x.US.openingPowerB300e *= 2;
  const run2x = simulateV2(BASELINE_CONTROLS, pwr2x);
  assert.ok(
    run2x.snapshots[33].actors.US.domains.software_cyber.capacity >
      baseRun.snapshots[33].actors.US.domains.software_cyber.capacity
  );

  const chipsOnly = buildActorConfigs(BASELINE_CONTROLS);
  chipsOnly.US.installedStartB300e *= 2; // exceeds 1.08x openingPowerB300e
  const runChipsOnly = simulateV2(BASELINE_CONTROLS, chipsOnly);
  assert.strictEqual(
    runChipsOnly.snapshots[0].actors.US.energizedDomB300e,
    chipsOnly.US.openingPowerB300e,
    "Strict min(C,P) must cap energized domestic compute at openingPowerB300e"
  );
  assert.ok(runChipsOnly.snapshots[0].actors.US.idleChipB300e > 0);
});

test("7. BIS cutoff never increases China cutoffHaircut; zero foreign dependence retains 100%; decoupled-shock responds", () => {
  const bisOff = simulateV2({ ...BASELINE_CONTROLS, bisRemoteRuleActive: false });
  const bisOn = simulateV2({ ...BASELINE_CONTROLS, bisRemoteRuleActive: true, bisSevereCutoff: true });
  for (let i = 0; i < bisOn.snapshots.length; i++) {
    for (const dId of DOMAINS) {
      assert.ok(
        bisOn.snapshots[i].actors.CN.domains[dId].cutoffHaircut <=
          bisOff.snapshots[i].actors.CN.domains[dId].cutoffHaircut + 1e-9,
        `BIS paradox at step ${i} ${dId}`
      );
    }
  }

  // Zero foreign dependence -> 100% retained
  const noDep = buildActorConfigs(BASELINE_CONTROLS);
  noDep.US.foreignChipDependence = 0;
  noDep.US.foreignCloudDependence = 0;
  noDep.US.foreignMaterialDependence = 0;
  const noDepRun = simulateV2(BASELINE_CONTROLS, noDep);
  for (const dId of DOMAINS) {
    const dom = noDepRun.snapshots[20].actors.US.domains[dId];
    assert.ok(Math.abs(dom.cutoffHaircut - dom.capacity) < 1e-12);
  }

  // decoupled-shock responds to BIS toggle
  const shockPreset = PRESETS.find((p) => p.id === "decoupled-shock")!.controls as Controls;
  const sOn = simulateV2({ ...shockPreset, bisRemoteRuleActive: true });
  const sOff = simulateV2({ ...shockPreset, bisRemoteRuleActive: false });
  assert.ok(sOn.snapshots[2].actors.CN.usableB300e < sOff.snapshots[2].actors.CN.usableB300e);
});

test("8. nuclear irradiation & clinical follow-up floors are strictly clock-locked against bypass and floorRelaxation", () => {
  const offRun = simulateV2({ ...BASELINE_CONTROLS, bypassEnabled: false, floorRelaxation: 0 });
  const onRun = simulateV2({ ...BASELINE_CONTROLS, bypassEnabled: true, floorRelaxation: 0.85 });
  for (let i = 0; i < offRun.snapshots.length; i++) {
    const irrOff = offRun.snapshots[i].actors.US.domains.science_materials.stages[3].floor;
    const irrOn = onRun.snapshots[i].actors.US.domains.science_materials.stages[3].floor;
    assert.strictEqual(irrOff, 2.4);
    assert.strictEqual(irrOn, 2.4, "Magnet bypass or floorRelaxation altered nuclear irradiation floor!");

    const clinOff = offRun.snapshots[i].actors.US.domains.biomed_health.stages[3].floor;
    const clinOn = onRun.snapshots[i].actors.US.domains.biomed_health.stages[3].floor;
    assert.strictEqual(clinOff, 3.2);
    assert.strictEqual(clinOn, 3.2, "floorRelaxation altered Phase I-III clinical follow-up floor!");
  }
});

test("9. zero R&D halts own frontier growth; VCAD 20% cap from 2027 Q1 cleanly delays 4x milestone", () => {
  const zeroRd = simulateV2({
    ...BASELINE_CONTROLS,
    usRdShare: 0,
    cnRdShare: 0,
    spilloverShare: 0.2
  });
  const last = zeroRd.snapshots[zeroRd.snapshots.length - 1];
  assert.strictEqual(last.actors.US.ownCapability, 1.0);
  assert.strictEqual(last.actors.CN.ownCapability, 1.0);

  const base = simulateV2(BASELINE_CONTROLS);
  const vcadPreset = PRESETS.find((p) => p.id === "vcad-pacing-20")!.controls as Controls;
  const vcad = simulateV2(vcadPreset);
  // Same 2026 Q4 starting state; diverges at 2027 Q1
  assert.strictEqual(base.snapshots[0].actors.US.rdB300e, vcad.snapshots[0].actors.US.rdB300e);
  assert.ok(vcad.snapshots[1].actors.US.rdB300e < base.snapshots[1].actors.US.rdB300e);
  assert.ok(
    vcad.snapshots[1].actors.US.domains.industrial_defense.domainComputeB300e >
      base.snapshots[1].actors.US.domains.industrial_defense.domainComputeB300e
  );
  assert.ok(vcad.milestones.US.cap4x !== null && base.milestones.US.cap4x !== null);
  assert.ok(vcad.milestones.US.cap4x! > base.milestones.US.cap4x!);
});

test("10. strict kernel symmetry and equal-starting-priors preset", () => {
  const baseActors = buildActorConfigs(BASELINE_CONTROLS);
  const eq = simulateV2(BASELINE_CONTROLS, {
    US: structuredClone(baseActors.US),
    CN: { ...structuredClone(baseActors.US), short: "CN", name: "Mirror" }
  });
  for (const snap of eq.snapshots) {
    assert.ok(Math.abs(snap.actors.US.usableB300e - snap.actors.CN.usableB300e) < 1e-12);
    for (const dId of DOMAINS) {
      assert.ok(
        Math.abs(snap.actors.US.domains[dId].capacity - snap.actors.CN.domains[dId].capacity) < 1e-12
      );
    }
  }

  const eqPreset = PRESETS.find((p) => p.id === "equal-starting-priors")!.controls as Controls;
  const eqRun = simulateV2(eqPreset);
  for (const dId of DOMAINS) {
    assert.strictEqual(eqRun.snapshots[0].actors.US.domains[dId].capacity, 100);
    assert.strictEqual(eqRun.snapshots[0].actors.CN.domains[dId].capacity, 100);
  }
});

test("11. whole-object recursive TS vs Python parity across all 6 presets x 4 structures + boundaries (< 1e-9)", () => {
  const cases: Array<{
    label: string;
    presetId: string | null;
    controls: Controls;
    overrides?: Record<string, number>;
  }> = [];

  for (const preset of PRESETS) {
    for (const dm of DELIVERY_MODES) {
      for (const sr of SUBSTITUTABILITY_REGIMES) {
        cases.push({
          label: `${preset.id}|${dm}|${sr}`,
          presetId: preset.id,
          controls: sanitizeControls({
            ...(preset.controls as Partial<Controls>),
            deliveryMode: dm,
            substitutabilityRegime: sr
          })
        });
      }
    }
  }
  // Boundary probes: 0% R&D, 95% R&D, state_command, null run
  cases.push({
    label: "boundary-zero-rd",
    presetId: null,
    controls: sanitizeControls({ ...BASELINE_CONTROLS, usRdShare: 0, cnRdShare: 0 })
  });
  cases.push({
    label: "boundary-max-rd",
    presetId: null,
    controls: sanitizeControls({
      ...BASELINE_CONTROLS,
      usRdShare: 0.95,
      usScienceShare: 0,
      usIndustrialShare: 0,
      usCyberShare: 0
    })
  });
  cases.push({
    label: "boundary-state-command",
    presetId: null,
    controls: sanitizeControls({ ...BASELINE_CONTROLS, computeLayer: "state_command" })
  });
  cases.push({
    label: "boundary-null-ai",
    presetId: null,
    controls: sanitizeControls({ ...BASELINE_CONTROLS, reinvestmentRate: 0 }),
    overrides: { baseAlgoGrowthPerYear: 0, inferenceScaleExponent: 0 }
  });
  cases.push({
    label: "boundary-asymmetric-opening",
    presetId: null,
    controls: sanitizeControls({ ...BASELINE_CONTROLS, asymmetricOpeningLevels: true })
  });

  const py = spawnSync("python3", ["scripts/acm_v2_engine.py", "--batch-stdin"], {
    input: JSON.stringify(
      cases.map((c) => ({
        presetId: c.presetId,
        controls: c.controls,
        overrides: c.overrides ?? null
      }))
    ),
    encoding: "utf-8",
    maxBuffer: 120 * 1024 * 1024
  });
  assert.strictEqual(py.status, 0, `Python mirror failed: ${py.stderr}`);
  const pyResults = JSON.parse(py.stdout) as unknown[];
  assert.strictEqual(pyResults.length, cases.length);

  for (let i = 0; i < cases.length; i++) {
    const c = cases[i];
    const tsRes = simulateV2(c.controls, undefined, c.presetId, c.overrides);
    assertDeepClose(tsRes, pyResults[i], c.label, 1e-9);
  }
});

test("12. share URL roundtrip preserves tornadoMetric, pinnedPresetId, precision, and legacy rivalModel", () => {
  const orig = {
    presetId: "vcad-pacing-20",
    view: "tornado" as const,
    domain: "science_materials" as const,
    actorFocus: "CN" as const,
    inspectYear: 2037.75,
    showMc: false,
    showCutoff: true,
    tornadoMetric: "cn_delta" as const,
    pinnedPresetId: "baseline-dec-2026",
    controls: sanitizeControls({
      ...(PRESETS.find((p) => p.id === "vcad-pacing-20")!.controls as Partial<Controls>),
      spilloverShare: 0.78009,
      diffusionLagMonths: 15
    })
  };
  const qs = encodeShareQuery(orig);
  const dec = decodeShareQuery(qs);
  assert.strictEqual(dec.presetId, orig.presetId);
  assert.strictEqual(dec.view, "tornado");
  assert.strictEqual(dec.tornadoMetric, "cn_delta");
  assert.strictEqual(dec.pinnedPresetId, "baseline-dec-2026");
  assert.strictEqual(dec.inspectYear, 2037.75);
  assert.ok(Math.abs(dec.controls.spilloverShare - 0.78009) < 1e-7);

  // Backwards compatibility with v2.0 URL using ?view=shadow&rivalModel=broad_automation
  const legacy = decodeShareQuery("?v=2&view=shadow&rivalModel=broad_automation");
  assert.strictEqual(legacy.view, "sensitivity");
  assert.strictEqual(legacy.controls.substitutabilityRegime, "broad_automation");
  assert.strictEqual(legacy.controls.deliveryMode, "continuous_flow");
});

test("13. sensitivity perturbations, tornado exact quarter, and extreme-preset Monte Carlo", () => {
  const t1 = tornadoSensitivity(BASELINE_CONTROLS, "industrial_defense", 2037.75, "cn_delta");
  assert.strictEqual(t1.length, PARAMS.parameterMeta.length);
  const sens = inputSensitivities(BASELINE_CONTROLS, "US", "industrial_defense", 2035);
  assert.strictEqual(sens.length, 6);

  // Extreme lag = 36 must not invert bounds or crash
  const mc = monteCarloBands({ ...BASELINE_CONTROLS, diffusionLagMonths: 36 }, "software_cyber", 40);
  assert.strictEqual(mc.length, 15);
  for (const row of mc) {
    assert.ok(row.usP10 <= row.usP50 && row.usP50 <= row.usP90);
    assert.ok(row.usStructMin <= row.usStructMax);
  }

  // Normalization check at extreme 0% and 100%
  const z = normalizeAllocation(0, 0, 0, 0);
  assert.strictEqual(z.capabilities_rd, 0);
  assert.strictEqual(z.safety_assurance, 1);
});

test("14. broad_automation yields genuine sigma > 1 across all 5 domains, matching effectiveSigma, and defaults start both actors at 100", () => {
  const baseRun = simulateV2(BASELINE_CONTROLS);
  const broadControls = sanitizeControls({
    ...BASELINE_CONTROLS,
    substitutabilityRegime: "broad_automation"
  });
  const broadRun = simulateV2(broadControls);
  const asymRun = simulateV2({ ...BASELINE_CONTROLS, asymmetricOpeningLevels: true });

  for (const dId of DOMAINS) {
    // Default baseline starts both actors at own 2026 Q4 = 100 (zero invented opening rankings)
    assert.strictEqual(baseRun.snapshots[0].actors.US.domains[dId].capacity, 100);
    assert.strictEqual(baseRun.snapshots[0].actors.CN.domains[dId].capacity, 100);

    // Opt-in experimental asymmetric opening levels load CN stylized priors cleanly
    assert.strictEqual(
      asymRun.snapshots[0].actors.CN.domains[dId].capacity,
      PARAMS.actors.CN.openingStock[dId]
    );

    // Weak-link keeps sigma < 1 and matches effectiveSigma() identically
    const wlSigma = baseRun.snapshots[0].actors.US.domains[dId].sigmaUsed;
    assert.strictEqual(wlSigma, effectiveSigma(dId, BASELINE_CONTROLS));
    assert.ok(wlSigma < 1.0, `Expected weak_link sigma < 1 for ${dId}, got ${wlSigma}`);
    assert.ok(cesFixedPhysicalCeiling(PARAMS.domains[dId].alpha, wlSigma) !== null);

    // Broad automation genuinely exceeds sigma = 1 across ALL five domains (removing fixed-physical ceilings)
    const baSigma = broadRun.snapshots[0].actors.US.domains[dId].sigmaUsed;
    assert.strictEqual(baSigma, effectiveSigma(dId, broadControls));
    assert.ok(baSigma > 1.0, `Expected broad_automation sigma > 1 for ${dId}, got ${baSigma}`);
    assert.strictEqual(cesFixedPhysicalCeiling(PARAMS.domains[dId].alpha, baSigma), null);
  }
});

test("15. public equations string matches PARAMS.globals identically and URL decoding resists malformed inputs", () => {
  const eqText = formatCoreEquationsText();
  const g = PARAMS.globals;
  assert.ok(eqText.includes(`^${g.powerGridExponent.toFixed(2)}`), "Missing exact powerGridExponent");
  assert.ok(eqText.includes(`exp(${g.flopsPerWattGainPerYear.toFixed(2)}`), "Missing exact flopsPerWattGainPerYear");
  assert.ok(eqText.includes(`+ ${g.softUsableBonusCoeff.toFixed(2)} * ln`), "Missing exact softUsableBonusCoeff");
  assert.ok(eqText.includes(`A_tool^${g.rdToolCapabilityExponent.toFixed(2)}`), "Missing exact rdToolCapabilityExponent");
  assert.ok(eqText.includes(`+ ${g.rdForeignToolWeight.toFixed(2)} * spillover`), "Missing exact rdForeignToolWeight");
  assert.ok(eqText.includes(`^${g.inferenceScaleExponent.toFixed(2)}`), "Missing exact inferenceScaleExponent");
  assert.ok(eqText.includes(`max(${g.domainComputeFloorRatio.toFixed(2)}`), "Missing exact domainComputeFloorRatio");
  assert.ok(eqText.includes(`vel^${g.startsVelocityExponent.toFixed(2)}`), "Missing exact startsVelocityExponent");

  // Malformed / hostile URL query fuzz test
  const hostile = decodeShareQuery(
    "?preset=<script>alert(1)</script>&view=evil&domain=fake&actor=XX&y=NaN&sigmaScale=Infinity&diffusionLagMonths=-99999&usRdShare=999&spilloverShare=notanumber&tm=bad&pin=bad"
  );
  assert.strictEqual(hostile.presetId, "baseline-dec-2026");
  assert.strictEqual(hostile.view, "trajectory");
  assert.strictEqual(hostile.domain, "industrial_defense");
  assert.strictEqual(hostile.actorFocus, "US");
  assert.strictEqual(hostile.inspectYear, 2035);
  assert.strictEqual(hostile.tornadoMetric, "ratio");
  assert.strictEqual(hostile.pinnedPresetId, null);
  assert.ok(Number.isFinite(hostile.controls.sigmaScale));
  assert.ok(hostile.controls.diffusionLagMonths >= 0 && hostile.controls.diffusionLagMonths <= 36);
  assert.ok(hostile.controls.usRdShare >= 0 && hostile.controls.usRdShare <= 0.95);
  const hostileRun = simulateV2(hostile.controls);
  assert.ok(Number.isFinite(hostileRun.snapshots[hostileRun.snapshots.length - 1].actors.US.usableB300e));
});

test("16. custom pinned runs serialize cleanly via URL, preset diffs detect changes, and relative descriptions never hide the leader", () => {
  const customPin = sanitizeControls({
    ...BASELINE_CONTROLS,
    diffusionLagMonths: 21,
    substitutabilityRegime: "broad_automation",
    vcadCapActive: true
  });
  const activeModified = sanitizeControls({
    ...BASELINE_CONTROLS,
    cnDomesticChipRate: 0.34,
    usGridReform: 0.7
  });

  // Diff helper catches exact edited fields vs baseline
  const diffs = diffControlsFromPreset(activeModified, "baseline-dec-2026");
  assert.deepStrictEqual(
    diffs.map((d) => d.key).sort(),
    ["cnDomesticChipRate", "usGridReform"]
  );
  assert.strictEqual(diffControlsFromPreset(BASELINE_CONTROLS, "baseline-dec-2026").length, 0);

  // Full custom pin + allSectors URL roundtrip
  const qs = encodeShareQuery({
    presetId: "baseline-dec-2026",
    view: "trajectory",
    domain: "industrial_defense",
    allSectors: true,
    actorFocus: "US",
    inspectYear: 2035,
    showMc: true,
    showCutoff: false,
    tornadoMetric: "ratio",
    pinnedPresetId: null,
    pinnedControls: customPin,
    controls: activeModified
  });
  assert.ok(qs.includes("pin=custom"), "Expected pin=custom in share query");
  const dec = decodeShareQuery(qs);
  assert.strictEqual(dec.allSectors, true);
  assert.ok(dec.pinnedControls !== null && dec.pinnedControls !== undefined);
  assert.strictEqual(dec.pinnedControls!.diffusionLagMonths, 21);
  assert.strictEqual(dec.pinnedControls!.substitutabilityRegime, "broad_automation");
  assert.strictEqual(dec.pinnedControls!.vcadCapActive, true);
  assert.ok(Math.abs(dec.controls.cnDomesticChipRate - 0.34) < 1e-6);

  // Unambiguous relative-state English (never ambiguous "Still ahead in 2040")
  const baseRun = simulateV2(BASELINE_CONTROLS);
  const indDesc = describeRelativeState(baseRun, "industrial_defense", 2035);
  assert.strictEqual(indDesc.isNormalizedGrowth, true);
  assert.ok(indDesc.headline.includes("does not imply higher absolute national capacity"));
  assert.ok(!indDesc.crossoverSentence.includes("Still ahead"));
  assert.ok(indDesc.crossoverSentence.includes("China") || indDesc.crossoverSentence.includes("United States"));
});
