import {
  PRESETS,
  type ControlDiffItem,
  type Controls,
  type DomainId,
  type ViewTab
} from "@/lib/acm-v2/engine";

export interface PresetGroup {
  groupLabel: string;
  presetIds: string[];
}

/**
 * Group the 6 presets by analytical role rather than presenting six equal dates/cards
 * (directly distinguishing baseline, structural hypotheses, and policy interventions).
 */
export const PRESET_GROUPS: PresetGroup[] = [
  {
    groupLabel: "Reference",
    presetIds: ["baseline-dec-2026"]
  },
  {
    groupLabel: "Structural hypotheses",
    presetIds: ["equal-starting-priors", "compute-maximalist", "normal-tech"]
  },
  {
    groupLabel: "Policy & shock interventions",
    presetIds: ["vcad-pacing-20", "decoupled-shock"]
  }
];

export const PRESET_DISPLAY: Record<string, { label: string; shortDesc: string }> = {
  "baseline-dec-2026": {
    label: "Working Baseline",
    shortDesc: "Physical bottlenecks active; end-2026 company-used compute (8.1× US:CN)."
  },
  "equal-starting-priors": {
    label: "Isolate Compute Alone",
    shortDesc: "Equalizes US & China industrial depth, power, and permits to test compute by itself."
  },
  "compute-maximalist": {
    label: "Broad Automation (AI bypasses bottlenecks)",
    shortDesc: "Tests what happens if AI directly substitutes for physical constraints across all sectors."
  },
  "normal-tech": {
    label: "Slow Diffusion (Normal Technology)",
    shortDesc: "Historical IT & electrification pace: slower AI R&D feedback, heavy verification drag."
  },
  "vcad-pacing-20": {
    label: "20% Frontier R&D Cap (VCAD Pacing)",
    shortDesc: "Same baseline, capping US frontier R&D at 20% of GPUs from 2027 Q1 and redirecting to deployment."
  },
  "decoupled-shock": {
    label: "Severe Cutoff & Permitting Drag",
    shortDesc: "Full remote-cloud loss for China, recurring compliance pullbacks, slower US grid permitting."
  }
};

export const VIEW_TABS: Array<{ id: ViewTab; label: string; question: string }> = [
  {
    id: "trajectory",
    label: "Growth",
    question: "How fast does sector capacity grow from late 2026 through 2040?"
  },
  {
    id: "delta",
    label: "AI impact",
    question: "How much of that gain comes from post-2026 AI progress versus background investment?"
  },
  {
    id: "delivery",
    label: "Bottlenecks",
    question: "Which delivery stage takes the longest and remains resistant to AI speedups?"
  },
  {
    id: "tornado",
    label: "Sensitivity",
    question: "Which single assumption moves the outcome the most?"
  },
  {
    id: "sensitivity",
    label: "Supply & power",
    question: "Which +10% resource boost (chips, power, supply chain, or permits) lifts output most?"
  }
];

export const SECTOR_SHORT_SUMMARY: Record<DomainId, string> = {
  software_cyber: "Digital execution: coding & patching speed up fast; review still matters.",
  industrial_defense: "Tooling, skilled labor, and physical plant commissioning limit pace.",
  energy_grid: "AI improves dispatch, but transformers, turbines, and permits take years.",
  science_materials: "Screening accelerates quickly; neutron irradiation & testing stay calendar-bound.",
  biomed_health: "Molecule discovery speeds up; multi-year human clinical trials govern approval."
};

const CONTROL_LABELS: Record<keyof Controls, string> = {
  computeLayer: "Starting compute fleet",
  deliveryMode: "Delivery timing",
  substitutabilityRegime: "Bottleneck rule",
  equalStartingPriors: "Equal structural priors",
  asymmetricOpeningLevels: "Stylized relative levels",
  diffusionLagMonths: "Spillover lag",
  spilloverShare: "Spillover quality ceiling",
  rdComputeShareAlpha: "R&D compute share",
  aiRdFeedback: "AI R&D feedback",
  verificationShareV: "Verification drag",
  sigmaScale: "Task substitution",
  floorRelaxation: "Engineering-floor drop",
  usGridReform: "US grid reform",
  cnDomesticChipRate: "China domestic chip growth",
  usBacklashFriction: "US permitting drag",
  cnUtilizationCatchup: "China cluster utilization",
  usRdShare: "US R&D GPUs",
  usScienceShare: "US science GPUs",
  usIndustrialShare: "US industry GPUs",
  usCyberShare: "US cyber GPUs",
  cnRdShare: "China R&D GPUs",
  cnScienceShare: "China science GPUs",
  cnIndustrialShare: "China industry GPUs",
  cnCyberShare: "China cyber GPUs",
  vcadCapActive: "VCAD 20% R&D cap",
  bisRemoteRuleActive: "BIS remote-cloud rule",
  bisSevereCutoff: "Severe 28.6% cloud cutoff",
  bypassEnabled: "Rare-earth bypass",
  dualUseShockMode: "Dual-use pullbacks",
  reinvestmentRate: "Output reinvestment"
};

function formatControlValue(key: keyof Controls, val: Controls[keyof Controls]): string {
  if (typeof val === "boolean") return val ? "On" : "Off";
  if (key === "computeLayer") {
    if (val === "company_used") return "Company-used (8.1×)";
    if (val === "installed") return "Installed (11×)";
    return "State command (10.8×)";
  }
  if (key === "deliveryMode") {
    return val === "cohort_queue" ? "Project queues" : "Smooth flow";
  }
  if (key === "substitutabilityRegime") {
    return val === "weak_link" ? "Weak-link bottlenecks" : "Broad automation";
  }
  if (typeof val === "number") {
    if (key === "diffusionLagMonths") return `${Math.round(val)} mo`;
    if (key.endsWith("Share") && key !== "rdComputeShareAlpha" && key !== "spilloverShare") {
      return `${Math.round(val * 100)}%`;
    }
    if (key === "aiRdFeedback" || key === "sigmaScale") return `${val.toFixed(2)}×`;
    return val.toFixed(2);
  }
  return String(val);
}

export function formatDiffItem(item: ControlDiffItem): string {
  const label = CONTROL_LABELS[item.key] ?? item.key;
  return `${label}: ${formatControlValue(item.key, item.reference)} → ${formatControlValue(item.key, item.current)}`;
}

export function getPresetById(id: string) {
  return PRESETS.find((p) => p.id === id) ?? PRESETS[0];
}
