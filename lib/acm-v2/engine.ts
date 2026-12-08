import rawParams from "./parameters.json" with { type: "json" };

export const PARAMS = rawParams;
export const VERSION = rawParams.version;

export const ACTORS = ["US", "CN"] as const;
export type Actor = (typeof ACTORS)[number];

export const DOMAINS = [
  "software_cyber",
  "industrial_defense",
  "energy_grid",
  "science_materials",
  "biomed_health"
] as const;
export type DomainId = (typeof DOMAINS)[number];

export const COMPUTE_LAYERS = [
  "allied_mfg",
  "installed",
  "company_used",
  "state_command"
] as const;
export type ComputeLayerId = (typeof COMPUTE_LAYERS)[number];

export const RIVAL_MODELS = [
  "bottleneck_ces",
  "broad_automation",
  "cohort_queue"
] as const;
export type RivalModelId = (typeof RIVAL_MODELS)[number];

export const ALLOC_KEYS = [
  "capabilities_rd",
  "science_rd",
  "industrial_inference",
  "strategic_cyber",
  "safety_idle"
] as const;
export type AllocKey = (typeof ALLOC_KEYS)[number];

export type Allocation = Record<AllocKey, number>;

export type Controls = {
  computeLayer: ComputeLayerId;
  rivalModel: RivalModelId;
  diffusionLagMonths: number;
  spilloverShare: number;
  rdComputeShareAlpha: number;
  aiRdFeedback: number;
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
  bypassEnabled: boolean;
  dualUseShockMode: boolean;
  reinvestmentRate: number;
};

export type ActorConfig = {
  name: string;
  short: string;
  startB300e: number;
  chipGrowthRate: number;
  powerGrowthRate: number;
  powerStartRatio: number;
  utilizationStart: number;
  utilizationCeiling: number;
  utilizationGainRate: number;
  stackEfficiency: number;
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
  allocation: Allocation;
  rdCap: number | null;
  aiCapexGdpShare: number;
  importShareOfCapex: number;
};

export type StageTiming = {
  key: string;
  label: string;
  baselineYears: number;
  years: number;
  floor: number;
  savedYears: number;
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
  cutoffFloor: number;
  domainComputeB300e: number;
  deltaY: number;
};

export type ActorSnapshot = {
  chipStockB300e: number;
  powerCapB300e: number;
  energizedB300e: number;
  usableB300e: number;
  utilization: number;
  allocation: Allocation;
  ownCapability: number;
  accessibleCapability: number;
  bypassState: "off" | "research" | "qualifying" | "qualified";
  bypassDiscoveryYear: number | null;
  bypassQualYear: number | null;
  grossCapexPp: number;
  importOffsetPp: number;
  netCapexPp: number;
  annualTfpPp: number;
  domains: Record<DomainId, DomainSnapshot>;
};

export type Snapshot = {
  step: number;
  year: number;
  actors: Record<Actor, ActorSnapshot>;
  coerciveRatioUsCn: number;
  powellShiftRatePerYr: number;
};

export type RunResult = {
  version: string;
  presetId: string | null;
  controls: Controls;
  snapshots: Snapshot[];
  crossovers: Record<DomainId, number | null>;
  milestones: Record<Actor, { cap4x: number | null; cap12x: number | null }>;
  leadQuarters2035: Record<DomainId, number>;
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

export type ShadowPriceItem = {
  lever: string;
  shortLabel: string;
  pctGainFrom10Pct: number;
  deltaUnits: number;
  isBinding: boolean;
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
};

export type ViewTab =
  | "trajectory"
  | "delta"
  | "tornado"
  | "delivery"
  | "shadow";

export type ShareState = {
  presetId: string;
  view: ViewTab;
  domain: DomainId;
  actorFocus: Actor;
  inspectYear: number;
  showMc: boolean;
  showCutoff: boolean;
  controls: Controls;
};

export const PRESETS = rawParams.presets;
export const BASELINE_CONTROLS: Controls = {
  ...(rawParams.presets[0].controls as Controls)
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Normalize 4 non-safety buckets + derived safety_idle strictly to sum to 1.0. */
export function normalizeAllocation(
  rd: number,
  science: number,
  industrial: number,
  cyber: number,
  rdCap: number | null = null
): Allocation {
  let cRd = Math.max(0.02, rd);
  let cSci = Math.max(0.02, science);
  let cInd = Math.max(0.02, industrial);
  let cCyb = Math.max(0.02, cyber);

  const minSafety = 0.04;
  const activeSum = cRd + cSci + cInd + cCyb;
  if (activeSum > 1 - minSafety) {
    const scale = (1 - minSafety) / activeSum;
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
    cSci += displaced * 0.3;
    cSafe += displaced * 0.25;
  }

  const total = cRd + cSci + cInd + cCyb + cSafe;
  return {
    capabilities_rd: cRd / total,
    science_rd: cSci / total,
    industrial_inference: cInd / total,
    strategic_cyber: cCyb / total,
    safety_idle: cSafe / total
  };
}

/** Smooth CES aggregator without singularity near sigma = 1. */
export function cesVelocity(
  cognitive: number,
  physical: number,
  alpha: number,
  sigma: number
): number {
  const c = Math.max(1e-6, cognitive);
  const p = Math.max(1e-6, physical);
  if (Math.abs(sigma - 1) < 0.02) {
    return Math.pow(c, alpha) * Math.pow(p, 1 - alpha);
  }
  const rho = (sigma - 1) / sigma;
  const inner = alpha * Math.pow(c, rho) + (1 - alpha) * Math.pow(p, rho);
  return Math.pow(Math.max(1e-12, inner), 1 / rho);
}

/** Strict validation and bounds clamping for incoming URL / UI controls. */
export function sanitizeControls(raw: Partial<Controls> | undefined): Controls {
  const b = BASELINE_CONTROLS;
  const p = raw ?? {};
  const layer = COMPUTE_LAYERS.includes(p.computeLayer as ComputeLayerId)
    ? (p.computeLayer as ComputeLayerId)
    : b.computeLayer;
  const rival = RIVAL_MODELS.includes(p.rivalModel as RivalModelId)
    ? (p.rivalModel as RivalModelId)
    : b.rivalModel;

  const num = (v: unknown, def: number, lo: number, hi: number) =>
    typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : def;
  const bool = (v: unknown, def: boolean) =>
    typeof v === "boolean" ? v : def;

  return {
    computeLayer: layer,
    rivalModel: rival,
    diffusionLagMonths: Math.round(num(p.diffusionLagMonths, b.diffusionLagMonths, 0, 36)),
    spilloverShare: num(p.spilloverShare, b.spilloverShare, 0.2, 0.99),
    rdComputeShareAlpha: num(p.rdComputeShareAlpha, b.rdComputeShareAlpha, 0.25, 0.75),
    aiRdFeedback: num(p.aiRdFeedback, b.aiRdFeedback, 0, 1.5),
    sigmaScale: num(p.sigmaScale, b.sigmaScale, 0.55, 1.65),
    floorRelaxation: num(p.floorRelaxation, b.floorRelaxation, 0, 0.85),
    usGridReform: num(p.usGridReform, b.usGridReform, 0, 1),
    cnDomesticChipRate: num(p.cnDomesticChipRate, b.cnDomesticChipRate, 0.08, 0.55),
    usBacklashFriction: num(p.usBacklashFriction, b.usBacklashFriction, 0, 0.85),
    cnUtilizationCatchup: num(p.cnUtilizationCatchup, b.cnUtilizationCatchup, 0, 1),
    usRdShare: num(p.usRdShare, b.usRdShare, 0.05, 0.75),
    usScienceShare: num(p.usScienceShare, b.usScienceShare, 0.03, 0.45),
    usIndustrialShare: num(p.usIndustrialShare, b.usIndustrialShare, 0.05, 0.7),
    usCyberShare: num(p.usCyberShare, b.usCyberShare, 0.02, 0.4),
    cnRdShare: num(p.cnRdShare, b.cnRdShare, 0.05, 0.75),
    cnScienceShare: num(p.cnScienceShare, b.cnScienceShare, 0.03, 0.45),
    cnIndustrialShare: num(p.cnIndustrialShare, b.cnIndustrialShare, 0.05, 0.7),
    cnCyberShare: num(p.cnCyberShare, b.cnCyberShare, 0.02, 0.4),
    vcadCapActive: bool(p.vcadCapActive, b.vcadCapActive),
    bisRemoteRuleActive: bool(p.bisRemoteRuleActive, b.bisRemoteRuleActive),
    bypassEnabled: bool(p.bypassEnabled, b.bypassEnabled),
    dualUseShockMode: bool(p.dualUseShockMode, b.dualUseShockMode),
    reinvestmentRate: num(p.reinvestmentRate, b.reinvestmentRate, 0, 0.35)
  };
}

/** Map UI controls into fully symmetric actor records (the kernel never branches on country id). */
export function buildActorConfigs(controls: Controls): Record<Actor, ActorConfig> {
  const layer = rawParams.computeLayers[controls.computeLayer];
  const usRaw = rawParams.actors.US;
  const cnRaw = rawParams.actors.CN;

  const cnRemoteDrop =
    controls.bisRemoteRuleActive && controls.computeLayer === "company_used"
      ? (2.1 - 1.5) / 2.1
      : 0;

  return {
    US: {
      name: usRaw.name,
      short: usRaw.short,
      startB300e: layer.usValue,
      chipGrowthRate: usRaw.chipGrowthRate,
      powerGrowthRate: usRaw.powerGrowthRate + controls.usGridReform * 0.14,
      powerStartRatio: usRaw.powerStartRatio + controls.usGridReform * 0.2,
      utilizationStart: usRaw.utilizationStart,
      utilizationCeiling: usRaw.utilizationCeiling,
      utilizationGainRate: usRaw.utilizationGainRate,
      stackEfficiency: usRaw.stackEfficiency,
      humanRdLabor: usRaw.humanRdLabor,
      industrialGrowthRate: usRaw.industrialGrowthRate,
      supplyDepth: { ...usRaw.supplyDepth },
      permitSpeed: usRaw.permitSpeed + controls.usGridReform * 0.55,
      backlashDrag: controls.usBacklashFriction,
      remoteCutoffDrop: 0,
      foreignChipDependence: usRaw.foreignChipDependence,
      foreignCloudDependence: usRaw.foreignCloudDependence,
      foreignMaterialDependence: usRaw.foreignMaterialDependence,
      openingStock: { ...usRaw.openingStock },
      openingIntegration: { ...usRaw.openingIntegration },
      annualInvestment: { ...usRaw.annualInvestment },
      allocation: normalizeAllocation(
        controls.usRdShare,
        controls.usScienceShare,
        controls.usIndustrialShare,
        controls.usCyberShare,
        controls.vcadCapActive ? 0.2 : null
      ),
      rdCap: controls.vcadCapActive ? 0.2 : null,
      aiCapexGdpShare: usRaw.aiCapexGdpShare,
      importShareOfCapex: usRaw.importShareOfCapex
    },
    CN: {
      name: cnRaw.name,
      short: cnRaw.short,
      startB300e: layer.cnValue,
      chipGrowthRate: controls.cnDomesticChipRate,
      powerGrowthRate: cnRaw.powerGrowthRate,
      powerStartRatio: cnRaw.powerStartRatio,
      utilizationStart: cnRaw.utilizationStart,
      utilizationCeiling: cnRaw.utilizationCeiling,
      utilizationGainRate: cnRaw.utilizationGainRate + controls.cnUtilizationCatchup * 0.18,
      stackEfficiency: cnRaw.stackEfficiency + controls.cnUtilizationCatchup * 0.14,
      humanRdLabor: cnRaw.humanRdLabor,
      industrialGrowthRate: cnRaw.industrialGrowthRate,
      supplyDepth: { ...cnRaw.supplyDepth },
      permitSpeed: cnRaw.permitSpeed,
      backlashDrag: cnRaw.backlashDrag,
      remoteCutoffDrop: cnRemoteDrop,
      foreignChipDependence: cnRaw.foreignChipDependence,
      foreignCloudDependence: cnRaw.foreignCloudDependence,
      foreignMaterialDependence: cnRaw.foreignMaterialDependence,
      openingStock: { ...cnRaw.openingStock },
      openingIntegration: { ...cnRaw.openingIntegration },
      annualInvestment: { ...cnRaw.annualInvestment },
      allocation: normalizeAllocation(
        controls.cnRdShare,
        controls.cnScienceShare,
        controls.cnIndustrialShare,
        controls.cnCyberShare,
        null
      ),
      rdCap: null,
      aiCapexGdpShare: cnRaw.aiCapexGdpShare,
      importShareOfCapex: cnRaw.importShareOfCapex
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
  const rivalScale = controls.rivalModel === "broad_automation" ? 0.55 : 0.35;
  const relax =
    1 -
    controls.floorRelaxation *
      (1 - Math.exp(-0.14 * Math.max(0, accessibleCap - 1))) *
      rivalScale;
  const effectivePermit = Math.max(0.35, permitSpeed * (1 - 0.35 * backlashDrag));

  return d.stages.map((s) => {
    const bypassMult =
      qualifiedBypass && s.bypassEligible ? rawParams.globals.bypassFloorFactor : 1.0;
    const floor = s.floor * relax * bypassMult;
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
      savedYears: s.years - years
    };
  });
}

type CoreSimResult = {
  snapshots: Snapshot[];
  milestones: Record<Actor, { cap4x: number | null; cap12x: number | null }>;
};

function runCore(
  controls: Controls,
  actorConfigs: Record<Actor, ActorConfig>,
  frozenFrontier: boolean
): CoreSimResult {
  const dt = rawParams.dt;
  const totalSteps = Math.round((rawParams.endYear - rawParams.startYear) / dt);
  const g = rawParams.globals;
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

  for (const actor of ACTORS) {
    const a = actorConfigs[actor];
    for (const dId of DOMAINS) {
      const d = rawParams.domains[dId];
      const baseDur = d.stages.reduce((acc, s) => acc + s.years, 0);
      const steadyFlow = a.openingStock[dId] * d.depreciation;
      pipeline[actor][dId] = steadyFlow * baseDur;
      const ring = new Array<number>(totalSteps + 80).fill(0);
      const waitQ = Math.max(1, Math.round(baseDur / dt));
      for (let q = 0; q < waitQ; q++) {
        ring[q] = steadyFlow * dt;
      }
      cohorts[actor][dId] = ring;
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
  const milestones: Record<Actor, { cap4x: number | null; cap12x: number | null }> = {
    US: { cap4x: null, cap12x: null },
    CN: { cap4x: null, cap12x: null }
  };

  const snapshots: Snapshot[] = [];
  let prevCoerciveRatio = 1.0;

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
    }

    const actorSnaps = {} as Record<Actor, ActorSnapshot>;
    const rdEffortFlow: Record<Actor, number> = { US: 0, CN: 0 };

    for (const actor of ACTORS) {
      const other: Actor = actor === "US" ? "CN" : "US";
      const a = actorConfigs[actor];
      const alloc = a.allocation;

      const softGain = Math.max(0, stock[actor].software_cyber / a.openingStock.software_cyber - 1);
      const indGain = Math.max(0, stock[actor].industrial_defense / a.openingStock.industrial_defense - 1);
      const gridGain = Math.max(0, stock[actor].energy_grid / a.openingStock.energy_grid - 1);

      // Post-17 Feb 2027 remote access rule applies starting 2027 Q2 (step 9)
      const remoteMult = year >= 2027.25 ? 1 - a.remoteCutoffDrop : 1.0;
      const reinvestMult = 1 + reinvestCum[actor];

      const chipStockB300e = a.startB300e * Math.exp(a.chipGrowthRate * x) * remoteMult * reinvestMult;
      const effPowerGrowth = Math.max(0.04, a.powerGrowthRate * (1 - 0.35 * a.backlashDrag));
      const powerCapB300e =
        a.startB300e * a.powerStartRatio * (Math.exp(effPowerGrowth * x) + 0.45 * gridGain);

      // Physically realistic power-chip envelope: newer silicon improves FLOPS/watt even on tight grids,
      // guaranteeing strict monotonicity without claiming free electricity.
      const energizedB300e =
        chipStockB300e <= powerCapB300e
          ? chipStockB300e
          : powerCapB300e * Math.pow(chipStockB300e / Math.max(1e-9, powerCapB300e), 0.16);

      const utilization =
        a.utilizationCeiling -
        (a.utilizationCeiling - a.utilizationStart) * Math.exp(-a.utilizationGainRate * x);
      const usableB300e =
        energizedB300e * utilization * a.stackEfficiency * (1 + 0.12 * Math.log1p(softGain));

      // Endogenous frontier R&D flow (Larsen & Dean Nov 2026 Cobb-Douglas C^alpha * L^(1-alpha))
      const rdB300e = usableB300e * alloc.capabilities_rd;
      const rdNorm = Math.max(0.01, rdB300e / 4.2);
      const rivalFbMult = controls.rivalModel === "broad_automation" ? 1.32 : 1.0;
      const rdLabor =
        a.humanRdLabor *
        (1 + controls.aiRdFeedback * rivalFbMult * Math.max(0, Math.pow(currentOwnCap[actor], 0.48) - 1));
      const alphaRd = controls.rdComputeShareAlpha;
      rdEffortFlow[actor] = Math.pow(rdNorm, alphaRd) * Math.pow(rdLabor, 1 - alphaRd);

      // Cross-border spillover via open weights / distillation / delayed replication
      const lagIdx = Math.max(0, step - lagSteps);
      const rivalLagged = ownCapHistory[other][lagIdx];
      const spilloverCap = 1 + Math.max(0, rivalLagged - 1) * controls.spilloverShare;
      const accessibleRaw = frozenFrontier
        ? 1.0
        : Math.max(currentOwnCap[actor], spilloverCap);

      // Dual-use access shock (Fable 5 style compliance disruption, damped by safety/assurance share)
      const safetyBuffer = clamp(alloc.safety_idle * 3.0, 0, 0.72);
      const shockPenalty = controls.dualUseShockMode
        ? Math.max(0.02, 0.15 * (1 - safetyBuffer))
        : Math.max(0, 0.04 * (0.1 - alloc.safety_idle) * 4);
      const accessibleCapability = frozenFrontier
        ? 1.0
        : Math.max(1.0, accessibleRaw * (1 - shockPenalty));

      const disc = discoveryYear[actor];
      const qual = disc === null ? null : disc + g.bypassQualLagYears;
      const qualifiedBypass = controls.bypassEnabled && qual !== null && year >= qual;
      const bypassState: ActorSnapshot["bypassState"] = !controls.bypassEnabled
        ? "off"
        : disc === null
          ? "research"
          : !qualifiedBypass
            ? "qualifying"
            : "qualified";

      const domains = {} as Record<DomainId, DomainSnapshot>;
      let weightedVelocityGain = 0;

      for (const dId of DOMAINS) {
        const d = rawParams.domains[dId];
        const primaryKey = d.allocationKey as AllocKey;
        const secondaryKey = d.secondaryAllocationKey as AllocKey;
        const domainComputeB300e =
          usableB300e * (0.72 * alloc[primaryKey] + 0.28 * alloc[secondaryKey]);
        // Parallel inference scaling: more GPUs run more parallel agents/experiments even at constant weights
        const infFactor = frozenFrontier
          ? 1.0
          : Math.pow(Math.max(0.04, domainComputeB300e / 3.5), g.inferenceScaleExponent);

        const openI = a.openingIntegration[dId];
        const integ =
          d.integrationCeiling /
          (1 + (d.integrationCeiling / openI - 1) * Math.exp(-d.integrationGrowth * x));
        const cognitive =
          Math.pow(accessibleCapability, d.beta) * infFactor * (integ / d.integrationRef);

        const matMod =
          (dId === "industrial_defense" || dId === "science_materials") && qualifiedBypass
            ? 1.2
            : 1.0;
        const physical =
          Math.exp(a.industrialGrowthRate * x) *
          a.supplyDepth[dId] *
          matMod *
          (1 + 0.14 * Math.log1p(indGain)) *
          (1 + 0.1 * Math.log1p(gridGain));

        const sigmaRaw =
          controls.rivalModel === "broad_automation"
            ? d.sigma * controls.sigmaScale * 1.28
            : d.sigma * controls.sigmaScale;
        const sigmaUsed =
          controls.rivalModel === "broad_automation"
            ? clamp(sigmaRaw, 0.22, 1.38)
            : clamp(sigmaRaw, 0.18, 0.94);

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

        const invBoost =
          controls.rivalModel === "broad_automation" ? 1 + 0.45 * reinvestCum[actor] : 1.0;
        const starts = a.annualInvestment[dId] * invBoost * Math.pow(velocity, 0.72);
        const completions =
          controls.rivalModel === "cohort_queue"
            ? cohorts[actor][dId][step] / dt
            : pipeline[actor][dId] / Math.max(dt, totalYears);

        // Cutoff-resilient domestic floor if external chips / cloud / materials are severed
        const chipPen = a.foreignChipDependence * (dId === "software_cyber" ? 0.34 : 0.16);
        const cloudPen =
          (year >= 2027.25 && a.remoteCutoffDrop > 0 ? 0.05 : a.foreignCloudDependence) * 0.42;
        const matPen =
          dId === "industrial_defense" || dId === "science_materials"
            ? a.foreignMaterialDependence * (qualifiedBypass ? 0.1 : 0.34)
            : 0.04;
        const retainedFrac = clamp(1 - chipPen - cloudPen - matPen, 0.28, 0.96);
        const cutoffFloor = stock[actor][dId] * retainedFrac;

        weightedVelocityGain += d.gdpWeight * Math.max(0, Math.log(Math.max(1, speedup)));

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
          cutoffFloor,
          domainComputeB300e,
          deltaY: 0
        };
      }

      // Expenditure-side AI capex buildout (separate from production-side TFP!)
      const capexScale = Math.pow(usableB300e / Math.max(0.2, a.startB300e), 0.25);
      const grossCapexPp = a.aiCapexGdpShare * 100 * 0.84 * capexScale;
      const importOffsetPp = grossCapexPp * a.importShareOfCapex;
      const netCapexPp = grossCapexPp - importOffsetPp;
      const annualTfpPp = frozenFrontier ? 0 : (weightedVelocityGain / Math.max(1, x + 2.5)) * 3.4;

      actorSnaps[actor] = {
        chipStockB300e,
        powerCapB300e,
        energizedB300e,
        usableB300e,
        utilization,
        allocation: alloc,
        ownCapability: currentOwnCap[actor],
        accessibleCapability,
        bypassState,
        bypassDiscoveryYear: disc,
        bypassQualYear: qual,
        grossCapexPp,
        importOffsetPp,
        netCapexPp,
        annualTfpPp,
        domains
      };
    }

    // Domain-weighted coercive ratio (for Powell commitment-problem velocity, NOT a composite rank)
    let pUs = 0;
    let pCn = 0;
    for (const dId of DOMAINS) {
      const w = rawParams.domains[dId].coerciveWeight;
      pUs += w * actorSnaps.US.domains[dId].capacity;
      pCn += w * actorSnaps.CN.domains[dId].capacity;
    }
    const coerciveRatioUsCn = pUs / Math.max(1e-6, pCn);
    const powellShiftRatePerYr =
      step === 0
        ? 0
        : (Math.log(coerciveRatioUsCn) - Math.log(Math.max(1e-6, prevCoerciveRatio))) / dt;
    prevCoerciveRatio = coerciveRatioUsCn;

    snapshots.push({
      step,
      year,
      actors: actorSnaps,
      coerciveRatioUsCn,
      powellShiftRatePerYr
    });

    if (step === totalSteps) break;

    // Advance state variables cleanly after recording current snapshot
    for (const actor of ACTORS) {
      const a = actorConfigs[actor];
      const snap = actorSnaps[actor];

      if (!frozenFrontier) {
        const flow = Math.max(0.01, rdEffortFlow[actor]);
        const dLog = g.baseAlgoGrowthPerYear * Math.pow(flow, 1 - g.ideasReturnsPhi) * dt;
        logAlgo[actor] = Math.min(Math.log(250), logAlgo[actor] + dLog);
      }

      if (controls.rivalModel === "broad_automation" && !frozenFrontier) {
        reinvestCum[actor] = Math.min(
          2.2,
          reinvestCum[actor] + controls.reinvestmentRate * Math.max(0, snap.annualTfpPp / 100) * 6.0 * dt
        );
      } else if (!frozenFrontier) {
        reinvestCum[actor] = Math.min(
          0.9,
          reinvestCum[actor] + controls.reinvestmentRate * Math.max(0, snap.annualTfpPp / 100) * 2.2 * dt
        );
      }

      for (const dId of DOMAINS) {
        const d = rawParams.domains[dId];
        const ds = snap.domains[dId];
        const addAmt = ds.starts * dt;
        const depAmt = d.depreciation * stock[actor][dId] * dt;

        if (controls.rivalModel === "cohort_queue") {
          const waitQ = Math.max(1, Math.round(ds.totalYears / dt));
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

      // Accumulate science R&D compute-capability years toward rare-earth-free / materials bypass
      const sciStep =
        snap.domains.science_materials.cognitive *
        Math.max(0.25, a.allocation.science_rd / 0.12) *
        dt;
      scienceCum[actor] += sciStep;
      if (
        controls.bypassEnabled &&
        discoveryYear[actor] === null &&
        scienceCum[actor] >= g.bypassThresholdYears
      ) {
        discoveryYear[actor] = year + dt;
      }
    }
  }

  return { snapshots, milestones };
}

/** Run full simulation alongside matched frozen-frontier counterfactual for exact ΔY. */
export function simulateV2(
  rawControls: Partial<Controls> = BASELINE_CONTROLS,
  customActors?: Record<Actor, ActorConfig>,
  presetId: string | null = null
): RunResult {
  const controls = sanitizeControls(rawControls);
  const actors = customActors ?? buildActorConfigs(controls);
  const active = runCore(controls, actors, false);
  const frozen = runCore(controls, actors, true);

  for (let i = 0; i < active.snapshots.length; i++) {
    for (const actor of ACTORS) {
      for (const dId of DOMAINS) {
        active.snapshots[i].actors[actor].domains[dId].deltaY =
          active.snapshots[i].actors[actor].domains[dId].capacity -
          frozen.snapshots[i].actors[actor].domains[dId].capacity;
      }
    }
  }

  const crossovers = {} as Record<DomainId, number | null>;
  const leadQuarters2035 = {} as Record<DomainId, number>;
  const idx2035 = active.snapshots.findIndex((s) => s.year === 2035);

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

    // Positive = US ahead by N quarters in 2035; negative = CN ahead by N quarters
    const s35 = active.snapshots[idx2035];
    const usVal = s35.actors.US.domains[dId].capacity;
    const cnVal = s35.actors.CN.domains[dId].capacity;
    if (Math.abs(usVal - cnVal) < 0.05) {
      leadQuarters2035[dId] = 0;
    } else if (usVal > cnVal) {
      let q = 0;
      for (let k = idx2035; k < active.snapshots.length; k++) {
        if (active.snapshots[k].actors.CN.domains[dId].capacity >= usVal) break;
        q++;
      }
      leadQuarters2035[dId] = q;
    } else {
      let q = 0;
      for (let k = idx2035; k < active.snapshots.length; k++) {
        if (active.snapshots[k].actors.US.domains[dId].capacity >= cnVal) break;
        q++;
      }
      leadQuarters2035[dId] = -q;
    }
  }

  return {
    version: VERSION,
    presetId,
    controls,
    snapshots: active.snapshots,
    crossovers,
    milestones: active.milestones,
    leadQuarters2035
  };
}

/** 1-at-a-time p10 -> p90 Tornado sensitivity sweep for a chosen domain & year. */
export function tornadoSensitivity(
  baseControls: Controls,
  domain: DomainId,
  year = 2035,
  metric: "ratio" | "us_delta" | "cn_delta" = "ratio"
): TornadoBar[] {
  const pick = (r: RunResult) => {
    const snap = r.snapshots.find((s) => s.year === year) ?? r.snapshots[r.snapshots.length - 1];
    if (metric === "us_delta") return snap.actors.US.domains[domain].deltaY;
    if (metric === "cn_delta") return snap.actors.CN.domains[domain].deltaY;
    return snap.actors.US.domains[domain].capacity / Math.max(1e-6, snap.actors.CN.domains[domain].capacity);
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

/** Finite-difference +10% marginal shadow-price detector (what is ACTUALLY binding!). */
export function shadowPrices(
  baseControls: Controls,
  actor: Actor,
  domain: DomainId,
  year = 2035
): ShadowPriceItem[] {
  const baseActors = buildActorConfigs(baseControls);
  const getCap = (acts: Record<Actor, ActorConfig>) => {
    const r = runCore(baseControls, acts, false);
    const snap = r.snapshots.find((s) => s.year === year) ?? r.snapshots[r.snapshots.length - 1];
    return snap.actors[actor].domains[domain].capacity;
  };
  const baseCap = getCap(baseActors);

  const nudge = (label: string, shortLabel: string, mutate: (a: ActorConfig) => void): ShadowPriceItem => {
    const cloned = structuredClone(baseActors);
    mutate(cloned[actor]);
    const nextCap = getCap(cloned);
    return {
      lever: label,
      shortLabel,
      deltaUnits: nextCap - baseCap,
      pctGainFrom10Pct: ((nextCap - baseCap) / Math.max(1e-6, baseCap)) * 100,
      isBinding: false
    };
  };

  const items: ShadowPriceItem[] = [
    nudge("Physical chip supply (+10% start)", "Chips", (a) => {
      a.startB300e *= 1.1;
    }),
    nudge("Firm power & grid headroom (+10%)", "Firm power", (a) => {
      a.powerStartRatio *= 1.1;
      a.powerGrowthRate *= 1.05;
    }),
    nudge("Domain physical supply depth (+10%)", "Supply chain", (a) => {
      a.supplyDepth[domain] *= 1.1;
    }),
    nudge("Permitting & site approval speed (+10%)", "Permitting", (a) => {
      a.permitSpeed *= 1.1;
    }),
    nudge("Annual domain investment (+10%)", "Capex / inv.", (a) => {
      a.annualInvestment[domain] *= 1.1;
    }),
    nudge("Org integration starting depth (+10%)", "Org integration", (a) => {
      a.openingIntegration[domain] = Math.min(0.85, a.openingIntegration[domain] * 1.1);
    })
  ];

  items.sort((a, b) => b.pctGainFrom10Pct - a.pctGainFrom10Pct);
  if (items.length > 0 && items[0].pctGainFrom10Pct > 0) {
    items[0].isBinding = true;
  }
  return items;
}

/** Fast deterministic seeded PRNG (Mulberry32) for reproducible Monte Carlo fan charts. */
function mulberry32(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function quantile(sorted: number[], q: number): number {
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

/** Triangular sample anchored on p10 / base / p90. */
function sampleTriangular(u: number, lo: number, mode: number, hi: number): number {
  const m = clamp(mode, lo, hi);
  if (hi <= lo) return lo;
  const fc = (m - lo) / (hi - lo);
  return u < fc
    ? lo + Math.sqrt(u * (hi - lo) * (m - lo))
    : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - m));
}

export function monteCarloBands(
  baseControls: Controls,
  domain: DomainId,
  nSamples = 96,
  seed = 20261209
): MonteCarloBand[] {
  const rand = mulberry32(seed);
  const years: number[] = [];
  for (let y = rawParams.startYear; y <= rawParams.endYear; y += 1) {
    years.push(y);
  }
  const usBuckets: number[][] = years.map(() => []);
  const cnBuckets: number[][] = years.map(() => []);

  for (let i = 0; i < nSamples; i++) {
    const sampled: Controls = { ...baseControls };
    for (const meta of rawParams.parameterMeta) {
      const k = meta.key as keyof Controls;
      const cur = baseControls[k];
      if (typeof cur === "number") {
        // Blend around active preset value inside a reasonable prior spread
        const halfLo = Math.max(0.01, meta.p50 - meta.p10);
        const halfHi = Math.max(0.01, meta.p90 - meta.p50);
        const lo = Math.max(meta.p10 * 0.8, cur - halfLo * 0.75);
        const hi = Math.min(meta.p90 * 1.15, cur + halfHi * 0.75);
        (sampled as Record<string, unknown>)[k] = sampleTriangular(rand(), lo, cur, hi);
      }
    }
    const clean = sanitizeControls(sampled);
    const res = runCore(clean, buildActorConfigs(clean), false);
    for (let yi = 0; yi < years.length; yi++) {
      const snap = res.snapshots[yi * 4];
      usBuckets[yi].push(snap.actors.US.domains[domain].capacity);
      cnBuckets[yi].push(snap.actors.CN.domains[domain].capacity);
    }
  }

  return years.map((year, yi) => {
    const us = usBuckets[yi].sort((a, b) => a - b);
    const cn = cnBuckets[yi].sort((a, b) => a - b);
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
      cnP90: quantile(cn, 0.9)
    };
  });
}

export function formatQuarter(year: number | null): string {
  if (year === null) return "None by 2040";
  const y = Math.floor(year);
  const q = Math.min(4, Math.max(1, Math.floor((year - y) * 4) + 1));
  return `${y} Q${q}`;
}

export function formatYearMonth(year: number | null): string {
  if (year === null) return "After 2040";
  const y = Math.floor(year);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = clamp(Math.round((year - y) * 12), 0, 11);
  return `${months[m]} ${y}`;
}

/** Full URL query-param serializer preserving exact reading state on share/reload. */
export function encodeShareQuery(state: ShareState): string {
  const q = new URLSearchParams();
  q.set("v", "2");
  q.set("preset", state.presetId);
  q.set("view", state.view);
  q.set("domain", state.domain);
  q.set("actor", state.actorFocus);
  q.set("y", String(state.inspectYear));
  if (!state.showMc) q.set("mc", "0");
  if (state.showCutoff) q.set("cut", "1");

  const presetObj = PRESETS.find((p) => p.id === state.presetId);
  const ref = (presetObj?.controls ?? BASELINE_CONTROLS) as Controls;
  const c = state.controls;
  for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
    const val = c[key];
    const refVal = ref[key];
    if (typeof val === "number" && typeof refVal === "number") {
      if (Math.abs(val - refVal) > 1e-4) q.set(key, String(Number(val.toFixed(4))));
    } else if (val !== refVal) {
      q.set(key, String(val));
    }
  }
  return q.toString();
}

export function decodeShareQuery(search: string): ShareState {
  const q = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const presetRaw = q.get("preset") ?? "baseline-dec-2026";
  const presetObj = PRESETS.find((p) => p.id === presetRaw) ?? PRESETS[0];
  const base: Record<string, unknown> = { ...(presetObj.controls as Controls) };

  for (const key of Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>) {
    const raw = q.get(key);
    if (raw === null) continue;
    const def = BASELINE_CONTROLS[key];
    if (typeof def === "boolean") {
      base[key] = raw === "true" || raw === "1";
    } else if (typeof def === "number") {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) base[key] = parsed;
    } else {
      base[key] = raw;
    }
  }

  const validViews: ViewTab[] = ["trajectory", "delta", "tornado", "delivery", "shadow"];
  const viewRaw = q.get("view") as ViewTab | null;
  const view: ViewTab = viewRaw && validViews.includes(viewRaw) ? viewRaw : "trajectory";
  const domRaw = q.get("domain") as DomainId | null;
  const domain: DomainId = domRaw && DOMAINS.includes(domRaw) ? domRaw : "industrial_defense";
  const actRaw = q.get("actor") as Actor | null;
  const actorFocus: Actor = actRaw && ACTORS.includes(actRaw) ? actRaw : "US";
  const yNum = Number(q.get("y"));
  const inspectYear =
    Number.isFinite(yNum) && yNum >= 2025 && yNum <= 2040 ? Math.round(yNum * 4) / 4 : 2035;

  return {
    presetId: presetObj.id,
    view,
    domain,
    actorFocus,
    inspectYear,
    showMc: q.get("mc") !== "0",
    showCutoff: q.get("cut") === "1",
    controls: sanitizeControls(base as Partial<Controls>)
  };
}

export function exportRunCsv(run: RunResult): string {
  const header = [
    "year",
    "actor",
    "usable_b300e",
    "own_capability",
    "accessible_capability",
    "net_capex_pp",
    "annual_tfp_pp",
    "domain",
    "capacity_index",
    "delta_y_vs_frozen",
    "cutoff_floor",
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
            a.usableB300e.toFixed(4),
            a.ownCapability.toFixed(4),
            a.accessibleCapability.toFixed(4),
            a.netCapexPp.toFixed(4),
            a.annualTfpPp.toFixed(4),
            dId,
            d.capacity.toFixed(4),
            d.deltaY.toFixed(4),
            d.cutoffFloor.toFixed(4),
            d.totalYears.toFixed(4),
            `"${d.longestStage.replaceAll('"', '""')}"`
          ].join(",")
        );
      }
    }
  }
  return lines.join("\n");
}
