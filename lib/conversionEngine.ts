import parameters from "./acm/parameters.json" with { type: "json" };

export const PARAMETERS = parameters;
export const VERSION = parameters.version;
export const SECTORS = ["software_rd", "robotics_mfg", "grid_energy", "fusion_materials", "bio_health"] as const;
export const COUNTRIES = ["US", "CN"] as const;
export type Sector = typeof SECTORS[number];
export type Country = typeof COUNTRIES[number];
export type Trajectory = "conservative" | "baseline" | "rapid";
export type Controls = {
  trajectory: Trajectory; diffusionLag: number; usReform: number; chinaAdaptation: number;
  verification: boolean; bypass: boolean; softwareFeedback: boolean;
  bypassDelay: number; bypassFailure: boolean;
};
export const BASELINE: Readonly<Controls> = Object.freeze({
  trajectory: "baseline", diffusionLag: 0.75, usReform: 0, chinaAdaptation: 0,
  verification: false, bypass: false, softwareFeedback: true, bypassDelay: 0, bypassFailure: false
});
export type ActorConfig = typeof parameters.countries.US & { coDesign: number };
export type Stage = { name: string; reference: number; duration: number; floor: number; saved: number };
export type DomainState = {
  capacity: number; pipeline: number; starts: number; completions: number; depreciation: number;
  velocity: number; speedup: number; cognitive: number; physical: number; integration: number;
  duration: number; stages: Stage[]; bottleneck: string; ceiling: number;
};
export type ActorState = {
  accessible: number; compute: number; chips: number; power: number; efficiency: number;
  research: number; discovery: number | null; qualification: number | null;
  routeState: "off" | "research" | "qualifying" | "failed" | "qualified";
  domains: Record<Sector, DomainState>;
};
export type Snapshot = { year: number; frontier: number; actors: Record<Country, ActorState> };
export type Run = { version: string; controls: Controls; actors: Record<Country, ActorConfig>; snapshots: Snapshot[]; crossovers: Record<Sector, number | null> };

export function validateControls(raw: unknown): Controls {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Run controls must be an object.");
  const p = raw as Record<string, unknown>;
  if (Object.keys(p).length !== Object.keys(BASELINE).length || Object.keys(p).some(k => !(k in BASELINE))) throw new Error("Run controls are incomplete or unknown.");
  if (!["conservative", "baseline", "rapid"].includes(String(p.trajectory))) throw new Error("Unknown capability trajectory.");
  for (const [key, min, max] of [["diffusionLag", 0, 3], ["usReform", 0, 1], ["chinaAdaptation", -1, 1], ["bypassDelay", 0, 5]] as const) {
    if (typeof p[key] !== "number" || !Number.isFinite(p[key]) || p[key] < min || p[key] > max) throw new Error(`${key} is outside its supported range.`);
  }
  for (const key of ["verification", "bypass", "softwareFeedback", "bypassFailure"]) if (typeof p[key] !== "boolean") throw new Error(`${key} must be a switch.`);
  return { ...p } as Controls;
}

/** Exogenous endpoint-constrained scenarios. No universal METR-to-output mapping is asserted. */
export function frontierAt(year: number, trajectory: Trajectory): number {
  const x = Math.max(0, Math.min(10, year - 2025));
  if (trajectory === "conservative") return 1 + 3.5 * (1 - Math.exp(-0.18 * x)) / (1 - Math.exp(-1.8));
  if (trajectory === "rapid") return x <= 5
    ? Math.exp(Math.log(60) * (x / 5) ** 1.65)
    : 60 * Math.exp(Math.log(2.5) * (1 - Math.exp(-(x - 5))) / (1 - Math.exp(-5)));
  const r = Math.log(2) * 12 / 7;
  if (x <= 1) return Math.exp(r * x);
  let lo = 0.001, hi = 2;
  for (let i = 0; i < 64; i++) {
    const k = (lo + hi) / 2;
    if (r * (1 - Math.exp(-9 * k)) / k > Math.log(18) - r) lo = k; else hi = k;
  }
  const k = (lo + hi) / 2;
  return Math.exp(r + r * (1 - Math.exp(-k * (x - 1))) / k);
}

export function ces(cognitive: number, physical: number, alpha: number, sigma: number): number {
  const rho = (sigma - 1) / sigma;
  return (alpha * cognitive ** rho + (1 - alpha) * physical ** rho) ** (1 / rho);
}
export function ceiling(physical: number, alpha: number, sigma: number): number {
  return (1 - alpha) ** (1 / ((sigma - 1) / sigma)) * physical;
}
export function quarter(year: number | null): string {
  return year === null ? "No crossover by 2035" : `${Math.floor(year)} Q${Math.round((year % 1) * 4) + 1}`;
}

/** Country controls resolve to explicit input records; the kernel never branches on nationality. */
export function configuredActors(c: Controls): Record<Country, ActorConfig> {
  const actors = structuredClone(parameters.countries) as Record<Country, ActorConfig>;
  actors.US.coDesign = 0;
  actors.CN.coDesign = Math.max(0, c.chinaAdaptation) * 0.06;
  actors.CN.lag = c.diffusionLag;
  actors.CN.chipGrowth += c.chinaAdaptation * 0.16;
  actors.US.powerGrowth += c.usReform * 0.12;
  actors.US.permitVelocity += c.usReform * 0.6;
  return actors;
}

export function stagePath(sector: Sector, cognitive: number, permitVelocity: number, qualified: boolean): Stage[] {
  return parameters.sectors[sector].stages.map(stage => {
    const floor = stage.floor * (qualified && stage.bypass ? parameters.bypassFloorMultiplier : 1);
    // Scalable factor availability is in CES only. Permitting affects non-floor time only.
    const latency = ["robotics_mfg", "grid_energy", "fusion_materials"].includes(sector) ? permitVelocity : 1;
    const duration = floor + (stage.duration - floor) / (1 + stage.cognitive * (cognitive - 1)) / latency;
    return { name: stage.name, reference: stage.duration, duration, floor, saved: stage.duration - duration };
  });
}

export function simulate(raw: Controls = { ...BASELINE }, customActors?: Record<Country, ActorConfig>): Run {
  const controls = validateControls(raw);
  const actors = structuredClone(customActors ?? configuredActors(controls));
  const stocks = Object.fromEntries(COUNTRIES.map(c => [c, [...actors[c].capacity]])) as Record<Country, number[]>;
  const pending = Object.fromEntries(COUNTRIES.map(c => [c, [...actors[c].initialPipeline]])) as Record<Country, number[]>;
  const research = { US: 0, CN: 0 };
  const discovered: Record<Country, number | null> = { US: null, CN: null };
  const initialVelocity = { US: [] as number[], CN: [] as number[] };
  const snapshots: Snapshot[] = [];
  const dt = parameters.dt;
  for (let step = 0; step <= 40; step++) {
    const year = 2025 + step * dt, x = year - 2025;
    const frontier = frontierAt(year, controls.trajectory);
    const states = {} as Record<Country, ActorState>;
    for (const country of COUNTRIES) {
      const a = actors[country], k = stocks[country], p = pending[country];
      const softwareGain = Math.max(0, k[0] / a.capacity[0] - 1);
      const gridGain = Math.max(0, k[2] / a.capacity[2] - 1);
      const robotGain = Math.max(0, k[1] / a.capacity[1] - 1);
      const efficiency = 1 + (controls.softwareFeedback ? parameters.softwareFeedback * softwareGain : 0) + a.coDesign * x;
      const chips = a.compute * Math.exp(a.chipGrowth * x);
      const power = a.compute * (Math.exp(a.powerGrowth * x) + parameters.energyFeedback * gridGain);
      const compute = Math.min(chips, power) * efficiency;
      const requirement = Math.exp(parameters.computeRequirementGrowth * x);
      const accessible = frontierAt(year - a.lag, controls.trajectory) * Math.min(1, (compute / requirement) ** parameters.computeExponent);
      const discovery = discovered[country];
      const qualification = discovery === null ? null : discovery + parameters.qualificationLag + controls.bypassDelay;
      const reached = qualification !== null && year >= qualification;
      const qualified = controls.bypass && reached && !controls.bypassFailure;
      const routeState = !controls.bypass ? "off" : discovery === null ? "research" : !reached ? "qualifying" : controls.bypassFailure ? "failed" : "qualified";
      const domains = {} as Record<Sector, DomainState>;
      for (const [i, sector] of SECTORS.entries()) {
        const s = parameters.sectors[sector];
        const growth = s.integrationGrowth + (controls.verification ? parameters.verificationGrowthUplift : 0);
        const integration = s.integrationCeiling / (1 + (s.integrationCeiling / a.integration[i] - 1) * Math.exp(-growth * x));
        const cognitive = accessible ** s.beta * integration / parameters.integrationReference[i];
        const industrial = Math.exp(a.industrialGrowth * x) * (1 + parameters.roboticsFeedback * robotGain);
        const supply = sector === "robotics_mfg" ? (qualified ? a.bypassRelief : a.roboticsSupply) : 1;
        const physical = industrial * supply * (1 + 0.15 * gridGain);
        const velocity = ces(cognitive, physical, s.alpha, s.sigma);
        if (step === 0) initialVelocity[country][i] = velocity;
        const stages = stagePath(sector, cognitive, a.permitVelocity, qualified);
        const duration = stages.reduce((sum, stage) => sum + stage.duration, 0);
        if (duration < dt) throw new Error("Quarterly pipeline step exceeds mean maturation time.");
        domains[sector] = {
          capacity: k[i], pipeline: p[i], starts: a.investment[i] * velocity,
          completions: p[i] / duration, depreciation: s.depreciation * k[i],
          velocity, speedup: velocity / initialVelocity[country][i], cognitive, physical, integration,
          duration, stages, bottleneck: stages.reduce((b, stage) => stage.duration > b.duration ? stage : b).name,
          ceiling: ceiling(physical, s.alpha, s.sigma)
        };
      }
      states[country] = { accessible, compute, chips, power, efficiency, research: research[country], discovery, qualification, routeState, domains };
    }
    snapshots.push({ year, frontier, actors: states });
    if (step === 40) break;
    // Euler stock-flow update. Current starts cannot commission in the same step.
    for (const country of COUNTRIES) {
      for (const [i, sector] of SECTORS.entries()) {
        const d = states[country].domains[sector];
        pending[country][i] += (d.starts - d.completions) * dt;
        stocks[country][i] += (d.completions - d.depreciation) * dt;
      }
      // Research is normalized cognitive-input years, beginning at zero in 2025.
      research[country] += states[country].domains.software_rd.cognitive * dt;
      if (controls.bypass && discovered[country] === null && research[country] >= parameters.bypassThreshold) discovered[country] = year + dt;
    }
  }
  const crossovers = Object.fromEntries(SECTORS.map(s => [s, snapshots.find((row, i) => i > 0 && row.actors.CN.domains[s].capacity >= row.actors.US.domains[s].capacity && snapshots[i - 1].actors.CN.domains[s].capacity < snapshots[i - 1].actors.US.domains[s].capacity)?.year ?? null])) as Record<Sector, number | null>;
  return { version: VERSION, controls, actors, snapshots, crossovers };
}

export function controlledCurve(sector: Sector, physical = 1) {
  const s = parameters.sectors[sector];
  return Array.from({ length: 100 }, (_, i) => ({ x: i + 1, y: ces(i + 1, physical, s.alpha, s.sigma) }));
}
export function shareHash(controls: Controls): string {
  return "#run=" + encodeURIComponent(JSON.stringify({ version: VERSION, controls: validateControls(controls) }));
}
export function parseSharedRun(value: string): Controls {
  if (value.length > 3000) throw new Error("The shared run is too large.");
  const raw = JSON.parse(decodeURIComponent(value.replace(/^#run=/, "")));
  if (raw.version !== VERSION) throw new Error("This run uses an unsupported model version.");
  return validateControls(raw.controls);
}
export function exportRun(run: Run): string {
  return JSON.stringify({ ...run, assumptions: parameters, units: "Within each domain US 2025 operating stock = 100; grid is a GW-index, not measured GW. Pipeline and stocks share domain units; flows are units/year. No sector aggregation.", pipelineInterpretation: "P/D is a mean-residence pipeline, not a fixed minimum waiting-time distribution. Bypass uses a separate elapsed-time qualification gate." }, null, 2);
}
