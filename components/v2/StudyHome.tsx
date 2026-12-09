"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BASELINE_CONTROLS,
  DOMAINS,
  PARAMS,
  cesFixedPhysicalCeiling,
  computeStateCommandMetrics,
  encodeShareQuery,
  formatQuarter,
  formatYearMonth,
  simulateV2,
  type Controls,
  type DomainId,
  type RunnableLayerId,
  type SubstitutabilityRegime,
  type ViewTab
} from "@/lib/acm-v2/engine";
import {
  EXTERNAL_SOURCES_COUNT,
  HISTORICAL_PRECEDENTS,
  SIGNPOSTS_2028
} from "@/lib/acm-v2/sources";
import { AllocationBar } from "./AllocationBar";
import { ComputeLayerChart } from "./ComputeLayerChart";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import {
  DeliveryBreakdownChart,
  TrajectorySvg
} from "./TrajectoryCharts";

type StepItem = {
  id: string;
  label: string;
  title: string;
  body: string;
  domain: DomainId;
  view: ViewTab;
  prompt: string;
};

const STEPS: StepItem[] = [
  {
    id: "allocation",
    label: "Allocation trade-off",
    title: "Every chip spent training the next model is a chip not serving industry or science.",
    body: "Once you pick a compute layer, countries and labs face a conserved budget. Leading frontier labs spent an estimated 60–80% of compute on running models (inference) and 20–40% on research and development in 2026 — and final named training runs were only ~9.6% of OpenAI's 2024 R&D compute spending (Epoch AI). Capping US Capabilities R&D at 20% from 2027 Q1 (adapted from Larsen & Dean's VCAD proposal) delays internal 4× milestones while shifting GPUs to industrial, scientific, and safety workloads.",
    domain: "software_cyber",
    view: "trajectory",
    prompt: "Toggle the 2027 Q1 VCAD 20% R&D cap to watch the US 4× capability date shift against the unchanged baseline."
  },
  {
    id: "delivery",
    label: "Physical delivery queues",
    title: "Digital software scales in months; physical factories, grids, and clinical trials wait in queues.",
    body: "In controlled UK AISI cyber ranges, raising inference tokens 10× boosted agent progress by up to 59%, and DARPA AIxCC patched 68% of planted bugs in 45 minutes on average. By contrast, U.S. Army 155 mm artillery capacity took 34 months to grow from ~14,000 to 40,000 rounds/month alongside $4.6 billion in modernization funds, even after selected procurement paperwork fell 75–90%. Age-tracked queues prevent newly funded physical projects from entering service before tooling, construction, and required elapsed tests finish.",
    domain: "industrial_defense",
    view: "delivery",
    prompt: "Inspect which stages can shrink with better AI versus which require physical fabrication or minimum elapsed time."
  },
  {
    id: "rivals",
    label: "What changes — and what survives",
    title: "Switch the core assumption: weak-link bottlenecks vs. genuine broad automation (σ > 1).",
    body: "Both countries start indexed to 100 in 2026 Q4 (no invented opening national rankings). Under Weak-Link CES (σ < 1), holding physical supply fixed imposes a mathematical ceiling on cognitive speedup. Switching the same baseline to Broad Automation lifts σ strictly above 1.0 in every sector (removing fixed-physical ceilings) so US compute compounds directly into growth — while software still separates fastest and multi-year testing queues still delay physical delivery.",
    domain: "industrial_defense",
    view: "trajectory",
    prompt: "Toggle Weak-link CES vs. Broad automation (σ > 1) and access shocks below while holding every other baseline setting identical."
  }
];

export function StudyHome() {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [layerChoice, setLayerChoice] = useState<RunnableLayerId>("company_used");

  const [usRdOverride, setUsRdOverride] = useState<number>(BASELINE_CONTROLS.usRdShare);
  const [vcadActive, setVcadActive] = useState<boolean>(false);
  const [step3Regime, setStep3Regime] = useState<SubstitutabilityRegime>("broad_automation");
  const [step3SevereBis, setStep3SevereBis] = useState<boolean>(false);
  const [step3ShowCutoff, setStep3ShowCutoff] = useState<boolean>(false);

  const step = STEPS[stepIdx];

  const baselineControls: Controls = useMemo(
    () => ({ ...BASELINE_CONTROLS, computeLayer: layerChoice }),
    [layerChoice]
  );

  const activeControls: Controls = useMemo(() => {
    const next: Controls = { ...baselineControls };
    if (stepIdx === 0) {
      next.usRdShare = usRdOverride;
      next.vcadCapActive = vcadActive;
    } else if (stepIdx === 2) {
      next.substitutabilityRegime = step3Regime;
      if (step3Regime === "broad_automation") {
        next.reinvestmentRate = 0.2;
      }
      next.bisSevereCutoff = step3SevereBis;
      next.dualUseShockMode = step3SevereBis;
    }
    return next;
  }, [baselineControls, stepIdx, usRdOverride, vcadActive, step3Regime, step3SevereBis]);

  const baselineRun = useMemo(
    () => simulateV2(baselineControls, undefined, "baseline-dec-2026"),
    [baselineControls]
  );

  const isModified =
    (stepIdx === 0 && (vcadActive || Math.abs(usRdOverride - BASELINE_CONTROLS.usRdShare) > 1e-4)) ||
    (stepIdx === 2 && (step3Regime !== BASELINE_CONTROLS.substitutabilityRegime || step3SevereBis));

  const run = useMemo(
    () =>
      isModified
        ? simulateV2(activeControls, undefined, "baseline-dec-2026")
        : baselineRun,
    [isModified, activeControls, baselineRun]
  );

  const snap2035 =
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];
  const activeDomSnap = snap2035.actors.US.domains[step.domain];
  const activeCeiling = cesFixedPhysicalCeiling(
    PARAMS.domains[step.domain].alpha,
    activeDomSnap.sigmaUsed
  );

  const scMetrics = computeStateCommandMetrics();
  const layerRatioLabel =
    activeControls.computeLayer === "state_command"
      ? `${scMetrics.ratio.toFixed(1)}×`
      : `${PARAMS.computeLayers[activeControls.computeLayer].headlineRatio}×`;

  const deepLink = `/model?${encodeShareQuery({
    presetId: "baseline-dec-2026",
    view: step.view,
    domain: step.domain,
    actorFocus: "US",
    inspectYear: 2035,
    showMc: true,
    showCutoff: stepIdx === 2 && step3ShowCutoff,
    tornadoMetric: "ratio",
    pinnedPresetId: isModified ? "baseline-dec-2026" : null,
    controls: activeControls
  })}`;

  const cap4xDelayMonths =
    stepIdx === 0 &&
    run.milestones.US.cap4x !== null &&
    baselineRun.milestones.US.cap4x !== null
      ? Math.round((run.milestones.US.cap4x - baselineRun.milestones.US.cap4x) * 12)
      : null;

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "3rem", paddingBottom: "4rem" }}>
      {/* Editorial Hero — plain English, human byline, zero machinery upfront */}
      <section style={{ maxWidth: "820px" }}>
        <div className="acm2-meta-line" style={{ marginBottom: "1rem" }}>
          <span>By Jinhua Yip</span>
          <span>·</span>
          <span>9 December 2026</span>
          <span>·</span>
          <span>Edition v2.2</span>
        </div>

        <h1 className="acm2-h1">
          What does an 8× compute lead actually buy a country?
        </h1>

        <p className="acm2-lead">
          American companies are estimated to control roughly eight times as much AI computing
          power as Chinese companies at the end of 2026 (median 8.1×, 80% interval 5.2×–12.1×,{" "}
          <SourceLink label="Center for Technology & Statecraft" sourceId="cts-2026-compute" />).
          That hardware runs two very different jobs: training smarter frontier models and serving
          live workloads across the economy. Yet an eightfold lead in chips does not automatically
          translate into an eightfold lead in factories, scientific breakthroughs, or national power.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.75rem" }}>
          <Link className="acm2-btn acm2-btn-primary" href="/model">
            Open interactive simulator →
          </Link>
          <Link className="acm2-btn" href="/evidence">
            Read sources &amp; methods ({EXTERNAL_SOURCES_COUNT})
          </Link>
        </div>
      </section>

      {/* Section 1: Concrete Real-World Anchor BEFORE any model concepts or equations */}
      <section
        style={{
          marginTop: "3rem",
          borderTop: "2px solid var(--v2-rule-strong)",
          paddingTop: "2rem"
        }}
      >
        <h2 className="acm2-h2" style={{ fontSize: "clamp(1.45rem, 2.3vw, 1.85rem)", maxWidth: "36ch" }}>
          Why the same AI advance produces different outcomes across industries
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem 2.25rem",
            marginTop: "1.25rem"
          }}
        >
          <article style={{ borderTop: "1px solid var(--v2-rule)", paddingTop: "0.9rem" }}>
            <h3 className="acm2-h3" style={{ fontSize: "1.12rem" }}>Software &amp; cyber</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.62, color: "var(--v2-ink-mid)" }}>
              Capable AI can generate, test, and patch software almost immediately — in DARPA&apos;s
              2025 cyber finals, automated systems patched 68% of planted bugs in 45 minutes on
              average. Here, extra compute translates directly into output, limited mainly by
              security verification and rollout across legacy systems.
            </p>
          </article>
          <article style={{ borderTop: "1px solid var(--v2-rule)", paddingTop: "0.9rem" }}>
            <h3 className="acm2-h3" style={{ fontSize: "1.12rem" }}>Fusion &amp; strategic materials</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.62, color: "var(--v2-ink-mid)" }}>
              AI screened over 100 million alloy compositions to design a rare-earth-free magnet
              candidate in roughly three months. Establishing whether a fusion reactor wall survives
              years of neutron bombardment — or scaling a new magnet plant to commercial tonnage —
              still runs on physical test facilities and factory construction schedules.
            </p>
          </article>
          <article style={{ borderTop: "1px solid var(--v2-rule)", paddingTop: "0.9rem" }}>
            <h3 className="acm2-h3" style={{ fontSize: "1.12rem" }}>Electricity &amp; power grids</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.62, color: "var(--v2-ink-mid)" }}>
              AI pulls grids in two directions. A single 16-day AI weather forecast uses 0.3% of the
              compute of conventional models (NOAA) and helps utilities save fuel — requiring almost
              no national GPU lead. Meanwhile, powering frontier data centers hits 3–5 year waits for
              large transformers, turbines, and local substation permits.
            </p>
          </article>
        </div>
        <p className="acm2-prose" style={{ marginTop: "1.4rem", fontSize: "1rem" }}>
          To test when an AI hardware lead compounds into durable advantage — and when physical
          supply chains, open-weight diffusion, or export disruptions narrow it — this project pairs
          a primary-source evidence atlas with an open scenario simulator. Start by checking what the
          headline compute ratio actually measures.
        </p>
      </section>

      {/* Section 2: Figure 1 — Four Compute Denominators */}
      <section style={{ marginTop: "2rem" }}>
        <ComputeLayerChart
          onSelectLayer={(id) => setLayerChoice(id)}
          selectedLayer={layerChoice}
        />
      </section>

      {/* Section 3: Tighter 3-Step Interactive Comparison (Own 2026 Q4 = 100!) */}
      <section className="acm2-section-strong" id="findings">
        <h2 className="acm2-h2">From compute to capability: three mechanisms and what survives</h2>
        <p className="acm2-prose" style={{ marginBottom: "1.75rem", fontSize: "1rem" }}>
          Both countries start indexed at <strong>100</strong> (each country&apos;s own 2026 Q4
          baseline, avoiding invented opening capability rankings). Every step below tests one
          explicit change against the same baseline, with the unchanged path shown as a dashed line.
        </p>

        <div className="acm2-scroll-spine">
          {/* 3 Clean Steps */}
          <div>
            {STEPS.map((st, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  aria-current={active ? "step" : undefined}
                  className="acm2-chapter-btn"
                  key={st.id}
                  onClick={() => setStepIdx(idx)}
                  type="button"
                >
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: active ? "var(--v2-crimson)" : "var(--v2-ink-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    {idx + 1}. {st.label}
                  </span>
                  <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.28rem", marginBottom: active ? "0.55rem" : 0 }}>
                    {st.title}
                  </h3>
                  {active && (
                    <>
                      <p style={{ margin: "0 0 0.6rem", fontSize: "0.9rem", lineHeight: 1.62, color: "var(--v2-ink-mid)" }}>
                        {st.body}
                      </p>
                      <p style={{ margin: 0, fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-crimson)" }}>
                        {st.prompt}
                      </p>
                    </>
                  )}
                </button>
              );
            })}

            {/* What survives across rival structures */}
            <div style={{ marginTop: "1.35rem", padding: "1rem 1.1rem", background: "var(--v2-ivory)", border: "1px solid var(--v2-rule)" }}>
              <strong style={{ display: "block", fontSize: "0.84rem", marginBottom: "0.4rem" }}>
                What survives under both Weak-Link and Broad Automation
              </strong>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "0.82rem", lineHeight: 1.55, color: "var(--v2-ink-mid)" }}>
                <li style={{ marginBottom: "0.3rem" }}>
                  <strong>Sectoral ordering persists:</strong> software and cyber convert compute
                  faster than power, materials qualification, or clinical delivery in every regime.
                </li>
                <li style={{ marginBottom: "0.3rem" }}>
                  <strong>Queues delay early returns:</strong> multi-year commissioning and minimum
                  elapsed test times push physical payoff years past model arrival.
                </li>
                <li>
                  <strong>Catch-up ≠ overtaking:</strong> reaching a leader&apos;s past capability
                  level does not close a moving gap when frontier progress continues.
                </li>
              </ul>
            </div>
          </div>

          {/* Sticky Live Canvas */}
          <div className="acm2-sticky-panel">
            <div className="acm2-figure-bay" style={{ margin: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.8rem" }}>
                <div>
                  <span className="acm2-fig-num">
                    Working Baseline {isModified ? "+ active toggle" : "(unchanged)"} · {PARAMS.version}
                  </span>
                  <h3 className="acm2-fig-title" style={{ fontSize: "1.18rem" }}>
                    {PARAMS.domains[step.domain].name}
                  </h3>
                  <p style={{ margin: "0.15rem 0 0", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                    <strong>{activeControls.substitutabilityRegime === "weak_link" ? "Weak-link CES" : "Broad automation"}</strong>{" "}
                    (σ={activeDomSnap.sigmaUsed.toFixed(2)}) · Layer: <strong>{layerRatioLabel}</strong> · US 4× milestone:{" "}
                    <strong>{formatYearMonth(run.milestones.US.cap4x)}</strong>
                    {cap4xDelayMonths !== null && cap4xDelayMonths !== 0 && (
                      <span style={{ color: "var(--v2-crimson)" }}>
                        {" "}({cap4xDelayMonths > 0 ? `+${cap4xDelayMonths}` : cap4xDelayMonths} mo vs. baseline)
                      </span>
                    )}
                  </p>
                </div>
                <Link className="acm2-btn" href={deepLink} style={{ fontSize: "0.7rem", padding: "0.35rem 0.65rem" }}>
                  Edit in simulator ↗
                </Link>
              </div>

              {stepIdx === 0 && (
                <AllocationBar
                  actorColor="var(--v2-us)"
                  actorLabel="US compute allocation (interactive)"
                  allocation={run.snapshots[1].actors.US.allocation}
                  compact
                  onChangeRd={(v) => setUsRdOverride(v)}
                  onToggleVcad={() => setVcadActive((v) => !v)}
                  periodLabel="2027 Q1"
                  totalUsableB300e={run.snapshots[1].actors.US.usableB300e}
                  vcadCapActive={vcadActive}
                />
              )}

              {stepIdx === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", marginBottom: "0.75rem", paddingBottom: "0.65rem", borderBottom: "1px solid var(--v2-rule)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div aria-label="Substitutability regime" className="acm2-seg" role="group">
                      <button
                        aria-pressed={step3Regime === "weak_link"}
                        onClick={() => setStep3Regime("weak_link")}
                        type="button"
                      >
                        Weak-link CES (σ &lt; 1)
                      </button>
                      <button
                        aria-pressed={step3Regime === "broad_automation"}
                        onClick={() => setStep3Regime("broad_automation")}
                        type="button"
                      >
                        Broad automation (σ &gt; 1)
                      </button>
                    </div>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.69rem", color: "var(--v2-ink-muted)" }}>
                      {activeCeiling !== null
                        ? `Fixed-physical ceiling: ${activeCeiling.toFixed(2)}× (σ=${activeDomSnap.sigmaUsed.toFixed(2)})`
                        : `No fixed-physical ceiling (σ=${activeDomSnap.sigmaUsed.toFixed(2)} > 1)`}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem 1.1rem", fontSize: "0.75rem" }}>
                    <label style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center", cursor: "pointer" }}>
                      <input
                        checked={step3SevereBis}
                        onChange={(e) => setStep3SevereBis(e.target.checked)}
                        type="checkbox"
                      />
                      Severe BIS cloud cutoff (28.6%) + compliance pullbacks
                    </label>
                    <label style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center", cursor: "pointer" }}>
                      <input
                        checked={step3ShowCutoff}
                        onChange={(e) => setStep3ShowCutoff(e.target.checked)}
                        type="checkbox"
                      />
                      Show supply-cutoff capacity
                    </label>
                  </div>
                </div>
              )}

              {step.view === "trajectory" && (
                <>
                  <TrajectorySvg
                    domain={step.domain}
                    height={295}
                    inspectYear={2035}
                    mcBands={null}
                    pinnedRun={isModified ? baselineRun : null}
                    run={run}
                    showCutoff={stepIdx === 2 && step3ShowCutoff}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
                    <span>
                      <span style={{ color: "var(--v2-us)" }}>━━ US</span>{" · "}
                      <span style={{ color: "var(--v2-cn)" }}>╍╍ CN</span>
                      {isModified && " · ┄┄ Working Baseline"}
                      {stepIdx === 2 && step3ShowCutoff && " · ···· Supply-cutoff capacity"}
                    </span>
                    <span>
                      2035 Q1 · US {snap2035.actors.US.domains[step.domain].capacity.toFixed(0)} vs CN{" "}
                      {snap2035.actors.CN.domains[step.domain].capacity.toFixed(0)} (cross:{" "}
                      {formatQuarter(run.crossovers[step.domain])})
                    </span>
                  </div>
                </>
              )}

              {step.view === "delivery" && (
                <DeliveryBreakdownChart
                  actor="US"
                  domain={step.domain}
                  inspectYear={2035}
                  run={run}
                />
              )}

              <div style={{ marginTop: "0.9rem", paddingTop: "0.65rem", borderTop: "1px solid var(--v2-rule)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                <span>
                  <EvidenceTag cls="prior" /> Exploratory scenario output — not an empirical forecast.
                </span>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <button
                    className="acm2-btn"
                    disabled={stepIdx === 0}
                    onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
                    style={{ padding: "0.25rem 0.55rem", fontSize: "0.7rem", opacity: stepIdx === 0 ? 0.4 : 1 }}
                    type="button"
                  >
                    ← Prev
                  </button>
                  <button
                    className="acm2-btn"
                    disabled={stepIdx === STEPS.length - 1}
                    onClick={() => setStepIdx(Math.min(STEPS.length - 1, stepIdx + 1))}
                    style={{ padding: "0.25rem 0.55rem", fontSize: "0.7rem", opacity: stepIdx === STEPS.length - 1 ? 0.4 : 1 }}
                    type="button"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Policy Decision Example — concrete strategic question instead of abstract framework */}
        <div
          style={{
            marginTop: "2.25rem",
            padding: "1.25rem 1.4rem",
            background: "var(--v2-ivory)",
            border: "1px solid var(--v2-rule-strong)"
          }}
        >
          <span className="acm2-fig-num">Applied policy question · Remote-compute controls vs. substitution</span>
          <h3 className="acm2-h3" style={{ fontSize: "1.15rem", marginBottom: "0.6rem" }}>
            When do stricter remote-compute rules buy durable strategic time?
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "0.85rem 1.5rem", fontSize: "0.84rem", lineHeight: 1.55, color: "var(--v2-ink-mid)" }}>
            <div>
              <strong>The decision:</strong> Whether tightening enforcement of the February 2027 BIS
              remote-access rule materially delays specific downstream Chinese capabilities rather
              than only reducing headline chip counts.
            </div>
            <div>
              <strong>Key uncertainties:</strong> Actual compliance share across foreign cloud hosts
              (CTS Appendix F puts 15% median / 8–24% CI at risk), China&apos;s domestic chip output
              growth, cluster utilization, and open-weight spillover speed.
            </div>
            <div>
              <strong>Observable triggers:</strong> Domestic Ascend/chip supply growth, verified
              remote-cloud rerouting, and whether compliance pauses (such as June 2026&apos;s 18-day
              model suspension) slow allied science faster than rivals.
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Historical Precedents — accessible, concrete */}
      <section className="acm2-section">
        <h2 className="acm2-h2">The first inventor does not automatically capture the payoff</h2>
        <div className="acm2-grid-4" style={{ marginTop: "1.4rem" }}>
          {HISTORICAL_PRECEDENTS.map((hp) => (
            <article key={hp.caseName} style={{ borderTop: "1.5px solid var(--v2-rule-strong)", paddingTop: "0.85rem" }}>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-crimson)" }}>
                {hp.period}
              </span>
              <h3 className="acm2-h3" style={{ fontSize: "1.08rem", marginTop: "0.2rem" }}>
                {hp.caseName}
              </h3>
              <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--v2-ink)", margin: "0.35rem 0" }}>
                {hp.inventorVsWinner}
              </p>
              <p style={{ fontSize: "0.82rem", lineHeight: 1.55, color: "var(--v2-ink-mid)", margin: 0 }}>
                {hp.lesson}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 5: 5 Sector Dossiers & 4 Falsifiable Signposts */}
      <section className="acm2-section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.75rem" }}>
          <h2 className="acm2-h2">Inspect the empirical record by sector</h2>
          <Link className="acm2-src-btn" href="/domains" style={{ fontSize: "0.8rem" }}>
            View all five dossiers →
          </Link>
        </div>

        <div className="acm2-grid-3" style={{ marginTop: "1.15rem" }}>
          {DOMAINS.map((dId) => {
            const d = PARAMS.domains[dId];
            return (
              <Link
                href={`/domains/${d.slug}`}
                key={dId}
                style={{
                  display: "block",
                  textDecoration: "none",
                  borderTop: "1px solid var(--v2-rule-strong)",
                  borderBottom: "1px solid var(--v2-rule)",
                  padding: "1rem 0",
                  color: "inherit"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
                  <span>σ = {d.sigma.toFixed(2)} · α = {d.alpha.toFixed(2)}</span>
                  <span style={{ color: "var(--v2-crimson)" }}>Read dossier →</span>
                </div>
                <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.35rem" }}>
                  {d.name}
                </h3>
                <p style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--v2-ink-mid)", margin: 0 }}>
                  {d.realWorldAnchor}
                </p>
              </Link>
            );
          })}
          <Link
            href="/evidence#macro"
            style={{
              display: "block",
              textDecoration: "none",
              borderTop: "1px dashed var(--v2-ink-muted)",
              borderBottom: "1px solid var(--v2-rule)",
              padding: "1rem",
              background: "var(--v2-ivory)",
              color: "inherit"
            }}
          >
            <div style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-crimson)" }}>
              EVIDENCE ATLAS · {EXTERNAL_SOURCES_COUNT} EXTERNAL SOURCES
            </div>
            <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.35rem" }}>
              Macro accounts, stack margins &amp; missing data
            </h3>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--v2-ink-mid)", margin: 0 }}>
              Compare Acemoglu, OECD, CICC, and Federal Reserve benchmarks without mixing capex and
              TFP, inspect FY2025 compute-stack margins, and review 14 explicitly missing metrics.
            </p>
          </Link>
        </div>
      </section>

      {/* Four Observable Tests by 2028 */}
      <section className="acm2-section" id="signposts">
        <h2 className="acm2-h2">What to watch: four tests by 2028 that would change this model</h2>
        <div className="acm2-grid-2" style={{ marginTop: "1.25rem", gap: "1.5rem 2.25rem" }}>
          {SIGNPOSTS_2028.map((sp) => (
            <article key={sp.id} style={{ borderTop: "1px solid var(--v2-rule-strong)", paddingTop: "0.85rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
                <span><strong style={{ color: "var(--v2-crimson)" }}>{sp.id}</strong> · {sp.horizon}</span>
                <span>{sp.ownerPrior}</span>
              </div>
              <h3 className="acm2-h3" style={{ fontSize: "1.08rem", marginTop: "0.3rem" }}>
                {sp.title}
              </h3>
              <p style={{ fontSize: "0.84rem", lineHeight: 1.55, color: "var(--v2-ink-mid)", margin: "0.35rem 0" }}>
                <strong>Check:</strong> {sp.resolution}
              </p>
              <p style={{ fontSize: "0.8rem", lineHeight: 1.5, color: "var(--v2-ink-muted)", margin: 0 }}>
                <strong>Would overturn baseline:</strong> {sp.wouldFalsify}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
