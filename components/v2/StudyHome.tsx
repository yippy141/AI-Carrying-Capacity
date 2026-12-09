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
  tornadoSensitivity,
  type Controls,
  type DomainId,
  type RunnableLayerId,
  type SubstitutabilityRegime,
  type ViewTab
} from "@/lib/acm-v2/engine";
import {
  EXTERNAL_SOURCES_COUNT,
  HISTORICAL_PRECEDENTS,
  SIGNPOSTS_2028,
  VALUE_CAPTURE_STACK
} from "@/lib/acm-v2/sources";
import { AllocationBar } from "./AllocationBar";
import { ComputeLayerChart } from "./ComputeLayerChart";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import {
  DeliveryBreakdownChart,
  DeltaYChart,
  MacroBenchmarkTable,
  TornadoChart,
  TrajectorySvg
} from "./TrajectoryCharts";

type Chapter = {
  num: string;
  id: string;
  stepTag: string;
  title: string;
  body: string;
  domain: DomainId;
  view: ViewTab;
  takeaway: string;
};

const CHAPTERS: Chapter[] = [
  {
    num: "01",
    id: "allocation",
    stepTag: "BASELINE + VCAD R&D CAP TOGGLE",
    title: "Every GPU-hour spent advancing the frontier is an hour not serving industry or assurance.",
    body: "Once you choose a compute layer, a country or lab faces a conserved portfolio trade-off. Leading frontier labs spent an estimated 60–80% of compute on inference and 20–40% on R&D in 2026 — and final named training runs accounted for ~9.6% of OpenAI's 2024 R&D compute spending (Epoch AI). Capping US Capabilities R&D at 20% from 2027 Q1 (following Larsen & Dean's VCAD proposal) delays internal 4× capability milestones while reallocating usable compute to science, industrial inference, and safety assurance.",
    domain: "software_cyber",
    view: "trajectory",
    takeaway: "Toggle the 2027 Q1 VCAD 20% R&D cap below to watch the US 4× capability date shift against the pinned Working Baseline."
  },
  {
    num: "02",
    id: "clocks",
    stepTag: "WORKING BASELINE · DELIVERY QUEUE",
    title: "Software and cyber scale quickly; munitions, grids, and clinical trials hit physical queues.",
    body: "In controlled UK AISI cyber ranges, multiplying inference tokens by 10× raised agent progress by up to 59%, and DARPA AIxCC identified 86% and patched 68% of planted bugs in 45 minutes on average. By contrast, U.S. Army 155 mm production capacity grew from ~14,000 rounds/month (early 2022) to 40,000 rounds/month (Dec 2024) over 34 months alongside $4.6 billion in modernization funds, even after selected acquisition timelines fell 75–90%. Cohort queues keep commissioned output bound to the physical delivery path.",
    domain: "industrial_defense",
    view: "delivery",
    takeaway: "Notice how tooling, energetics, and clock-locked verification stages outlast AI-addressable design work."
  },
  {
    num: "03",
    id: "rivals",
    stepTag: "BASELINE VS. SUBSTITUTABILITY TOGGLE",
    title: "Assumed task substitutability (σ) decides whether compute compounds or stalls against physical limits.",
    body: "Under Weak-Link CES (σ < 1), holding physical inputs fixed imposes a mathematical ceiling on cognitive speedup, so industrial capacity tracks tooling, power, and supply chains (in the Working Baseline, China starts at a scenario prior of 96 vs. US 100 and crosses in simulated capacity growth). Switching the same baseline to High Substitutability (σ > 1, broad automation) lifts that ceiling and lets US compute compound directly into output.",
    domain: "industrial_defense",
    view: "trajectory",
    takeaway: "Switch Weak-link CES vs. Broad automation below while holding every other baseline assumption identical."
  },
  {
    num: "04",
    id: "sensitivity",
    stepTag: "WORKING BASELINE · 2035 Q1 SWEEP",
    title: "Which parameter judgments move the 2035 US:China ratio most?",
    body: "Rather than treating one trajectory as a forecast, a one-at-a-time P10→P90 sweep around the Working Baseline ranks which uncertain parameters shift the 2035 Q1 ratio. Rankings depend on both the sector and structural model selected — inspect the widest bars first to see which empirical measurements matter most.",
    domain: "industrial_defense",
    view: "tornado",
    takeaway: "Open the workbench to run the same sweep on US ΔY, China ΔY, or any other domain and quarter."
  },
  {
    num: "05",
    id: "shocks",
    stepTag: "BASELINE + ACCESS & CUTOFF TOGGLES",
    title: "Access can drop abruptly through export rules or compliance pauses.",
    body: "On June 12, 2026, U.S. export-control rules barred foreign nationals from Claude Fable 5 and Mythos 5; lacking nationality verification, Anthropic suspended access globally for 18 days — temporarily curtailing benign research access. Separately, CTS Appendix F estimates ~330,000 B300e (~15%) of Chinese rented cloud compute sits at risk after the February 2027 BIS remote-access deadline. Rapid shifts in relative capability also motivate Robert Powell's bargaining logic, though ACM reports per-domain log-ratio shift rates rather than an operational conflict-risk index.",
    domain: "software_cyber",
    view: "trajectory",
    takeaway: "Toggle severe BIS enforcement, recurring dual-use pullbacks, and static dependency haircuts below."
  }
];

export function StudyHome() {
  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [layerChoice, setLayerChoice] = useState<RunnableLayerId>("company_used");

  // Single-assumption deltas applied cleanly on top of the SAME Working Baseline
  const [usRdOverride, setUsRdOverride] = useState<number>(BASELINE_CONTROLS.usRdShare);
  const [vcadActive, setVcadActive] = useState<boolean>(false);
  const [step3Regime, setStep3Regime] = useState<SubstitutabilityRegime>("broad_automation");
  const [step5SevereBis, setStep5SevereBis] = useState<boolean>(true);
  const [step5Pullbacks, setStep5Pullbacks] = useState<boolean>(true);
  const [step5ShowHaircut, setStep5ShowHaircut] = useState<boolean>(true);

  const chapter = CHAPTERS[chapterIdx];

  const baselineControls: Controls = useMemo(
    () => ({ ...BASELINE_CONTROLS, computeLayer: layerChoice }),
    [layerChoice]
  );

  const activeControls: Controls = useMemo(() => {
    const next: Controls = { ...baselineControls };
    if (chapterIdx === 0) {
      next.usRdShare = usRdOverride;
      next.vcadCapActive = vcadActive;
    } else if (chapterIdx === 2) {
      next.substitutabilityRegime = step3Regime;
      if (step3Regime === "broad_automation") {
        next.reinvestmentRate = 0.2;
      }
    } else if (chapterIdx === 4) {
      next.bisRemoteRuleActive = true;
      next.bisSevereCutoff = step5SevereBis;
      next.dualUseShockMode = step5Pullbacks;
    }
    return next;
  }, [
    baselineControls,
    chapterIdx,
    usRdOverride,
    vcadActive,
    step3Regime,
    step5SevereBis,
    step5Pullbacks
  ]);

  const baselineRun = useMemo(
    () => simulateV2(baselineControls, undefined, "baseline-dec-2026"),
    [baselineControls]
  );

  const isModifiedFromBaseline =
    (chapterIdx === 0 && (vcadActive || Math.abs(usRdOverride - BASELINE_CONTROLS.usRdShare) > 1e-4)) ||
    (chapterIdx === 2 && step3Regime !== BASELINE_CONTROLS.substitutabilityRegime) ||
    (chapterIdx === 4 && (step5SevereBis || step5Pullbacks));

  const run = useMemo(
    () =>
      isModifiedFromBaseline
        ? simulateV2(activeControls, undefined, "baseline-dec-2026")
        : baselineRun,
    [isModifiedFromBaseline, activeControls, baselineRun]
  );

  const tornadoBars = useMemo(
    () =>
      chapter.view === "tornado"
        ? tornadoSensitivity(activeControls, chapter.domain, 2035, "ratio")
        : [],
    [chapter.view, activeControls, chapter.domain]
  );

  const snap2035 =
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];
  const baseSnap2035 =
    baselineRun.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    baselineRun.snapshots[baselineRun.snapshots.length - 1];

  const scMetrics = computeStateCommandMetrics();
  const layerRatioLabel =
    activeControls.computeLayer === "state_command"
      ? `${scMetrics.ratio.toFixed(1)}×`
      : `${PARAMS.computeLayers[activeControls.computeLayer].headlineRatio}×`;

  const deepLink = `/model?${encodeShareQuery({
    presetId: "baseline-dec-2026",
    view: chapter.view,
    domain: chapter.domain,
    actorFocus: "US",
    inspectYear: 2035,
    showMc: true,
    showCutoff: chapterIdx === 4 && step5ShowHaircut,
    tornadoMetric: "ratio",
    pinnedPresetId: isModifiedFromBaseline ? "baseline-dec-2026" : null,
    controls: activeControls
  })}`;

  const indCeiling = cesFixedPhysicalCeiling(
    PARAMS.domains.industrial_defense.alpha,
    PARAMS.domains.industrial_defense.sigma
  );

  const cap4xDelayMonths =
    chapterIdx === 0 &&
    run.milestones.US.cap4x !== null &&
    baselineRun.milestones.US.cap4x !== null
      ? Math.round((run.milestones.US.cap4x - baselineRun.milestones.US.cap4x) * 12)
      : null;

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "3.25rem", paddingBottom: "4rem" }}>
      {/* Editorial Hero */}
      <section style={{ maxWidth: "920px" }}>
        <div className="acm2-meta-line" style={{ marginBottom: "1.15rem" }}>
          <span>AI Conversion Model · Edition v2.1</span>
          <span>·</span>
          <span>9 December 2026</span>
          <span>·</span>
          <span>Evidence cutoff: 8 Dec 2026</span>
          <span>·</span>
          <span>Open TS / Python</span>
        </div>

        <h1 className="acm2-h1">
          What does an 8× compute lead actually buy a country?
        </h1>

        <p className="acm2-lead">
          US companies are estimated to use roughly eight times as much AI compute as Chinese
          companies at the end of 2026 (median 8.1×, 80% interval 5.2×–12.1×,{" "}
          <SourceLink label="Center for Technology & Statecraft" sourceId="cts-2026-compute" />).
          An eightfold compute advantage does not translate mechanically into scientific discovery,
          manufacturing output, or military capability. This interactive scenario model tests how
          compute allocation, physical delivery queues, power grids, and cross-border diffusion
          shape that conversion through 2040.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.85rem" }}>
          <Link className="acm2-btn acm2-btn-primary" href="/model">
            Open interactive model →
          </Link>
          <a className="acm2-btn" href="#findings">
            Walk through 5 steps
          </a>
          <Link className="acm2-btn" href="/evidence">
            Inspect evidence and assumptions
          </Link>
        </div>
      </section>

      {/* Quiet 3-column distinction strip */}
      <section
        style={{
          marginTop: "2.8rem",
          borderTop: "1px solid var(--v2-rule-strong)",
          borderBottom: "1px solid var(--v2-rule)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.25rem 2rem",
          padding: "1.15rem 0"
        }}
      >
        <div>
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>01 · Counterfactual gain (ΔY)</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            Additional scenario capacity over a matched economy with AI capability and opening
            inference productivity frozen at 2026 Q4 levels.
          </p>
        </div>
        <div>
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>02 · Ratio, crossover &amp; catch-up lag</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            Keeps contemporaneous US:China ratio, live crossover quarter, and fixed-level catch-up
            time separate so reaching a leader&apos;s past level is not confused with closing a gap.
          </p>
        </div>
        <div>
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>03 · Static dependency haircut</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            Illustrative share of sector capacity exposed to foreign chips, cloud rentals, or rare
            earths (distinct from a dynamic multi-quarter crisis simulation).
          </p>
        </div>
      </section>

      {/* Figure 1: Four-Layer Compute Hierarchy (CTS + Epoch + BIS + State Command) */}
      <section style={{ marginTop: "2.5rem" }}>
        <ComputeLayerChart
          onSelectLayer={(id) => setLayerChoice(id)}
          selectedLayer={layerChoice}
        />
      </section>

      {/* Interactive 5-Step Guided Spine — anchored to ONE stable Working Baseline */}
      <section className="acm2-section-strong" id="findings">
        <p className="acm2-kicker">Structured walkthrough · 2026 Q4–2040 Q4</p>
        <h2 className="acm2-h2">Five steps from compute stock to sectoral capability</h2>
        <p className="acm2-prose" style={{ marginBottom: "2rem" }}>
          Every step below starts from the same <strong>Working Baseline</strong> (end-2026 CTS
          anchor, cohort delivery queues, weak-link CES). Where a step tests a policy or structural
          alternative, only that explicit assumption changes, with the unchanged baseline shown as
          a dashed reference. Outputs are computed live in your browser from tagged{" "}
          <code>observed</code>, <code>estimated</code>, and <code>prior</code> inputs — never
          collapsed into a single national rank.
        </p>

        <div className="acm2-scroll-spine">
          {/* Chapter steps */}
          <div>
            {CHAPTERS.map((ch, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  aria-current={active ? "step" : undefined}
                  className="acm2-chapter-btn"
                  key={ch.id}
                  onClick={() => setChapterIdx(idx)}
                  type="button"
                >
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: active ? "var(--v2-crimson)" : "var(--v2-ink-muted)", letterSpacing: "0.08em" }}>
                    STEP {ch.num} · {ch.stepTag}
                  </span>
                  <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.28rem", marginBottom: active ? "0.55rem" : 0 }}>
                    {ch.title}
                  </h3>
                  {active && (
                    <>
                      <p style={{ margin: "0 0 0.6rem", fontSize: "0.9rem", lineHeight: 1.6, color: "var(--v2-ink-mid)" }}>
                        {ch.body}
                      </p>
                      <p style={{ margin: 0, fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-crimson)" }}>
                        {ch.takeaway}
                      </p>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sticky Live Canvas */}
          <div className="acm2-sticky-panel">
            <div className="acm2-figure-bay" style={{ margin: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.8rem" }}>
                <div>
                  <span className="acm2-fig-num">
                    Working Baseline {isModifiedFromBaseline ? "+ active step delta" : "(unchanged)"} · {PARAMS.version}
                  </span>
                  <h3 className="acm2-fig-title" style={{ fontSize: "1.18rem" }}>
                    {PARAMS.domains[chapter.domain].name}
                  </h3>
                  <p style={{ margin: "0.15rem 0 0", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                    Structure: <strong>{activeControls.deliveryMode === "cohort_queue" ? "Cohort queue" : "Continuous"}</strong> ·{" "}
                    <strong>{activeControls.substitutabilityRegime === "weak_link" ? "Weak-link CES" : "Broad automation"}</strong> ·{" "}
                    Start layer: <strong>{layerRatioLabel}</strong> · US 4× milestone:{" "}
                    <strong>{formatYearMonth(run.milestones.US.cap4x)}</strong>
                    {cap4xDelayMonths !== null && cap4xDelayMonths !== 0 && (
                      <span style={{ color: "var(--v2-crimson)" }}>
                        {" "}({cap4xDelayMonths > 0 ? `+${cap4xDelayMonths}` : cap4xDelayMonths} mo vs. baseline)
                      </span>
                    )}
                  </p>
                </div>
                <Link className="acm2-btn" href={deepLink} style={{ fontSize: "0.7rem", padding: "0.35rem 0.65rem" }}>
                  Edit in workbench ↗
                </Link>
              </div>

              {/* Step 1: Conserved 2027 Q1 allocation bar + live VCAD toggle */}
              {chapterIdx === 0 && (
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

              {/* Step 3: Clean single-toggle substitutability comparison */}
              {chapterIdx === 2 && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem", paddingBottom: "0.6rem", borderBottom: "1px solid var(--v2-rule)" }}>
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
                    {step3Regime === "weak_link" && indCeiling !== null
                      ? `Fixed-physical CES ceiling: ${indCeiling.toFixed(2)}× (σ=${PARAMS.domains.industrial_defense.sigma})`
                      : "Unbounded cognitive substitution + 0.20 reinvestment"}
                  </span>
                </div>
              )}

              {/* Step 5: Explicit disruption & haircut toggles */}
              {chapterIdx === 4 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.1rem", marginBottom: "0.75rem", paddingBottom: "0.6rem", borderBottom: "1px solid var(--v2-rule)", fontSize: "0.75rem" }}>
                  <label style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center", cursor: "pointer" }}>
                    <input
                      checked={step5SevereBis}
                      onChange={(e) => setStep5SevereBis(e.target.checked)}
                      type="checkbox"
                    />
                    Severe BIS cloud cutoff (28.6% vs. 15% CTS App. F)
                  </label>
                  <label style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center", cursor: "pointer" }}>
                    <input
                      checked={step5Pullbacks}
                      onChange={(e) => setStep5Pullbacks(e.target.checked)}
                      type="checkbox"
                    />
                    Recurring compliance pullbacks
                  </label>
                  <label style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center", cursor: "pointer" }}>
                    <input
                      checked={step5ShowHaircut}
                      onChange={(e) => setStep5ShowHaircut(e.target.checked)}
                      type="checkbox"
                    />
                    Show static dependency haircut
                  </label>
                </div>
              )}

              {chapter.view === "trajectory" && (
                <>
                  <TrajectorySvg
                    domain={chapter.domain}
                    height={295}
                    inspectYear={2035}
                    mcBands={null}
                    pinnedRun={isModifiedFromBaseline ? baselineRun : null}
                    run={run}
                    showCutoff={chapterIdx === 4 && step5ShowHaircut}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
                    <span>
                      <span style={{ color: "var(--v2-us)" }}>━━ US</span>{" · "}
                      <span style={{ color: "var(--v2-cn)" }}>╍╍ CN</span>
                      {isModifiedFromBaseline && " · ┄┄ Working Baseline"}
                      {chapterIdx === 4 && step5ShowHaircut && " · ···· Dependency haircut"}
                    </span>
                    <span>
                      2035 Q1 · US {snap2035.actors.US.domains[chapter.domain].capacity.toFixed(0)} vs CN{" "}
                      {snap2035.actors.CN.domains[chapter.domain].capacity.toFixed(0)} (cross:{" "}
                      {formatQuarter(run.crossovers[chapter.domain])})
                    </span>
                  </div>
                </>
              )}

              {chapter.view === "delivery" && (
                <DeliveryBreakdownChart
                  actor="US"
                  domain={chapter.domain}
                  inspectYear={2035}
                  run={run}
                />
              )}

              {chapter.view === "tornado" && (
                <TornadoChart
                  bars={tornadoBars}
                  isRatio
                  metricLabel={`2035 Q1 US:CN ratio (${PARAMS.domains[chapter.domain].shortName})`}
                />
              )}

              {chapter.view === "delta" && (
                <DeltaYChart inspectYear={2035} run={run} />
              )}

              <div style={{ marginTop: "0.9rem", paddingTop: "0.65rem", borderTop: "1px solid var(--v2-rule)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                <span>
                  <EvidenceTag cls="prior" /> Conditional scenario output (not a forecast).
                </span>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <button
                    className="acm2-btn"
                    disabled={chapterIdx === 0}
                    onClick={() => setChapterIdx(Math.max(0, chapterIdx - 1))}
                    style={{ padding: "0.25rem 0.55rem", fontSize: "0.7rem", opacity: chapterIdx === 0 ? 0.4 : 1 }}
                    type="button"
                  >
                    ← Prev
                  </button>
                  <button
                    className="acm2-btn"
                    disabled={chapterIdx === CHAPTERS.length - 1}
                    onClick={() => setChapterIdx(Math.min(CHAPTERS.length - 1, chapterIdx + 1))}
                    style={{ padding: "0.25rem 0.55rem", fontSize: "0.7rem", opacity: chapterIdx === CHAPTERS.length - 1 ? 0.4 : 1 }}
                    type="button"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Macro Accounts & Contestable Value-Capture Hypothesis */}
      <section className="acm2-section">
        <div className="acm2-grid-2" style={{ gap: "2.75rem" }}>
          <div>
            <p className="acm2-kicker">National accounts reality check</p>
            <h2 className="acm2-h2">Why published macro estimates appear to diverge</h2>
            <div className="acm2-prose" style={{ fontSize: "0.98rem" }}>
              <p>
                Headline comparisons frequently place incompatible economic objects on the same scale.{" "}
                <SourceLink label="Acemoglu (2024)" sourceId="acemoglu-2024" /> estimates a 10-year{" "}
                <strong>TFP level</strong> gain below 0.53% (~0.053 pp/yr approximate annualization).
                The <SourceLink label="OECD G7 study" sourceId="oecd-g7-2025" /> reports annual{" "}
                <strong>labor-productivity growth</strong> (0.41–1.28 pp/yr, including capital
                deepening). Neither BEA nor China&apos;s NBS publishes an AI satellite account.
              </p>
              <p>
                Near-term GDP accounting reflects capital buildout (<em>I</em>): the{" "}
                <SourceLink label="Federal Reserve (July 2026)" sourceId="fed-buildout-2026" /> puts
                selected <strong>2026 Q1 SAAR</strong> investment categories at{" "}
                <strong>+1.18 pp gross</strong>, offset by{" "}
                <strong>−0.45 pp adjusted net exports of computers, peripherals &amp; parts</strong>{" "}
                = <strong>+0.73 pp</strong> domestic expenditure contribution — a one-quarter pace,
                not persistent annual TFP. Each metric group is kept separate below.
              </p>
            </div>
            <div style={{ marginTop: "1.25rem" }}>
              <MacroBenchmarkTable
                cnVelocityLiftPct={baseSnap2035.actors.CN.aiVelocityGainPct}
                inspectYearLabel="2035 Q1 · Working Baseline"
                usVelocityLiftPct={baseSnap2035.actors.US.aiVelocityGainPct}
              />
            </div>
          </div>

          <div>
            <p className="acm2-kicker">Contestable rent-capture hypothesis</p>
            <h2 className="acm2-h2">Where margins and bottlenecks currently sit</h2>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--v2-ink-mid)", marginBottom: "1rem" }}>
              Whether foundation-model commoditization shifts long-run rents to foundries, cloud
              platforms, equipment makers, or power grids remains an open empirical question. The
              table below anchors current pricing power on audited FY2025–26 corporate operating
              margins (broad business segments, not AI-only economic rent) alongside countervailing
              erosion forces such as custom ASICs and vendor capacity backstops.
            </p>
            <div className="acm2-desktop-only">
              <table className="acm2-table" style={{ fontSize: "0.78rem" }}>
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>FY2025–26 filed anchor</th>
                    <th>Erosion pressure</th>
                  </tr>
                </thead>
                <tbody>
                  {VALUE_CAPTURE_STACK.map((row) => (
                    <tr key={row.layer}>
                      <td><strong>{row.layer}</strong></td>
                      <td style={{ color: "var(--v2-ink-mid)" }}>{row.anchor}</td>
                      <td style={{ color: "var(--v2-ink-muted)" }}>{row.erosion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="acm2-mobile-only">
              {VALUE_CAPTURE_STACK.map((row) => (
                <div key={row.layer} style={{ borderBottom: "1px solid var(--v2-rule)", padding: "0.65rem 0", fontSize: "0.82rem" }}>
                  <strong>{row.layer}</strong>
                  <p style={{ margin: "0.2rem 0", color: "var(--v2-ink-mid)" }}>{row.anchor}</p>
                  <p style={{ margin: 0, fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>Erosion: {row.erosion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Historical Precedents */}
      <section className="acm2-section">
        <p className="acm2-kicker">Economic &amp; military history</p>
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

      {/* 5 Domain Dossiers */}
      <section className="acm2-section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <p className="acm2-kicker">Empirical domain dossiers</p>
            <h2 className="acm2-h2">Inspect the evidence behind each sector</h2>
          </div>
          <Link className="acm2-src-btn" href="/domains" style={{ fontSize: "0.8rem" }}>
            View all five dossiers →
          </Link>
        </div>

        <div className="acm2-grid-3" style={{ marginTop: "1.35rem" }}>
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
            href="/evidence#missingness"
            style={{
              display: "block",
              textDecoration: "none",
              borderTop: "1px dashed var(--v2-ink-muted)",
              borderBottom: "1px solid var(--v2-rule)",
              padding: "1rem 0",
              background: "var(--v2-ivory)",
              paddingInline: "1rem",
              color: "inherit"
            }}
          >
            <div style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-crimson)" }}>
              COVERAGE AUDIT · {EXTERNAL_SOURCES_COUNT} EXTERNAL SOURCES
            </div>
            <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.35rem" }}>
              Why no single national score?
            </h3>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--v2-ink-mid)", margin: 0 }}>
              Unlike the OECD.AI Index (which covers 38 OECD members without a comparable China
              score), ACM leaves 14 unmeasured quantities marked missing in the evidence register.
            </p>
          </Link>
        </div>
      </section>

      {/* 4 Falsifiable Signposts (2027–2028) */}
      <section className="acm2-section" id="signposts">
        <p className="acm2-kicker">Falsifiability &amp; signposts</p>
        <h2 className="acm2-h2">Four observations by 2028 that would change this model</h2>
        <div className="acm2-grid-2" style={{ marginTop: "1.35rem", gap: "1.5rem 2.25rem" }}>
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
