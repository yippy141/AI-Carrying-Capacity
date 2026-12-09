import rawParams from "./parameters.json" with { type: "json" };

export type Actor = "US" | "CN";
export type DomainId =
  | "software_cyber"
  | "industrial_defense"
  | "energy_grid"
  | "science_materials"
  | "biomed_health";

export type ComputeLayerId = "allied_mfg" | "installed" | "company_used" | "state_command";
export type RunnableLayerId = "installed" | "company_used" | "state_command";
export type DeliveryMode = "cohort_queue" | "continuous_flow";
export type SubstitutabilityRegime = "weak_link" | "broad_automation";
export type TornadoMetric = "ratio" | "us_delta" | "cn_delta";
export type AllocKey =
  | "capabilities_rd"
  | "science_rd"
  | "industrial_inference"
  | "strategic_cyber"
  | "safety_assurance";

export type Allocation = Record<AllocKey, number>;

export type Controls = {
  computeLayer: RunnableLayerId;
  deliveryMode: DeliveryMode;
  substitutabilityRegime: SubstitutabilityRegime;
  equalStartingPriors: boolean;
  asymmetricOpeningLevels: boolean;
  diffusionLagMonths: number;
  spilloverShare: number;
  rdComputeShareAlpha: number;
  aiRdFeedback: number;
  verificationShareV: number;
  sigmaScale: number;
  floorRelaxation: number;
  usGridReform: number;
  cnDomesticChipRate: number;
  usBacklashFriction: number;
  cnUtilizationCatchup: number;
  usRdShare: number;
  usScienceShare: number;
  usIndustrialShare: number;
  usCyberShare: number;
  cnRdShare: number;
  cnScienceShare: number;
  cnIndustrialShare: number;
  cnCyberShare: number;
  vcadCapActive: boolean;
  bisRemoteRuleActive: boolean;
  bisSevereCutoff: boolean;
  bypassEnabled: boolean;
  dualUseShockMode: boolean;
  reinvestmentRate: number;
};

export type ActorConfig = {
  name: string;
  short: Actor;
  installedStartB300e: number;
  remoteCloudStartB300e: number;
  openingPowerB300e: number;
  chipGrowthRate: number;
  utilizationStart: number;
  utilizationCeiling: number;
  utilizationGainRate: number;
  stackEfficiency: number;
  mobilizationFactor: number;
  humanRdLabor: number;
  industrialGrowthRate: number;
  supplyDepth: Record<DomainId, number>;
  permitSpeed: number;
  backlashDrag: number;
  remoteCutoffDrop: number;
  foreignChipDependence: number;
  foreignCloudDependence: number;
  foreignMaterialDependence: number;
  openingStock: Record<DomainId, number>;
  openingIntegration: Record<DomainId, number>;
  annualInvestment: Record<DomainId, number>;
  baseAllocation: Allocation;
  rdCapFrom2027: number | null;
};

export type StageTiming = {
  key: string;
  label: string;
  baselineYears: number;
  years: number;
  floor: number;
  savedYears: number;
  clockLocked: boolean;
};

export type DomainSnapshot = {
  capacity: number;
  pipeline: number;
  starts: number;
  completions: number;
  velocity: number;
  speedup: number;
  cognitive: number;
  physical: number;
  integration: number;
  sigmaUsed: number;
  totalYears: number;
  stages: StageTiming[];
  longestStage: string;
  cutoffHaircut: number;
  domainComputeB300e: number;
  deltaY: number;
  logRatioShiftPerYr: number;
};

export type ActorSnapshot = {
  domChipB300e: number;
  remoteCloudB300e: number;
  powerCapB300e: number;
  energizedDomB300e: number;
  idleChipB300e: number;
  energizedB300e: number;
  usableB300e: number;
  rdB300e: number;
  safetyB300e: number;
  utilization: number;
  allocation: Allocation;
  ownCapability: number;
  accessibleCapability: number;
  bypassState: "off" | "research" | "qualifying" | "qualified";
  bypassDiscoveryYear: number | null;
  bypassQualYear: number | null;
  aiVelocityGainPct: number;
  domains: Record<DomainId, DomainSnapshot>;
};

export type Snapshot = {
  step: number;
  year: number;
  actors: Record<Actor, ActorSnapshot>;
};

export type CatchUpResult = {
  leader: Actor | "TIE";
  quarters: number | null; // null = censored (not reached by endYear)
};

export type ActorMilestones = {
  cap4x: number | null;
  cap12x: number | null;
  capHitYear: number | null;
};

export type RunResult = {
  version: string;
  presetId: string | null;
  controls: Controls;
  snapshots: Snapshot[];
  crossovers: Record<DomainId, number | null>;
  milestones: Record<Actor, ActorMilestones>;
  catchUp2035: Record<DomainId, CatchUpResult>;
};

export type TornadoBar = {
  key: string;
  label: string;
  unit: string;
  p10: number;
  p50: number;
  p90: number;
  lowOutcome: number;
  baseOutcome: number;
  highOutcome: number;
  spread: number;
  evidenceClass: string;
  sourceId: string;
};

export type InputSensitivityItem = {
  lever: string;
  shortLabel: string;
  deltaUnits: number;
  pctGainFrom10Pct: number;
  isHighest: boolean;
};

export type MonteCarloBand = {
  year: number;
  usP10: number;
  usP25: number;
  usP50: number;
  usP75: number;
  usP90: number;
  cnP10: number;
  cnP25: number;
  cnP50: number;
  cnP75: number;
  cnP90: number;
  usStructMin: number;
  usStructMax: number;
  cnStructMin: number;
  cnStructMax: number;
};

export type ViewTab = "trajectory" | "delta" | "tornado" | "delivery" | "sensitivity";

export type ShareState = {
  presetId: string;
  view: ViewTab;
  domain: DomainId;
  allSectors?: boolean;
  actorFocus: Actor;
  inspectYear: number;
  showMc: boolean;
  showCutoff: boolean;
  tornadoMetric: TornadoMetric;
  pinnedPresetId: string | null;
  pinnedControls?: Controls | null;
  controls: Controls;
};

export type ControlDiffItem = {
  key: keyof Controls;
  current: Controls[keyof Controls];
  reference: Controls[keyof Controls];
};

export type RelativeStateSummary = {
  isNormalizedGrowth: boolean;
  leader: Actor | "TIE";
  usPctChange: number;
  cnPctChange: number;
  headline: string;
  crossoverSentence: string;
  catchUpSentence: string;
};

export const PARAMS = rawParams;
export const VERSION = rawParams.version;
export const ACTORS: Actor[] = ["US", "CN"];
export const DOMAINS: DomainId[] = [
  "software_cyber",
  "industrial_defense",
  "energy_grid",
  "science_materials",
  "biomed_health"
];
export const COMPUTE_LAYERS: ComputeLayerId[] = [
  "allied_mfg",
  "installed",
  "company_used",
  "state_command"
];
export const RUNNABLE_LAYERS: RunnableLayerId[] = [
  "installed",
  "company_used",
  "state_command"
];
export const DELIVERY_MODES: DeliveryMode[] = ["cohort_queue", "continuous_flow"];
export const SUBSTITUTABILITY_REGIMES: SubstitutabilityRegime[] = [
  "weak_link",
  "broad_automation"
];

export const PRESETS = rawParams.presets;
export const BASELINE_CONTROLS: Controls = PRESETS[0].controls as Controls;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Single-source calculation of illustrative Layer 04 state-command effective B300e. */
export function computeStateCommandMetrics(): {
  usEffectiveB300e: number;
  cnEffectiveB300e: number;
  ratio: number;
} {
  const us = rawParams.stateCommandFactors.US;
  const cn = rawParams.stateCommandFactors.CN;
  const usEff =
    us.installedB300e *
    us.workloadStackFactor *
    us.utilizationReady *
    us.legalReach *
    us.contractualRetask30d;
  const cnEff =
    cn.installedB300e *
    cn.workloadStackFactor *
    cn.utilizationReady *
    cn.legalReach *
    cn.contractualRetask30d;
  return {
    usEffectiveB300e: usEff,
    cnEffectiveB300e: cnEff,
    ratio: usEff / Math.max(1e-12, cnEff)
  };
}

/**
 * Conserved 5-bucket allocation normalizer (identical in TS and Python).
 * Supports exact 0% R&D and strict VCAD R&D cap with deterministic redistribution.
 */
export function normalizeAllocation(
  rd: number,
  science: number,
  industrial: number,
  cyber: number,
  rdCap: number | null = null,
  minSafety = 0.02
): Allocation {
  let cRd = clamp(Number.isFinite(rd) ? rd : 0, 0, 1);
  let cSci = clamp(Number.isFinite(science) ? science : 0, 0, 1);
  let cInd = clamp(Number.isFinite(industrial) ? industrial : 0, 0, 1);
  let cCyb = clamp(Number.isFinite(cyber) ? cyber : 0, 0, 1);
  const safeMin = clamp(minSafety, 0, 0.5);

  const activeSum = cRd + cSci + cInd + cCyb;
  if (activeSum > 1 - safeMin) {
    const scale = (1 - safeMin) / activeSum;
    cRd *= scale;
    cSci *= scale;
    cInd *= scale;
    cCyb *= scale;
  }

  let cSafe = 1 - (cRd + cSci + cInd + cCyb);

  if (rdCap !== null && cRd > rdCap) {
    const displaced = cRd - rdCap;
    cRd = rdCap;
    cInd += displaced * 0.45;
    cSci += displaced * 0.30;
    cSafe += displaced * 0.25;
  }

  const total = cRd + cSci + cInd + cCyb + cSafe;
  return {
    capabilities_rd: cRd / total,
    science_rd: cSci / total,
    industrial_inference: cInd / total,
    strategic_cyber: cCyb / total,
    safety_assurance: cSafe / total
  };
}

/**
 * Scale-normalized CES aggregator strictly preserving min(c,p) <= CES <= max(c,p),
 * linear homogeneity, and smooth continuity across sigma in [0, Infinity].
 */
export function cesVelocity(
  cognitive: number,
  physical: number,
  alpha: number,
  sigma: number
): number {
  const c = Math.max(1e-12, cognitive);
  const p = Math.max(1e-12, physical);
  const a = clamp(alpha, 0, 1);

  if (!Number.isFinite(sigma)) {
    return sigma > 0 ? a * c + (1 - a) * p : Math.min(c, p);
  }
  if (sigma <= 1e-6) {
    return Math.min(c, p);
  }
  if (sigma >= 1e6) {
    return a * c + (1 - a) * p;
  }
  if (Math.abs(sigma - 1) < 1e-5) {
    return Math.exp(a * Math.log(c) + (1 - a) * Math.log(p));
  }

  const rho = (sigma - 1) / sigma;
  // Scale by max for rho > 0 (or min for rho < 0) to prevent overflow/underflow completely
  const m = rho > 0 ? Math.max(c, p) : Math.min(c, p);
  const rc = c / m;
  const rp = p / m;
  const termC = rc === 1 ? a : a * Math.exp(rho * Math.log(rc));
  const termP = rp === 1 ? 1 - a : (1 - a) * Math.exp(rho * Math.log(rp));
  const inner = termC + termP;
  if (inner <= 0 || !Number.isFinite(inner)) {
    return rho > 0 ? Math.max(c, p) : Math.min(c, p);
  }
  const out = m * Math.exp(Math.log(inner) / rho);
  return clamp(out, Math.min(c, p), Math.max(c, p));
}

/** Single-source effective substitution elasticity used by both engine and UI diagnostics. */
export function effectiveSigma(domainId: DomainId, controls: Pick<Controls, "substitutabilityRegime" | "sigmaScale">): number {
  const d = rawParams.domains[domainId];
  const g = rawParams.globals;
  if (controls.substitutabilityRegime === "broad_automation") {
    return clamp(
      1.0 + d.sigma * g.broadAutomationSigmaSlope * controls.sigmaScale,
      g.broadAutomationSigmaFloor,
      g.broadAutomationSigmaCap
    );
  }
  return clamp(d.sigma * controls.sigmaScale, g.weakLinkSigmaMin, g.weakLinkSigmaMax);
}

/** Generate human-readable public equations directly from PARAMS.globals (zero doc/code drift). */
export function formatCoreEquationsText(): string {
  const g = rawParams.globals;
  return `1. Physical power-chip envelope (domestic linear grid cap + offshore cloud):
   P_cap(t)  = P_0 * (GridStock(t)/GridStock_0)^${g.powerGridExponent.toFixed(2)} * exp(${g.flopsPerWattGainPerYear.toFixed(2)} * x)
   E_dom(t)  = min(C_dom(t), P_cap(t))      [idle chips = max(0, C_dom - P_cap)]
   E_tot(t)  = E_dom(t) + C_remote(t)       [BIS cutoff applies post-2027 Q1]
   usable(t) = E_tot * util(t) * stack * mob * (1 + ${g.softUsableBonusCoeff.toFixed(2)} * ln(1 + softGain))

2. Strict quarterly compute conservation across all 5 domains + R&D + assurance:
   sum_d(domainCompute_d) + rdCompute + safetyCompute === usable(t)

3. Verification-limited endogenous frontier R&D (Amdahl + Larsen & Dean):
   A_tool = max(A_own, 1 + ${g.rdForeignToolWeight.toFixed(2)} * spillover * max(0, A_other(t - lag) - 1))
   S_ai   = 1 + feedback * (A_tool^${g.rdToolCapabilityExponent.toFixed(2)} - 1)
   L_eff  = H / (v + (1 - v) / S_ai)           [bounded by 1/v as S_ai -> inf]
   effort = (rdCompute / ${g.rdRefB300e.toFixed(1)})^alpha_rd * L_eff^(1 - alpha_rd)   [0 if rdCompute = 0]
   d(ln A_own) = ${g.baseAlgoGrowthPerYear.toFixed(2)} * effort^(1 - ${g.ideasReturnsPhi.toFixed(2)}) * dt   (capped at frontierCap = ${g.frontierCap})

4. Scale-normalized log-space CES velocity (min <= CES <= max for all sigma):
   inf    = max(${g.domainComputeFloorRatio.toFixed(2)}, domCompute / ${g.domainComputeRefB300e.toFixed(1)})^${g.inferenceScaleExponent.toFixed(2)}   [${g.domainComputeFloorRatio.toFixed(2)} = legacy/non-AI floor]
   cog    = A_acc^beta * inf * (integ / integRef)
   sigma  = clamp(sigma_d * scale, ${g.weakLinkSigmaMin.toFixed(2)}, ${g.weakLinkSigmaMax.toFixed(2)})                      [weak-link CES < 1]
          = clamp(1 + ${g.broadAutomationSigmaSlope.toFixed(2)} * sigma_d * scale, ${g.broadAutomationSigmaFloor.toFixed(2)}, ${g.broadAutomationSigmaCap.toFixed(2)})   [broad automation > 1]
   vel    = CES(cog, phys; alpha, sigma)   [exact limits at sigma -> 0, 1, inf]

5. Six-stage delivery path & cohort commissioning queue (no shared-facility congestion):
   Starts = annualCommissioning_d * vel^${g.startsVelocityExponent.toFixed(2)}
   T_del  = T_cog + T_tool + T_mat + T_verif + T_reg + T_deploy
   [Fixed min. elapsed time: nuclear irradiation 2.40 yr, human clinical follow-up 3.20 yr]
   [Opening WIP = sum of discrete ceil(T_0 / dt) cohort bins; zero drain residual]

6. Exact matched counterfactual (ΔY):
   ΔY_d(t) = Stock_active,d(t) - Stock_frozen_2026Q4_AI,d(t)
   [Freezes both frontier capability AND opening inf factor -> exact 0.00 in null run]`;
}

/** Theoretical fixed-physical velocity ceiling for sigma < 1 (physical = 1, cognitive -> inf). */
export function cesFixedPhysicalCeiling(alpha: number, sigma: number): number | null {
  if (sigma >= 1) return null;
  const rho = (sigma - 1) / sigma;
  return Math.pow(1 - alpha, 1 / rho);
}

/** Strict validation and bounds clamping (shared specification with Python mirror). */
export function sanitizeControls(raw: Partial<Controls> | undefined): Controls {
  const b = BASELINE_CONTROLS;
  const p = (raw ?? {}) as Partial<Controls> & { rivalModel?: string };

  const layer = RUNNABLE_LAYERS.includes(p.computeLayer as RunnableLayerId)
    ? (p.computeLayer as RunnableLayerId)
    : b.computeLayer;

  // Backwards compatibility if legacy URL passes ?rivalModel=...
  let deliveryMode: DeliveryMode = DELIVERY_MODES.includes(p.deliveryMode as DeliveryMode)
    ? (p.deliveryMode as DeliveryMode)
    : b.deliveryMode;
  let substitutabilityRegime: SubstitutabilityRegime = SUBSTITUTABILITY_REGIMES.includes(
    p.substitutabilityRegime as SubstitutabilityRegime
  )
    ? (p.substitutabilityRegime as SubstitutabilityRegime)
    : b.substitutabilityRegime;

  if (!p.deliveryMode && p.rivalModel) {
    if (p.rivalModel === "cohort_queue") deliveryMode = "cohort_queue";
    if (p.rivalModel === "bottleneck_ces" || p.rivalModel === "broad_automation") {
      deliveryMode = "continuous_flow";
    }
  }
  if (!p.substitutabilityRegime && p.rivalModel === "broad_automation") {
    substitutabilityRegime = "broad_automation";
  }

  const num = (v: unknown, def: number, lo: number, hi: number) =>
    typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : def;
  const bool = (v: unknown, def: boolean) => (typeof v === "boolean" ? v : def);

  return {
    computeLayer: layer,
    deliveryMode,
    substitutabilityRegime,
    equalStartingPriors: bool(p.equalStartingPriors, b.equalStartingPriors),
    asymmetricOpeningLevels: bool(p.asymmetricOpeningLevels, b.asymmetricOpeningLevels),
    diffusionLagMonths: Math.round(num(p.diffusionLagMonths, b.diffusionLagMonths, 0, 36)),
    spilloverShare: num(p.spilloverShare, b.spilloverShare, 0.2, 0.99),
    rdComputeShareAlpha: num(p.rdComputeShareAlpha, b.rdComputeShareAlpha, 0.25, 0.75),
    aiRdFeedback: num(p.aiRdFeedback, b.aiRdFeedback, 0, 1.5),
    verificationShareV: num(p.verificationShareV, b.verificationShareV, 0, 0.85),
    sigmaScale: num(p.sigmaScale, b.sigmaScale, 0.55, 1.65),
    floorRelaxation: num(p.floorRelaxation, b.floorRelaxation, 0, 0.85),
    usGridReform: num(p.usGridReform, b.usGridReform, 0, 1),
    cnDomesticChipRate: num(p.cnDomesticChipRate, b.cnDomesticChipRate, 0.08, 0.55),
    usBacklashFriction: num(p.usBacklashFriction, b.usBacklashFriction, 0, 0.85),
    cnUtilizationCatchup: num(p.cnUtilizationCatchup, b.cnUtilizationCatchup, 0, 1),
    usRdShare: num(p.usRdShare, b.usRdShare, 0, 0.95),
    usScienceShare: num(p.usScienceShare, b.usScienceShare, 0, 0.7),
    usIndustrialShare: num(p.usIndustrialShare, b.usIndustrialShare, 0, 0.8),
    usCyberShare: num(p.usCyberShare, b.usCyberShare, 0, 0.6),
    cnRdShare: num(p.cnRdShare, b.cnRdShare, 0, 0.95),
    cnScienceShare: num(p.cnScienceShare, b.cnScienceShare, 0, 0.7),
    cnIndustrialShare: num(p.cnIndustrialShare, b.cnIndustrialShare, 0, 0.8),
    cnCyberShare: num(p.cnCyberShare, b.cnCyberShare, 0, 0.6),
    vcadCapActive: bool(p.vcadCapActive, b.vcadCapActive),
    bisRemoteRuleActive: bool(p.bisRemoteRuleActive, b.bisRemoteRuleActive),
    bisSevereCutoff: bool(p.bisSevereCutoff, b.bisSevereCutoff),
    bypassEnabled: bool(p.bypassEnabled, b.bypassEnabled),
    dualUseShockMode: bool(p.dualUseShockMode, b.dualUseShockMode),
    reinvestmentRate: num(p.reinvestmentRate, b.reinvestmentRate, 0, 0.35)
  };
}

/** Map UI controls into strictly symmetric ActorConfig objects. */
export function buildActorConfigs(controls: Controls): Record<Actor, ActorConfig> {
  const usRaw = rawParams.actors.US;
  const cnRaw = rawParams.actors.CN;
  const scUs = rawParams.stateCommandFactors.US;
  const scCn = rawParams.stateCommandFactors.CN;
  const g = rawParams.globals;

  const isCompany = controls.computeLayer === "company_used";
  const isStateCmd = controls.computeLayer === "state_command";

  // BIS remote-access drop applies strictly to China's 0.6M remote cloud portion:
  // default = 330k / 600k = 55% of remote cloud (~15.7% of total 2.1M, matching CTS Appendix F)
  // severe  = 600k / 600k = 100% of remote cloud (28.6% of total 2.1M)
  const cnTotalComp = cnRaw.installedStartB300e + cnRaw.remoteCloudStartB300e;
  const bisTargetTotalFrac = controls.bisSevereCutoff
    ? g.bisSevereAtRiskShare
    : g.bisDefaultAtRiskShare;
  const cnRemoteCutoffDrop =
    controls.bisRemoteRuleActive && isCompany && cnRaw.remoteCloudStartB300e > 0
      ? clamp((bisTargetTotalFrac * cnTotalComp) / cnRaw.remoteCloudStartB300e, 0, 1)
      : 0;

  // Optional equal-starting-priors isolation (geometric means for structural priors, equal opening stock = 100)
  const eq = controls.equalStartingPriors;
  const useAsymLevels = !eq && controls.asymmetricOpeningLevels;
  const eqSupply = {} as Record<DomainId, number>;
  const eqInv = {} as Record<DomainId, number>;
  const eqInteg = {} as Record<DomainId, number>;
  const eqStock = {} as Record<DomainId, number>;
  for (const dId of DOMAINS) {
    eqSupply[dId] = Math.sqrt(usRaw.supplyDepth[dId] * cnRaw.supplyDepth[dId]);
    eqInv[dId] = Math.sqrt(usRaw.annualInvestment[dId] * cnRaw.annualInvestment[dId]);
    eqInteg[dId] = Math.sqrt(usRaw.openingIntegration[dId] * cnRaw.openingIntegration[dId]);
    eqStock[dId] = 100.0;
  }
  const eqIndGrowth = 0.5 * (usRaw.industrialGrowthRate + cnRaw.industrialGrowthRate);
  const eqPermit = Math.sqrt(usRaw.permitSpeed * cnRaw.permitSpeed);
  const eqPowerRatio = Math.sqrt(usRaw.powerStartRatio * cnRaw.powerStartRatio);

  // Domestic opening power is anchored strictly to domestic installed stock (invariant to cloud rentals or prospective grid reform!)
  const usPowerRatio = eq ? eqPowerRatio : usRaw.powerStartRatio;
  const cnPowerRatio = eq ? eqPowerRatio : cnRaw.powerStartRatio;

  const usInv: Record<DomainId, number> = eq ? { ...eqInv } : { ...usRaw.annualInvestment };
  // Prospective grid reform boosts future grid investment & permitting (never retroactively alters t=0 opening power)
  usInv.energy_grid *= 1 + 0.45 * controls.usGridReform;

  const cnInv = {} as Record<DomainId, number>;
  for (const dId of DOMAINS) {
    cnInv[dId] = eq
      ? eqInv[dId]
      : useAsymLevels
        ? cnRaw.annualInvestment[dId] * (cnRaw.openingStock[dId] / 100.0)
        : cnRaw.annualInvestment[dId];
  }

  return {
    US: {
      name: usRaw.name,
      short: "US",
      installedStartB300e: usRaw.installedStartB300e,
      remoteCloudStartB300e: isCompany ? usRaw.remoteCloudStartB300e : 0,
      openingPowerB300e: usRaw.installedStartB300e * usPowerRatio,
      chipGrowthRate: usRaw.chipGrowthRate,
      utilizationStart: isStateCmd ? scUs.utilizationReady : usRaw.utilizationStart,
      utilizationCeiling: isStateCmd ? Math.max(scUs.utilizationReady, usRaw.utilizationCeiling) : usRaw.utilizationCeiling,
      utilizationGainRate: usRaw.utilizationGainRate,
      stackEfficiency: isStateCmd ? scUs.workloadStackFactor : usRaw.stackEfficiency,
      mobilizationFactor: isStateCmd ? scUs.legalReach * scUs.contractualRetask30d : 1.0,
      humanRdLabor: usRaw.humanRdLabor,
      industrialGrowthRate: eq ? eqIndGrowth : usRaw.industrialGrowthRate,
      supplyDepth: eq ? { ...eqSupply } : { ...usRaw.supplyDepth },
      permitSpeed: (eq ? eqPermit : usRaw.permitSpeed) + controls.usGridReform * 0.55,
      backlashDrag: controls.usBacklashFriction,
      remoteCutoffDrop: 0,
      foreignChipDependence: usRaw.foreignChipDependence,
      foreignCloudDependence: usRaw.foreignCloudDependence,
      foreignMaterialDependence: usRaw.foreignMaterialDependence,
      openingStock: { ...eqStock },
      openingIntegration: eq ? { ...eqInteg } : { ...usRaw.openingIntegration },
      annualInvestment: usInv,
      baseAllocation: normalizeAllocation(
        controls.usRdShare,
        controls.usScienceShare,
        controls.usIndustrialShare,
        controls.usCyberShare,
        null
      ),
      rdCapFrom2027: controls.vcadCapActive ? 0.2 : null
    },
    CN: {
      name: cnRaw.name,
      short: "CN",
      installedStartB300e: cnRaw.installedStartB300e,
      remoteCloudStartB300e: isCompany ? cnRaw.remoteCloudStartB300e : 0,
      openingPowerB300e: cnRaw.installedStartB300e * cnPowerRatio,
      chipGrowthRate: controls.cnDomesticChipRate,
      utilizationStart: isStateCmd ? scCn.utilizationReady : cnRaw.utilizationStart,
      utilizationCeiling: isStateCmd ? Math.max(scCn.utilizationReady, cnRaw.utilizationCeiling) : cnRaw.utilizationCeiling,
      utilizationGainRate: cnRaw.utilizationGainRate + controls.cnUtilizationCatchup * 0.18,
      stackEfficiency: isStateCmd
        ? scCn.workloadStackFactor
        : cnRaw.stackEfficiency + controls.cnUtilizationCatchup * 0.14,
      mobilizationFactor: isStateCmd ? scCn.legalReach * scCn.contractualRetask30d : 1.0,
      humanRdLabor: eq ? usRaw.humanRdLabor : cnRaw.humanRdLabor,
      industrialGrowthRate: eq ? eqIndGrowth : cnRaw.industrialGrowthRate,
      supplyDepth: eq ? { ...eqSupply } : { ...cnRaw.supplyDepth },
      permitSpeed: eq ? eqPermit : cnRaw.permitSpeed,
      backlashDrag: eq ? controls.usBacklashFriction : 0.05,
      remoteCutoffDrop: cnRemoteCutoffDrop,
      foreignChipDependence: cnRaw.foreignChipDependence,
      foreignCloudDependence: cnRaw.foreignCloudDependence,
      foreignMaterialDependence: cnRaw.foreignMaterialDependence,
      openingStock: useAsymLevels ? { ...cnRaw.openingStock } : { ...eqStock },
      openingIntegration: eq ? { ...eqInteg } : { ...cnRaw.openingIntegration },
      annualInvestment: cnInv,
      baseAllocation: normalizeAllocation(
        controls.cnRdShare,
        controls.cnScienceShare,
        controls.cnIndustrialShare,
        controls.cnCyberShare,
        null
      ),
      rdCapFrom2027: null
    }
  };
}

function computeStageTimings(
  domainId: DomainId,
  cognitive: number,
  accessibleCap: number,
  permitSpeed: number,
  backlashDrag: number,
  controls: Controls,
  qualifiedBypass: boolean
): StageTiming[] {
  const d = rawParams.domains[domainId];
  const relax =
    1 -
    controls.floorRelaxation *
      (1 - Math.exp(-0.14 * Math.max(0, accessibleCap - 1))) *
      0.4;
  const effectivePermit = Math.max(0.35, permitSpeed * (1 - 0.35 * backlashDrag));

  return d.stages.map((s) => {
    // Clock-locked stages (neutron irradiation exposure, Phase I-III patient follow-up)
    // cannot be compressed by generic floorRelaxation or unrelated magnet substitution.
    const bypassMult =
      qualifiedBypass && s.bypassEligible && !s.clockLocked
        ? rawParams.globals.bypassFloorFactor
        : 1.0;
    const floor = s.clockLocked ? s.floor : s.floor * relax * bypassMult;
    const variablePart = Math.max(0, s.years - floor);
    const permitDiv = s.permitSensitive ? effectivePermit : 1.0;
    const aiDiv = 1 + s.aiShare * Math.max(0, cognitive - 1) * 0.52;
    const years = floor + variablePart / aiDiv / permitDiv;
    return {
      key: s.key,
      label: s.label,
      baselineYears: s.years,
      years,
      floor,
      savedYears: s.years - years,
      clockLocked: s.clockLocked
    };
  });
}

export type SimOverrides = {
  baseAlgoGrowthPerYear?: number;
  inferenceScaleExponent?: number;
  flopsPerWattGainPerYear?: number;
  frontierCap?: number;
};

type CoreSimResult = {
  snapshots: Snapshot[];
  milestones: Record<Actor, ActorMilestones>;
  openingInfFactor: Record<Actor, Record<DomainId, number>>;
};

function runCore(
  controls: Controls,
  actorConfigs: Record<Actor, ActorConfig>,
  frozenFrontier: boolean,
  fixedOpeningInf?: Record<Actor, Record<DomainId, number>>,
  overrides: SimOverrides = {}
): CoreSimResult {
  const dt = rawParams.dt;
  const totalSteps = Math.round((rawParams.endYear - rawParams.startYear) / dt);
  const g = {
    ...rawParams.globals,
    ...(overrides.baseAlgoGrowthPerYear !== undefined
      ? { baseAlgoGrowthPerYear: overrides.baseAlgoGrowthPerYear }
      : {}),
    ...(overrides.inferenceScaleExponent !== undefined
      ? { inferenceScaleExponent: overrides.inferenceScaleExponent }
      : {}),
    ...(overrides.flopsPerWattGainPerYear !== undefined
      ? { flopsPerWattGainPerYear: overrides.flopsPerWattGainPerYear }
      : {}),
    ...(overrides.frontierCap !== undefined ? { frontierCap: overrides.frontierCap } : {})
  };
  const lagSteps = Math.round(controls.diffusionLagMonths / 3);

  const stock: Record<Actor, Record<DomainId, number>> = {
    US: { ...actorConfigs.US.openingStock },
    CN: { ...actorConfigs.CN.openingStock }
  };
  const pipeline: Record<Actor, Record<DomainId, number>> = {
    US: {} as Record<DomainId, number>,
    CN: {} as Record<DomainId, number>
  };
  const cohorts: Record<Actor, Record<DomainId, number[]>> = {
    US: {} as Record<DomainId, number[]>,
    CN: {} as Record<DomainId, number[]>
  };

  // Initialize opening WIP strictly equal to sum of initial cohort bins (exact conservation on zero-start drain!)
  for (const actor of ACTORS) {
    const a = actorConfigs[actor];
    for (const dId of DOMAINS) {
      const d = rawParams.domains[dId];
      const openStages = computeStageTimings(dId, 1.0, 1.0, a.permitSpeed, a.backlashDrag, controls, false);
      const openDur = openStages.reduce((acc, s) => acc + s.years, 0);
      const steadyFlow = a.openingStock[dId] * d.depreciation;
      const waitQ = Math.max(1, Math.ceil(openDur / dt));
      const ring = new Array<number>(totalSteps + 120).fill(0);
      let exactWip = 0;
      for (let q = 0; q < waitQ; q++) {
        ring[q] = steadyFlow * dt;
        exactWip += ring[q];
      }
      cohorts[actor][dId] = ring;
      pipeline[actor][dId] = controls.deliveryMode === "cohort_queue" ? exactWip : steadyFlow * openDur;
    }
  }

  const logAlgo: Record<Actor, number> = { US: 0, CN: 0 };
  const ownCapHistory: Record<Actor, number[]> = { US: [], CN: [] };
  const scienceCum: Record<Actor, number> = { US: 0, CN: 0 };
  const discoveryYear: Record<Actor, number | null> = { US: null, CN: null };
  const reinvestCum: Record<Actor, number> = { US: 0, CN: 0 };
  const initialVelocity: Record<Actor, Record<DomainId, number>> = {
    US: {} as Record<DomainId, number>,
    CN: {} as Record<DomainId, number>
  };
  const openingInfFactor: Record<Actor, Record<DomainId, number>> = {
    US: {} as Record<DomainId, number>,
    CN: {} as Record<DomainId, number>
  };
  const prevDomainRatio: Record<DomainId, number> = {} as Record<DomainId, number>;
  const milestones: Record<Actor, ActorMilestones> = {
    US: { cap4x: null, cap12x: null, capHitYear: null },
    CN: { cap4x: null, cap12x: null, capHitYear: null }
  };

  const snapshots: Snapshot[] = [];

  for (let step = 0; step <= totalSteps; step++) {
    const year = rawParams.startYear + step * dt;
    const x = year - rawParams.startYear;

    const currentOwnCap: Record<Actor, number> = {
      US: frozenFrontier ? 1.0 : Math.exp(logAlgo.US),
      CN: frozenFrontier ? 1.0 : Math.exp(logAlgo.CN)
    };
    ownCapHistory.US.push(currentOwnCap.US);
    ownCapHistory.CN.push(currentOwnCap.CN);

    for (const actor of ACTORS) {
      const cap = currentOwnCap[actor];
      const prev = step > 0 ? ownCapHistory[actor][step - 1] : cap;
      if (milestones[actor].cap4x === null && cap >= 4.0) {
        const frac = cap > prev ? (4.0 - prev) / (cap - prev) : 0;
        milestones[actor].cap4x = step === 0 ? year : year - dt + frac * dt;
      }
      if (milestones[actor].cap12x === null && cap >= 12.0) {
        const frac = cap > prev ? (12.0 - prev) / (cap - prev) : 0;
        milestones[actor].cap12x = step === 0 ? year : year - dt + frac * dt;
      }
      if (milestones[actor].capHitYear === null && cap >= g.frontierCap - 1e-6) {
        milestones[actor].capHitYear = year;
      }
    }

    const actorSnaps = {} as Record<Actor, ActorSnapshot>;
    const rdEffortFlow: Record<Actor, number> = { US: 0, CN: 0 };

    for (const actor of ACTORS) {
      const other: Actor = actor === "US" ? "CN" : "US";
      const a = actorConfigs[actor];

      // VCAD pacing activates cleanly starting 2027 Q1 (year >= 2027.0)
      const activeAlloc =
        a.rdCapFrom2027 !== null && year >= 2027.0
          ? normalizeAllocation(
              a.baseAllocation.capabilities_rd,
              a.baseAllocation.science_rd,
              a.baseAllocation.industrial_inference,
              a.baseAllocation.strategic_cyber,
              a.rdCapFrom2027
            )
          : a.baseAllocation;

      const softGain = Math.max(0, stock[actor].software_cyber / a.openingStock.software_cyber - 1);
      const indGain = Math.max(0, stock[actor].industrial_defense / a.openingStock.industrial_defense - 1);
      const gridRatio = Math.max(0.2, stock[actor].energy_grid / a.openingStock.energy_grid);
      const gridGain = Math.max(0, gridRatio - 1);

      const reinvestMult = frozenFrontier ? 1.0 : 1 + reinvestCum[actor];
      const domChipB300e = a.installedStartB300e * Math.exp(a.chipGrowthRate * x) * reinvestMult;

      // Physically strict domestic power envelope: grid capacity * explicit silicon FLOPS/W gains.
      // Identical idle chips receive zero free electricity (min(C, P)).
      const powerCapB300e =
        a.openingPowerB300e *
        Math.pow(gridRatio, g.powerGridExponent) *
        Math.exp(g.flopsPerWattGainPerYear * x);
      const energizedDomB300e = Math.min(domChipB300e, powerCapB300e);
      const idleChipB300e = Math.max(0, domChipB300e - energizedDomB300e);

      // Foreign cloud rentals draw power at their offshore host site; BIS rule takes effect post-17 Feb 2027 (2027 Q1+)
      const remoteDrop = year >= 2027.0 ? a.remoteCutoffDrop : 0.0;
      const remoteCloudB300e =
        a.remoteCloudStartB300e * Math.exp(a.chipGrowthRate * 0.5 * x) * (1 - remoteDrop);
      const energizedB300e = energizedDomB300e + remoteCloudB300e;

      const utilization =
        a.utilizationCeiling -
        (a.utilizationCeiling - a.utilizationStart) * Math.exp(-a.utilizationGainRate * x);
      const usableB300e =
        energizedB300e *
        utilization *
        a.stackEfficiency *
        a.mobilizationFactor *
        (1 + g.softUsableBonusCoeff * Math.log1p(softGain));

      // Cross-border spillover via open weights / distillation / delayed replication
      const lagIdx = Math.max(0, step - lagSteps);
      const rivalLagged = ownCapHistory[other][lagIdx];
      const spilloverCap = 1 + Math.max(0, rivalLagged - 1) * controls.spilloverShare;
      const accessibleRaw = frozenFrontier ? 1.0 : Math.max(currentOwnCap[actor], spilloverCap);

      // Endogenous frontier R&D with verification-cycle bottleneck (Amdahl limit v) and zero-R&D exact stop
      const rdB300e = usableB300e * activeAlloc.capabilities_rd;
      const safetyB300e = usableB300e * activeAlloc.safety_assurance;
      if (rdB300e <= 1e-12 || frozenFrontier) {
        rdEffortFlow[actor] = 0;
      } else {
        const rdNorm = rdB300e / g.rdRefB300e;
        const labCap = Math.max(
          currentOwnCap[actor],
          1 + Math.max(0, rivalLagged - 1) * controls.spilloverShare * g.rdForeignToolWeight
        );
        const rawSpeedup =
          1 + controls.aiRdFeedback * Math.max(0, Math.pow(labCap, g.rdToolCapabilityExponent) - 1);
        const v = clamp(controls.verificationShareV, 0, 0.95);
        const rdLabor = a.humanRdLabor / (v + (1 - v) / Math.max(1, rawSpeedup));
        const alphaRd = controls.rdComputeShareAlpha;
        rdEffortFlow[actor] = Math.pow(rdNorm, alphaRd) * Math.pow(rdLabor, 1 - alphaRd);
      }

      // Dual-use compliance access disruption (damped by dedicated safety_assurance share, NOT idle racks)
      const safetyBuffer = clamp(activeAlloc.safety_assurance * 3.5, 0, 0.72);
      const shockPenalty =
        !frozenFrontier && controls.dualUseShockMode
          ? Math.max(0.02, 0.14 * (1 - safetyBuffer))
          : 0.0;
      const accessibleCapability = frozenFrontier
        ? 1.0
        : Math.max(1.0, accessibleRaw * (1 - shockPenalty));

      const disc = frozenFrontier ? null : discoveryYear[actor];
      const qual = disc === null ? null : disc + g.bypassQualLagYears;
      const qualifiedBypass =
        !frozenFrontier && controls.bypassEnabled && qual !== null && year >= qual;
      const bypassState: ActorSnapshot["bypassState"] = !controls.bypassEnabled
        ? "off"
        : disc === null
          ? "research"
          : !qualifiedBypass
            ? "qualifying"
            : "qualified";

      const domains = {} as Record<DomainId, DomainSnapshot>;

      for (const dId of DOMAINS) {
        const d = rawParams.domains[dId];
        const split = rawParams.domainBucketShare[dId];
        const bucketKey = split.bucket as AllocKey;
        // Strictly conserved GPU-hours: sum across all 5 domains + rdB300e + safetyB300e === usableB300e
        const domainComputeB300e = usableB300e * activeAlloc[bucketKey] * split.share;

        const rawInf = Math.pow(
          Math.max(g.domainComputeFloorRatio, domainComputeB300e / g.domainComputeRefB300e),
          g.inferenceScaleExponent
        );
        if (step === 0) {
          openingInfFactor[actor][dId] = rawInf;
        }
        // Frozen counterfactual keeps each actor/domain's exact opening inference factor (zero artificial gap!)
        const infFactor = frozenFrontier
          ? (fixedOpeningInf ? fixedOpeningInf[actor][dId] : openingInfFactor[actor][dId])
          : rawInf;

        const openI = a.openingIntegration[dId];
        const integ =
          d.integrationCeiling /
          (1 + (d.integrationCeiling / openI - 1) * Math.exp(-d.integrationGrowth * x));
        const cognitive =
          Math.pow(accessibleCapability, d.beta) * infFactor * (integ / d.integrationRef);

        const matMod =
          (dId === "industrial_defense" || dId === "science_materials") && qualifiedBypass
            ? 1.18
            : 1.0;
        const physical =
          Math.exp(a.industrialGrowthRate * x) *
          a.supplyDepth[dId] *
          matMod *
          (1 + 0.14 * Math.log1p(indGain)) *
          (1 + 0.1 * Math.log1p(gridGain));

        const sigmaUsed = effectiveSigma(dId, controls);

        const velocity = cesVelocity(cognitive, physical, d.alpha, sigmaUsed);
        if (step === 0) {
          initialVelocity[actor][dId] = velocity;
        }
        const speedup = velocity / Math.max(1e-9, initialVelocity[actor][dId]);

        const stages = computeStageTimings(
          dId,
          cognitive,
          accessibleCapability,
          a.permitSpeed,
          a.backlashDrag,
          controls,
          qualifiedBypass
        );
        const totalYears = stages.reduce((acc, s) => acc + s.years, 0);
        const longestStage = stages.reduce((best, s) => (s.years > best.years ? s : best)).label;

        const starts = a.annualInvestment[dId] * Math.pow(velocity, g.startsVelocityExponent);
        const completions =
          controls.deliveryMode === "cohort_queue"
            ? cohorts[actor][dId][step] / dt
            : pipeline[actor][dId] / Math.max(dt, totalYears);

        // Illustrative immediate dependency haircut (monotone under BIS; 100% retained when all foreign dependences = 0)
        const chipPen = a.foreignChipDependence * (dId === "software_cyber" ? 0.34 : 0.16);
        const cloudPen = a.foreignCloudDependence * 0.42;
        const matPen =
          dId === "industrial_defense" || dId === "science_materials"
            ? a.foreignMaterialDependence * (qualifiedBypass ? 0.18 : 0.34)
            : 0.0;
        const retainedFrac = clamp(1 - chipPen - cloudPen - matPen, 0.28, 1.0);
        const cutoffHaircut = stock[actor][dId] * retainedFrac;

        domains[dId] = {
          capacity: stock[actor][dId],
          pipeline: pipeline[actor][dId],
          starts,
          completions,
          velocity,
          speedup,
          cognitive,
          physical,
          integration: integ,
          sigmaUsed,
          totalYears,
          stages,
          longestStage,
          cutoffHaircut,
          domainComputeB300e,
          deltaY: 0,
          logRatioShiftPerYr: 0
        };
      }

      actorSnaps[actor] = {
        domChipB300e,
        remoteCloudB300e,
        powerCapB300e,
        energizedDomB300e,
        idleChipB300e,
        energizedB300e,
        usableB300e,
        rdB300e,
        safetyB300e,
        utilization,
        allocation: activeAlloc,
        ownCapability: currentOwnCap[actor],
        accessibleCapability,
        bypassState,
        bypassDiscoveryYear: disc,
        bypassQualYear: qual,
        aiVelocityGainPct: 0,
        domains
      };
    }

    // Per-domain annualized log-ratio shift (no hidden cross-domain composite score!)
    for (const dId of DOMAINS) {
      const ratio =
        actorSnaps.US.domains[dId].capacity /
        Math.max(1e-9, actorSnaps.CN.domains[dId].capacity);
      const shift =
        step === 0 ? 0 : (Math.log(ratio) - Math.log(Math.max(1e-9, prevDomainRatio[dId]))) / dt;
      prevDomainRatio[dId] = ratio;
      actorSnaps.US.domains[dId].logRatioShiftPerYr = shift;
      actorSnaps.CN.domains[dId].logRatioShiftPerYr = -shift;
    }

    snapshots.push({ step, year, actors: actorSnaps });
    if (step === totalSteps) break;

    // Advance state variables after recording current snapshot
    for (const actor of ACTORS) {
      const snap = actorSnaps[actor];

      if (!frozenFrontier && rdEffortFlow[actor] > 0) {
        const dLog =
          g.baseAlgoGrowthPerYear * Math.pow(rdEffortFlow[actor], 1 - g.ideasReturnsPhi) * dt;
        logAlgo[actor] = Math.min(Math.log(g.frontierCap), logAlgo[actor] + dLog);
      }

      if (!frozenFrontier && controls.reinvestmentRate > 0) {
        let avgLogSp = 0;
        for (const dId of DOMAINS) {
          avgLogSp +=
            rawParams.domains[dId].velocityWeight *
            Math.max(0, Math.log(Math.max(1, snap.domains[dId].speedup)));
        }
        reinvestCum[actor] = Math.min(
          1.4,
          reinvestCum[actor] + controls.reinvestmentRate * avgLogSp * 0.22 * dt
        );
      }

      for (const dId of DOMAINS) {
        const d = rawParams.domains[dId];
        const ds = snap.domains[dId];
        const addAmt = ds.starts * dt;
        const depAmt = d.depreciation * stock[actor][dId] * dt;

        if (controls.deliveryMode === "cohort_queue") {
          const waitQ = Math.max(1, Math.ceil(ds.totalYears / dt));
          const releaseIdx = step + waitQ;
          if (releaseIdx < cohorts[actor][dId].length) {
            cohorts[actor][dId][releaseIdx] += addAmt;
          }
          const compAmt = cohorts[actor][dId][step];
          pipeline[actor][dId] = Math.max(0, pipeline[actor][dId] + addAmt - compAmt);
          stock[actor][dId] = Math.max(1, stock[actor][dId] + compAmt - depAmt);
        } else {
          const compAmt = ds.completions * dt;
          pipeline[actor][dId] = Math.max(0, pipeline[actor][dId] + addAmt - compAmt);
          stock[actor][dId] = Math.max(1, stock[actor][dId] + compAmt - depAmt);
        }
      }

      if (!frozenFrontier && controls.bypassEnabled) {
        const sciStep =
          snap.domains.science_materials.cognitive *
          Math.max(0.25, snap.allocation.science_rd / 0.12) *
          dt;
        scienceCum[actor] += sciStep;
        if (discoveryYear[actor] === null && scienceCum[actor] >= g.bypassThresholdYears) {
          discoveryYear[actor] = year + dt;
        }
      }
    }
  }

  return { snapshots, milestones, openingInfFactor };
}

/** Compute fixed-level catch-up quarters at any inspected quarter (null = censored beyond 2040). */
export function computeCatchUpAtYear(
  snapshots: Snapshot[],
  domain: DomainId,
  refYear: number
): CatchUpResult {
  const idx = snapshots.findIndex((s) => Math.abs(s.year - refYear) < 0.01);
  if (idx < 0) return { leader: "TIE", quarters: 0 };
  const s = snapshots[idx];
  const usVal = s.actors.US.domains[domain].capacity;
  const cnVal = s.actors.CN.domains[domain].capacity;
  if (Math.abs(usVal - cnVal) < 0.05) return { leader: "TIE", quarters: 0 };

  if (usVal > cnVal) {
    for (let k = idx + 1; k < snapshots.length; k++) {
      if (snapshots[k].actors.CN.domains[domain].capacity >= usVal) {
        return { leader: "US", quarters: k - idx };
      }
    }
    return { leader: "US", quarters: null };
  } else {
    for (let k = idx + 1; k < snapshots.length; k++) {
      if (snapshots[k].actors.US.domains[domain].capacity >= cnVal) {
        return { leader: "CN", quarters: k - idx };
      }
    }
    return { leader: "CN", quarters: null };
  }
}

/** Run full simulation alongside exact matched frozen-2026-AI counterfactual. */
export function simulateV2(
  rawControls: Partial<Controls> = BASELINE_CONTROLS,
  customActors?: Record<Actor, ActorConfig>,
  presetId: string | null = null,
  overrides: SimOverrides = {}
): RunResult {
  const controls = sanitizeControls(rawControls);
  const actors = customActors ?? buildActorConfigs(controls);
  const active = runCore(controls, actors, false, undefined, overrides);
  const frozen = runCore(controls, actors, true, active.openingInfFactor, overrides);

  for (let i = 0; i < active.snapshots.length; i++) {
    for (const actor of ACTORS) {
      let weightedLogVelDiff = 0;
      for (const dId of DOMAINS) {
        const aDom = active.snapshots[i].actors[actor].domains[dId];
        const fDom = frozen.snapshots[i].actors[actor].domains[dId];
        aDom.deltaY = aDom.capacity - fDom.capacity;
        weightedLogVelDiff +=
          rawParams.domains[dId].velocityWeight *
          Math.log(Math.max(1e-9, aDom.velocity) / Math.max(1e-9, fDom.velocity));
      }
      // Strictly 0.00% in null run; measures domain-weighted AI velocity lift over matched frozen run
      active.snapshots[i].actors[actor].aiVelocityGainPct = Math.expm1(weightedLogVelDiff) * 100;
    }
  }

  const crossovers = {} as Record<DomainId, number | null>;
  const catchUp2035 = {} as Record<DomainId, CatchUpResult>;

  for (const dId of DOMAINS) {
    let cross: number | null = null;
    for (let i = 1; i < active.snapshots.length; i++) {
      const prevDiff =
        active.snapshots[i - 1].actors.CN.domains[dId].capacity -
        active.snapshots[i - 1].actors.US.domains[dId].capacity;
      const currDiff =
        active.snapshots[i].actors.CN.domains[dId].capacity -
        active.snapshots[i].actors.US.domains[dId].capacity;
      if ((prevDiff < 0 && currDiff >= 0) || (prevDiff > 0 && currDiff <= 0)) {
        cross = active.snapshots[i].year;
        break;
      }
    }
    crossovers[dId] = cross;
    catchUp2035[dId] = computeCatchUpAtYear(active.snapshots, dId, 2035);
  }

  return {
    version: VERSION,
    presetId,
    controls,
    snapshots: active.snapshots,
    crossovers,
    milestones: active.milestones,
    catchUp2035
  };
}

/** 1-at-a-time p10 -> p90 Tornado sensitivity sweep at the exact inspected quarter. */
export function tornadoSensitivity(
  baseControls: Controls,
  domain: DomainId,
  year = 2035,
  metric: TornadoMetric = "ratio"
): TornadoBar[] {
  const pick = (r: RunResult) => {
    const snap =
      r.snapshots.find((s) => Math.abs(s.year - year) < 0.01) ??
      r.snapshots[r.snapshots.length - 1];
    if (metric === "us_delta") return snap.actors.US.domains[domain].deltaY;
    if (metric === "cn_delta") return snap.actors.CN.domains[domain].deltaY;
    return (
      snap.actors.US.domains[domain].capacity /
      Math.max(1e-6, snap.actors.CN.domains[domain].capacity)
    );
  };

  const baseOutcome = pick(simulateV2(baseControls));
  const bars: TornadoBar[] = [];

  for (const meta of rawParams.parameterMeta) {
    const key = meta.key as keyof Controls;
    const lowRun = simulateV2({ ...baseControls, [key]: meta.p10 });
    const highRun = simulateV2({ ...baseControls, [key]: meta.p90 });
    const lowOutcome = pick(lowRun);
    const highOutcome = pick(highRun);
    bars.push({
      key: meta.key,
      label: meta.label,
      unit: meta.unit,
      p10: meta.p10,
      p50: meta.p50,
      p90: meta.p90,
      lowOutcome,
      baseOutcome,
      highOutcome,
      spread: Math.abs(highOutcome - lowOutcome),
      evidenceClass: meta.evidenceClass,
      sourceId: meta.sourceId
    });
  }

  return bars.sort((a, b) => b.spread - a.spread);
}

/**
 * Isolated +10% single-input output sensitivity perturbations (unpriced — NOT economic ROI or shadow prices).
 * Each nudge changes strictly ONE independent quantity while holding all others fixed.
 */
export function inputSensitivities(
  baseControls: Controls,
  actor: Actor,
  domain: DomainId,
  year = 2035
): InputSensitivityItem[] {
  const baseActors = buildActorConfigs(baseControls);
  const getCap = (acts: Record<Actor, ActorConfig>) => {
    const r = runCore(baseControls, acts, false);
    const snap =
      r.snapshots.find((s) => Math.abs(s.year - year) < 0.01) ??
      r.snapshots[r.snapshots.length - 1];
    return snap.actors[actor].domains[domain].capacity;
  };
  const baseCap = getCap(baseActors);

  const nudge = (
    label: string,
    shortLabel: string,
    mutate: (a: ActorConfig) => void
  ): InputSensitivityItem => {
    const cloned = structuredClone(baseActors);
    mutate(cloned[actor]);
    const nextCap = getCap(cloned);
    return {
      lever: label,
      shortLabel,
      deltaUnits: nextCap - baseCap,
      pctGainFrom10Pct: ((nextCap - baseCap) / Math.max(1e-6, baseCap)) * 100,
      isHighest: false
    };
  };

  const items: InputSensitivityItem[] = [
    nudge("Domestic chip stock (+10%, power held fixed)", "Chips only", (a) => {
      a.installedStartB300e *= 1.1;
    }),
    nudge("Opening firm power headroom (+10%, chips fixed)", "Firm power", (a) => {
      a.openingPowerB300e *= 1.1;
    }),
    nudge("Domain physical supply depth (+10%)", "Supply chain", (a) => {
      a.supplyDepth[domain] *= 1.1;
    }),
    nudge("Permitting & approval speed (+10%)", "Permitting", (a) => {
      a.permitSpeed *= 1.1;
    }),
    nudge("Annual domain investment flow (+10%)", "Investment", (a) => {
      a.annualInvestment[domain] *= 1.1;
    }),
    nudge("Opening org integration depth (+10%)", "Org integration", (a) => {
      a.openingIntegration[domain] = Math.min(0.85, a.openingIntegration[domain] * 1.1);
    })
  ];

  items.sort((a, b) => b.pctGainFrom10Pct - a.pctGainFrom10Pct);
  if (items.length > 0 && items[0].pctGainFrom10Pct > 1e-6) {
    items[0].isHighest = true;
  }
  return items;
}

/** Seeded PRNG (Mulberry32) + Box-Muller standard normal for quantile-calibrated sampling. */
function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleStandardNormal(rand: () => number): number {
  const u1 = Math.max(1e-9, rand());
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/**
 * Split-normal sampler calibrated directly to declared P10 / mode / P90 (z_90 = 1.28155).
 * At baseline (mode = p50), 10th and 90th quantiles match declared p10 and p90 without truncation distortion.
 */
function sampleSplitNormal(
  rand: () => number,
  mode: number,
  p10: number,
  p50: number,
  p90: number
): number {
  const Z90 = 1.2815515655446004;
  const sigLo = Math.max(1e-4, (p50 - p10) / Z90);
  const sigHi = Math.max(1e-4, (p90 - p50) / Z90);
  const z = sampleStandardNormal(rand);
  return z < 0 ? mode + z * sigLo : mode + z * sigHi;
}

function quantile(sorted: number[], q: number): number {
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

export function monteCarloBands(
  baseControls: Controls,
  domain: DomainId,
  nSamples = 96,
  seed = 20261209
): MonteCarloBand[] {
  const rand = mulberry32(seed);
  // Annual Q4 grid from startYear (2026.75) through endYear (2040.75)
  const years: number[] = [];
  const stepIndices: number[] = [];
  const totalSteps = Math.round((rawParams.endYear - rawParams.startYear) / rawParams.dt);
  for (let s = 0; s <= totalSteps; s += 4) {
    stepIndices.push(s);
    years.push(rawParams.startYear + s * rawParams.dt);
  }

  const usBuckets: number[][] = years.map(() => []);
  const cnBuckets: number[][] = years.map(() => []);

  // Propagate CTS published 80% compute-ratio interval when on installed or company_used
  const layerMeta = rawParams.computeLayers[baseControls.computeLayer];
  const iv = layerMeta.interval80;
  const Z90 = 1.2815515655446004;
  const logRatioSigma =
    iv && iv.length === 2 && iv[0] > 0 && iv[1] > iv[0]
      ? Math.log(iv[1] / iv[0]) / (2 * Z90)
      : 0;

  for (let i = 0; i < nSamples; i++) {
    const sampled: Controls = { ...baseControls };
    for (const meta of rawParams.parameterMeta) {
      const k = meta.key as keyof Controls;
      const cur = baseControls[k];
      if (typeof cur === "number") {
        (sampled as Record<string, unknown>)[k] = sampleSplitNormal(
          rand,
          cur,
          meta.p10,
          meta.p50,
          meta.p90
        );
      }
    }
    const clean = sanitizeControls(sampled);
    const actors = buildActorConfigs(clean);
    if (logRatioSigma > 0) {
      // Symmetrically split CTS 80% ratio interval across both US and China stocks
      const z = clamp(sampleStandardNormal(rand), -2.5, 2.5);
      const usMult = Math.exp(0.5 * z * logRatioSigma);
      const cnMult = Math.exp(-0.5 * z * logRatioSigma);
      actors.US.installedStartB300e *= usMult;
      actors.US.remoteCloudStartB300e *= usMult;
      actors.CN.installedStartB300e *= cnMult;
      actors.CN.remoteCloudStartB300e *= cnMult;
    }
    const res = runCore(clean, actors, false);
    for (let yi = 0; yi < stepIndices.length; yi++) {
      const snap = res.snapshots[stepIndices[yi]];
      usBuckets[yi].push(snap.actors.US.domains[domain].capacity);
      cnBuckets[yi].push(snap.actors.CN.domains[domain].capacity);
    }
  }

  // Structural choice envelope across all 4 (deliveryMode x substitutabilityRegime) combinations
  const structRuns: CoreSimResult[] = [];
  for (const dm of DELIVERY_MODES) {
    for (const sr of SUBSTITUTABILITY_REGIMES) {
      const sc = sanitizeControls({ ...baseControls, deliveryMode: dm, substitutabilityRegime: sr });
      structRuns.push(runCore(sc, buildActorConfigs(sc), false));
    }
  }

  return years.map((year, yi) => {
    const us = usBuckets[yi].sort((a, b) => a - b);
    const cn = cnBuckets[yi].sort((a, b) => a - b);
    const idx = stepIndices[yi];
    const usS = structRuns.map((r) => r.snapshots[idx].actors.US.domains[domain].capacity);
    const cnS = structRuns.map((r) => r.snapshots[idx].actors.CN.domains[domain].capacity);
    return {
      year,
      usP10: quantile(us, 0.1),
      usP25: quantile(us, 0.25),
      usP50: quantile(us, 0.5),
      usP75: quantile(us, 0.75),
      usP90: quantile(us, 0.9),
      cnP10: quantile(cn, 0.1),
      cnP25: quantile(cn, 0.25),
      cnP50: quantile(cn, 0.5),
      cnP75: quantile(cn, 0.75),
      cnP90: quantile(cn, 0.9),
      usStructMin: Math.min(...usS),
      usStructMax: Math.max(...usS),
      cnStructMin: Math.min(...cnS),
      cnStructMax: Math.max(...cnS)
    };
  });
}

export function formatQuarter(year: number | null): string {
  if (year === null) return "None by 2040";
  const y = Math.floor(year);
  const q = Math.min(4, Math.max(1, Math.floor((year - y) * 4 + 1e-6) + 1));
  return `${y} Q${q}`;
}

/** Return every control that differs from the named reference preset. */
export function diffControlsFromPreset(controls: Controls, presetId: string): ControlDiffItem[] {
  const presetObj = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const ref = presetObj.controls as Controls;
  const diffs: ControlDiffItem[] = [];
  for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
    const cur = controls[key];
    const refVal = ref[key];
    if (typeof cur === "number" && typeof refVal === "number") {
      if (Math.abs(cur - refVal) > 1e-6) diffs.push({ key, current: cur, reference: refVal });
    } else if (cur !== refVal) {
      diffs.push({ key, current: cur, reference: refVal });
    }
  }
  return diffs;
}

/** Unambiguous plain-English description of indexed growth, crossover, and fixed-level catch-up. */
export function describeRelativeState(
  run: RunResult,
  domain: DomainId,
  inspectYear: number
): RelativeStateSummary {
  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];
  const open = run.snapshots[0];
  const usCap = snap.actors.US.domains[domain].capacity;
  const cnCap = snap.actors.CN.domains[domain].capacity;
  const usOpen = Math.max(1e-6, open.actors.US.domains[domain].capacity);
  const cnOpen = Math.max(1e-6, open.actors.CN.domains[domain].capacity);
  const usPctChange = ((usCap - usOpen) / usOpen) * 100;
  const cnPctChange = ((cnCap - cnOpen) / cnOpen) * 100;
  const isNormalizedGrowth =
    run.controls.equalStartingPriors || !run.controls.asymmetricOpeningLevels;
  const unitNoun = isNormalizedGrowth ? "growth index" : "stylized scenario index";

  const leader: Actor | "TIE" =
    Math.abs(usCap - cnCap) < 0.25 ? "TIE" : usCap > cnCap ? "US" : "CN";
  const trailingName = leader === "US" ? "China" : "the United States";
  const leaderName = leader === "US" ? "the United States" : "China";

  const headline =
    leader === "TIE"
      ? `Roughly matched in ${formatQuarter(snap.year)} (US ${formatSigned(usPctChange, 0)}% vs. China ${formatSigned(cnPctChange, 0)}%).`
      : isNormalizedGrowth
        ? `${leaderName.charAt(0).toUpperCase() + leaderName.slice(1)} grows faster from its late-2026 baseline (${formatSigned(leader === "US" ? usPctChange : cnPctChange, 0)}% vs. ${formatSigned(leader === "US" ? cnPctChange : usPctChange, 0)}%) — this does not imply higher absolute national capacity.`
        : `${leaderName.charAt(0).toUpperCase() + leaderName.slice(1)} leads on stylized relative levels (${(leader === "US" ? usCap : cnCap).toFixed(0)} vs. ${(leader === "US" ? cnCap : usCap).toFixed(0)}).`;

  const cross = run.crossovers[domain];
  const lastSnap = run.snapshots[run.snapshots.length - 1];
  const endUs = lastSnap.actors.US.domains[domain].capacity;
  const endCn = lastSnap.actors.CN.domains[domain].capacity;
  const endLeaderName =
    Math.abs(endUs - endCn) < 0.25
      ? "neither country"
      : endUs > endCn
        ? "the United States"
        : "China";
  const crossoverSentence =
    cross !== null
      ? `Series cross in ${formatQuarter(cross)} (${endLeaderName} leads on ${unitNoun} by 2040).`
      : endLeaderName === "neither country"
        ? `No crossover through 2040 (series remain near parity).`
        : `No crossover through 2040 (${endLeaderName} remains ahead on ${unitNoun}).`;

  const catchUp = computeCatchUpAtYear(run.snapshots, domain, snap.year);
  const catchUpSentence =
    catchUp.leader === "TIE"
      ? `Both indices match in ${formatQuarter(snap.year)}.`
      : catchUp.quarters === null
        ? `${trailingName.charAt(0).toUpperCase() + trailingName.slice(1)} does not reach ${leaderName}'s ${formatQuarter(snap.year)} ${unitNoun} before 2040.`
        : `${trailingName.charAt(0).toUpperCase() + trailingName.slice(1)} reaches ${leaderName}'s ${formatQuarter(snap.year)} ${unitNoun} roughly ${(catchUp.quarters / 4).toFixed(1)} years later.`;

  return {
    isNormalizedGrowth,
    leader,
    usPctChange,
    cnPctChange,
    headline,
    crossoverSentence,
    catchUpSentence
  };
}

export function formatYearMonth(year: number | null): string {
  if (year === null) return "After 2040";
  const y = Math.floor(year);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = clamp(Math.round((year - y) * 12), 0, 11);
  return `${months[m]} ${y}`;
}

export function formatSigned(val: number, decimals = 0): string {
  const abs = Math.abs(val);
  const str = decimals === 0 ? Math.round(abs).toString() : abs.toFixed(decimals);
  if (abs < Math.pow(10, -decimals) * 0.5) return decimals === 0 ? "0" : (0).toFixed(decimals);
  return val < 0 ? `−${str}` : `+${str}`;
}

/** Full URL query-param serializer preserving active run AND custom pinned comparisons without loss. */
export function encodeShareQuery(state: ShareState): string {
  const q = new URLSearchParams();
  q.set("v", "2.3");
  q.set("preset", state.presetId);
  q.set("view", state.view);
  q.set("domain", state.domain);
  if (state.allSectors) q.set("all", "1");
  q.set("actor", state.actorFocus);
  q.set("y", String(state.inspectYear));
  if (!state.showMc) q.set("mc", "0");
  if (state.showCutoff) q.set("cut", "1");
  if (state.tornadoMetric !== "ratio") q.set("tm", state.tornadoMetric);

  const presetObj = PRESETS.find((p) => p.id === state.presetId);
  const ref = (presetObj?.controls ?? BASELINE_CONTROLS) as Controls;
  const c = state.controls;
  for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
    const val = c[key];
    const refVal = ref[key];
    if (typeof val === "number" && typeof refVal === "number") {
      if (Math.abs(val - refVal) > 1e-9) q.set(key, String(Number(val.toPrecision(7))));
    } else if (val !== refVal) {
      q.set(key, String(val));
    }
  }

  // Preserve both preset pins AND custom modified pinned runs cleanly!
  if (state.pinnedControls) {
    const matchedPreset = PRESETS.find((p) =>
      (Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>).every((k) => {
        const pv = state.pinnedControls![k];
        const rv = (p.controls as Controls)[k];
        return typeof pv === "number" && typeof rv === "number"
          ? Math.abs(pv - rv) <= 1e-9
          : pv === rv;
      })
    );
    if (matchedPreset) {
      q.set("pin", matchedPreset.id);
    } else {
      q.set("pin", "custom");
      for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
        const val = state.pinnedControls[key];
        const refVal = BASELINE_CONTROLS[key];
        if (typeof val === "number" && typeof refVal === "number") {
          if (Math.abs(val - refVal) > 1e-9) q.set(`p.${key}`, String(Number(val.toPrecision(7))));
        } else if (val !== refVal) {
          q.set(`p.${key}`, String(val));
        }
      }
    }
  } else if (state.pinnedPresetId) {
    q.set("pin", state.pinnedPresetId);
  }
  return q.toString();
}

export function decodeShareQuery(search: string): ShareState {
  const q = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const presetRaw = q.get("preset") ?? "baseline-dec-2026";
  const presetObj = PRESETS.find((p) => p.id === presetRaw) ?? PRESETS[0];
  const base: Record<string, unknown> = { ...(presetObj.controls as Controls) };

  const legacyRival = q.get("rivalModel");
  if (legacyRival) {
    base.rivalModel = legacyRival;
    if (!q.has("deliveryMode")) delete base.deliveryMode;
    if (!q.has("substitutabilityRegime")) delete base.substitutabilityRegime;
  }

  const parseControlOverrides = (target: Record<string, unknown>, prefix: string) => {
    for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
      const raw = q.get(`${prefix}${key}`);
      if (raw === null) continue;
      const def = BASELINE_CONTROLS[key];
      if (typeof def === "boolean") {
        target[key] = raw === "true" || raw === "1";
      } else if (typeof def === "number") {
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) target[key] = parsed;
      } else {
        target[key] = raw;
      }
    }
  };

  parseControlOverrides(base, "");

  const validViews: ViewTab[] = ["trajectory", "delta", "tornado", "delivery", "sensitivity"];
  const rawView = q.get("view");
  const mappedView = rawView === "shadow" ? "sensitivity" : (rawView as ViewTab | null);
  const view: ViewTab = mappedView && validViews.includes(mappedView) ? mappedView : "trajectory";

  const domRaw = q.get("domain") as DomainId | null;
  const domain: DomainId = domRaw && DOMAINS.includes(domRaw) ? domRaw : "industrial_defense";
  const allSectors = q.get("all") === "1";
  const actRaw = q.get("actor") as Actor | null;
  const actorFocus: Actor = actRaw && ACTORS.includes(actRaw) ? actRaw : "US";
  const yNum = Number(q.get("y"));
  const inspectYear =
    Number.isFinite(yNum) && yNum >= rawParams.startYear && yNum <= rawParams.endYear
      ? Math.round(yNum * 4) / 4
      : 2035;

  const tmRaw = q.get("tm") as TornadoMetric | null;
  const tornadoMetric: TornadoMetric =
    tmRaw === "ratio" || tmRaw === "us_delta" || tmRaw === "cn_delta" ? tmRaw : "ratio";

  const pinRaw = q.get("pin");
  let pinnedPresetId: string | null = null;
  let pinnedControls: Controls | null = null;
  if (pinRaw === "custom") {
    const pinBase: Record<string, unknown> = { ...BASELINE_CONTROLS };
    parseControlOverrides(pinBase, "p.");
    pinnedControls = sanitizeControls(pinBase as Partial<Controls>);
  } else if (pinRaw && PRESETS.some((p) => p.id === pinRaw)) {
    pinnedPresetId = pinRaw;
  }

  return {
    presetId: presetObj.id,
    view,
    domain,
    allSectors,
    actorFocus,
    inspectYear,
    showMc: q.get("mc") !== "0",
    showCutoff: q.get("cut") === "1",
    tornadoMetric,
    pinnedPresetId,
    pinnedControls,
    controls: sanitizeControls(base as Partial<Controls>)
  };
}

export function exportRunCsv(run: RunResult): string {
  const header = [
    "year",
    "actor",
    "dom_chip_b300e",
    "power_cap_b300e",
    "remote_cloud_b300e",
    "usable_b300e",
    "rd_b300e",
    "safety_b300e",
    "own_capability",
    "accessible_capability",
    "ai_velocity_gain_pct",
    "domain",
    "domain_compute_b300e",
    "capacity_index",
    "delta_y_vs_frozen",
    "cutoff_haircut",
    "delivery_years",
    "longest_stage"
  ];
  const lines = [header.join(",")];
  for (const snap of run.snapshots) {
    for (const actor of ACTORS) {
      const a = snap.actors[actor];
      for (const dId of DOMAINS) {
        const d = a.domains[dId];
        lines.push(
          [
            snap.year.toFixed(2),
            actor,
            a.domChipB300e.toFixed(4),
            a.powerCapB300e.toFixed(4),
            a.remoteCloudB300e.toFixed(4),
            a.usableB300e.toFixed(4),
            a.rdB300e.toFixed(4),
            a.safetyB300e.toFixed(4),
            a.ownCapability.toFixed(4),
            a.accessibleCapability.toFixed(4),
            a.aiVelocityGainPct.toFixed(4),
            dId,
            d.domainComputeB300e.toFixed(4),
            d.capacity.toFixed(4),
            d.deltaY.toFixed(4),
            d.cutoffHaircut.toFixed(4),
            d.totalYears.toFixed(4),
            `"${d.longestStage.replaceAll('"', '""')}"`
          ].join(",")
        );
      }
    }
  }
  return lines.join("\n");
}
