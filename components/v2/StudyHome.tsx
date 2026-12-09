"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BASELINE_CONTROLS,
  DOMAINS,
  PARAMS,
  PRESETS,
  encodeShareQuery,
  formatQuarter,
  formatYearMonth,
  simulateV2,
  tornadoSensitivity,
  type Controls,
  type DomainId,
  type ViewTab
} from "@/lib/acm-v2/engine";
import {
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
  MacroBenchmarkStrip,
  TornadoChart,
  TrajectorySvg
} from "./TrajectoryCharts";

type Chapter = {
  num: string;
  id: string;
  title: string;
  body: string;
  presetId: string;
  domain: DomainId;
  view: ViewTab;
  showCutoff: boolean;
  takeaway: string;
};

const CHAPTERS: Chapter[] = [
  {
    num: "01",
    id: "allocation",
    title: "Every GPU-hour spent advancing the frontier is an hour not serving industry or safety.",
    body: "Once you pick a compute layer, a state or lab faces a portfolio choice resembling a technology tree. Leading frontier labs spent an estimated 60–80% of compute on inference and 20–40% on R&D in 2026 — and final named training runs were only ~9.6% of OpenAI's 2024 R&D spend. Capping Capabilities R&D at 20% (after Larsen & Dean's VCAD proposal) delays internal capability milestones by roughly 6–8 months while freeing capacity for science, industrial inference, and assurance.",
    presetId: "vcad-pacing-20",
    domain: "software_cyber",
    view: "trajectory",
    showCutoff: false,
    takeaway: "Use the VCAD toggle inside the bar below to watch the US 4× capability date shift."
  },
  {
    num: "02",
    id: "clocks",
    title: "Software and cyber scale fast; heavy manufacturing, power, and clinical trials hit physical floors.",
    body: "In controlled UK AISI cyber ranges, multiplying inference tokens by 10× raised agent progress by up to 59%, and DARPA AIxCC found 86% and patched 68% of planted bugs in 45 minutes on average. By contrast, U.S. 155 mm artillery took 34 months to go from 14,000 to 40,000 rounds/month despite $4.6 billion and 75–90% faster procurement paperwork. Six-part delivery paths separate AI-addressable work from tooling, energetics, verification, and licensing.",
    presetId: "baseline-dec-2026",
    domain: "industrial_defense",
    view: "delivery",
    showCutoff: false,
    takeaway: "Comparing longest serial stage: machine tools, energetics, and site tests dominate paperwork."
  },
  {
    num: "03",
    id: "rivals",
    title: "Under broad automation, compute compounds; under weak-link bottlenecks, industrial base catches up.",
    body: "Earlier prototypes hard-coded a single conclusion by clamping surplus US compute to zero and setting identical CES ceilings across domains. Switching from Weak-Link CES (Author Median) to Broad Automation (GATE-style reinvestment and endogenous floor relaxation) reverses how fast US compute narrows China's industrial manufacturing lead.",
    presetId: "compute-maximalist",
    domain: "industrial_defense",
    view: "trajectory",
    showCutoff: false,
    takeaway: "Click between Author Median, Compute Maximalist, and China AI+ Diffusion inside the workbench."
  },
  {
    num: "04",
    id: "sensitivity",
    title: "Three parameters drive most of the 2035 disagreement.",
    body: "Instead of presenting one line as settled fact, a one-at-a-time P10→P90 sweep ranks which judgments actually move the 2035 US:China ratio. Notice how sensitive outcomes are to China's domestic chip growth, task substitution elasticity (σ), and cross-border spillover lag — all of which carry wide empirical uncertainty.",
    presetId: "baseline-dec-2026",
    domain: "industrial_defense",
    view: "tornado",
    showCutoff: false,
    takeaway: "Hover or inspect the widest bars first — those are the empirical questions worth tracking."
  },
  {
    num: "05",
    id: "shocks",
    title: "Access can drop abruptly — and rapid relative shifts create commitment problems.",
    body: "On June 12, 2026, U.S. export-control rules barred foreign nationals from Claude Fable 5 and Mythos 5; lacking nationality verification, Anthropic suspended access globally for 18 days — temporarily reducing benign research usability. Under Robert Powell's bargaining logic, a sudden anticipated shift in coercive capability can destabilize relations even when both sides gain in absolute welfare.",
    presetId: "decoupled-shock",
    domain: "software_cyber",
    view: "trajectory",
    showCutoff: true,
    takeaway: "Dotted lines show each actor's domestic floor if foreign chips, cloud access, or rare earths are cut."
  }
];

export function StudyHome() {
  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [layerChoice, setLayerChoice] = useState<Controls["computeLayer"]>("company_used");
  const [usRdOverride, setUsRdOverride] = useState<number | null>(null);
  const [vcadOverride, setVcadOverride] = useState<boolean | null>(null);

  const chapter = CHAPTERS[chapterIdx];
  const presetObj = PRESETS.find((p) => p.id === chapter.presetId) ?? PRESETS[0];

  const activeControls: Controls = useMemo(() => {
    const base = { ...(presetObj.controls as Controls) };
    if (chapterIdx === 1 || chapterIdx === 3) {
      base.computeLayer = layerChoice;
    }
    if (usRdOverride !== null) base.usRdShare = usRdOverride;
    if (vcadOverride !== null) base.vcadCapActive = vcadOverride;
    return base;
  }, [presetObj, chapterIdx, layerChoice, usRdOverride, vcadOverride]);

  const run = useMemo(
    () => simulateV2(activeControls, undefined, chapter.presetId),
    [activeControls, chapter.presetId]
  );
  const baselineRun = useMemo(
    () => simulateV2(BASELINE_CONTROLS, undefined, "baseline-dec-2026"),
    []
  );
  const tornadoBars = useMemo(
    () =>
      chapter.view === "tornado"
        ? tornadoSensitivity(activeControls, chapter.domain, 2035, "ratio")
        : [],
    [chapter.view, activeControls, chapter.domain]
  );

  const snap2035 = run.snapshots.find((s) => s.year === 2035)!;
  const deepLink = `/model?${encodeShareQuery({
    presetId: chapter.presetId,
    view: chapter.view,
    domain: chapter.domain,
    actorFocus: "US",
    inspectYear: 2035,
    showMc: true,
    showCutoff: chapter.showCutoff,
    controls: activeControls
  })}`;

  const selectChapter = (idx: number) => {
    setChapterIdx(idx);
    setUsRdOverride(null);
    setVcadOverride(null);
  };

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "3.25rem", paddingBottom: "4rem" }}>
      {/* Editorial Hero — concrete question, zero slogan fluff */}
      <section style={{ maxWidth: "920px" }}>
        <div className="acm2-meta-line" style={{ marginBottom: "1.15rem" }}>
          <span>AI Conversion Model · Edition v2.0</span>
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
          Upstream forecasting models stop inside the AI lab — projecting coding horizons, R&amp;D
          speedups, and model arrival dates. This study models what happens next: how usable
          compute, strategic allocation, physical supply chains, and governance turn model progress
          into economic output, scientific capability, and resilient national power through 2040.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.85rem" }}>
          <Link className="acm2-btn acm2-btn-primary" href="/model">
            Open interactive model →
          </Link>
          <a className="acm2-btn" href="#findings">
            Walk through 5 findings
          </a>
          <Link className="acm2-btn" href="/evidence">
            Inspect 44 primary sources
          </Link>
        </div>
      </section>

      {/* Quiet 3-column summary table of the core distinction (no giant KPI boxes) */}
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
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>01 · Absolute gain (ΔY)</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            Additional output over a matched economy with AI capability frozen at 2025 levels — separated from baseline industrial growth.
          </p>
        </div>
        <div>
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>02 · Lead duration</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            How many quarters a frontier leader holds an advantage before open weights, distillation, or rival investment close the distance.
          </p>
        </div>
        <div>
          <span className="acm2-kicker" style={{ marginBottom: "0.2rem" }}>03 · Cutoff resilience</span>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
            How much usable capacity survives if foreign chips, remote cloud access, or rare-earth inputs are severed in a crisis.
          </p>
        </div>
      </section>

      {/* Figure 1: Four-Layer Compute Waterfall (CTS + Epoch + BIS + State Command) */}
      <section style={{ marginTop: "2.5rem" }}>
        <ComputeLayerChart
          onSelectLayer={(id) => setLayerChoice(id)}
          selectedLayer={layerChoice}
        />
      </section>

      {/* Interactive 5-Step Guided Spine */}
      <section className="acm2-section-strong" id="findings">
        <p className="acm2-kicker">Core argument &amp; live model · 2025–2040</p>
        <h2 className="acm2-h2">Five steps from raw compute to national capability</h2>
        <p className="acm2-prose" style={{ marginBottom: "2rem" }}>
          Select a step on the left to inspect the exact scenario on the right. Every trajectory is
          computed live in your browser from explicit <code>observed</code>, <code>estimated</code>,
          and <code>prior</code> inputs — never averaged into a single national rank.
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
                  onClick={() => selectChapter(idx)}
                  type="button"
                >
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: active ? "var(--v2-crimson)" : "var(--v2-ink-muted)", letterSpacing: "0.08em" }}>
                    STEP {ch.num} · {PRESETS.find((p) => p.id === ch.presetId)?.name.toUpperCase()}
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
                    Live scenario · {presetObj.name} ({presetObj.dated})
                  </span>
                  <h3 className="acm2-fig-title" style={{ fontSize: "1.18rem" }}>
                    {PARAMS.domains[chapter.domain].name}
                  </h3>
                  <p style={{ margin: "0.15rem 0 0", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                    Rival: <strong>{activeControls.rivalModel.replace("_", " ")}</strong> · Start layer:{" "}
                    <strong>{PARAMS.computeLayers[activeControls.computeLayer].headlineRatio}×</strong> · US 4× milestone:{" "}
                    <strong>{formatYearMonth(run.milestones.US.cap4x)}</strong>
                  </p>
                </div>
                <Link className="acm2-btn" href={deepLink} style={{ fontSize: "0.7rem", padding: "0.35rem 0.65rem" }}>
                  Edit in workbench ↗
                </Link>
              </div>

              {chapterIdx === 0 && (
                <AllocationBar
                  actorColor="var(--v2-us)"
                  actorLabel="US compute allocation (interactive)"
                  allocation={run.snapshots[0].actors.US.allocation}
                  compact
                  onChangeRd={(v) => setUsRdOverride(v)}
                  onToggleVcad={() => setVcadOverride(!activeControls.vcadCapActive)}
                  totalUsableB300e={run.snapshots[0].actors.US.usableB300e}
                  vcadCapActive={activeControls.vcadCapActive}
                />
              )}

              {chapter.view === "trajectory" && (
                <>
                  <TrajectorySvg
                    domain={chapter.domain}
                    height={300}
                    inspectYear={2035}
                    mcBands={null}
                    pinnedRun={chapter.presetId !== "baseline-dec-2026" ? baselineRun : null}
                    run={run}
                    showCutoff={chapter.showCutoff}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
                    <span>
                      <span style={{ color: "var(--v2-us)" }}>━━ US</span>{" · "}
                      <span style={{ color: "var(--v2-cn)" }}>╍╍ CN</span>
                      {chapter.presetId !== "baseline-dec-2026" && " · ┄┄ Author Median"}
                      {chapter.showCutoff && " · ···· Cutoff floor"}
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
                  metricLabel={`2035 US:CN ratio (${PARAMS.domains[chapter.domain].shortName})`}
                />
              )}

              {chapter.view === "delta" && (
                <DeltaYChart inspectYear={2035} run={run} />
              )}

              <div style={{ marginTop: "0.9rem", paddingTop: "0.65rem", borderTop: "1px solid var(--v2-rule)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
                <span>
                  <EvidenceTag cls="prior" /> Scenario output (not a forecast).
                </span>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <button
                    className="acm2-btn"
                    disabled={chapterIdx === 0}
                    onClick={() => selectChapter(Math.max(0, chapterIdx - 1))}
                    style={{ padding: "0.25rem 0.55rem", fontSize: "0.7rem", opacity: chapterIdx === 0 ? 0.4 : 1 }}
                    type="button"
                  >
                    ← Prev
                  </button>
                  <button
                    className="acm2-btn"
                    disabled={chapterIdx === CHAPTERS.length - 1}
                    onClick={() => selectChapter(Math.min(CHAPTERS.length - 1, chapterIdx + 1))}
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

      {/* Macro Accounts & Value-Capture Stack */}
      <section className="acm2-section">
        <div className="acm2-grid-2" style={{ gap: "2.75rem" }}>
          <div>
            <p className="acm2-kicker">National accounts reality check</p>
            <h2 className="acm2-h2">Why macro forecasts appear to diverge by 25×</h2>
            <div className="acm2-prose" style={{ fontSize: "0.98rem" }}>
              <p>
                Headlines often compare different economic objects.{" "}
                <SourceLink label="Acemoglu (2024)" sourceId="acemoglu-2024" /> estimates a 10-year
                <strong> TFP level</strong> gain below 0.53% (~0.053 pp/yr). The{" "}
                <SourceLink label="OECD G7 study" sourceId="oecd-g7-2025" /> reports annual{" "}
                <strong>labor-productivity growth</strong> (0.41–1.28 pp/yr, which includes capital
                deepening). Meanwhile, neither BEA nor China&apos;s NBS publishes an AI satellite account.
              </p>
              <p>
                Today&apos;s visible macro bump is mostly capital investment (<em>I</em>): the{" "}
                <SourceLink label="Federal Reserve (July 2026)" sourceId="fed-buildout-2026" /> puts
                selected Q1 2026 capex at <strong>+1.18 pp gross</strong>, offset by{" "}
                <strong>−0.45 pp of imported computer hardware</strong> = <strong>+0.73 pp net</strong>.
                Do not put TFP beside <em>C + I + G + NX</em>.
              </p>
            </div>
            <div style={{ marginTop: "1.25rem" }}>
              <MacroBenchmarkStrip
                cnTfpPp={baselineRun.snapshots[40].actors.CN.annualTfpPp}
                usNetCapexPp={baselineRun.snapshots[40].actors.US.netCapexPp}
                usTfpPp={baselineRun.snapshots[40].actors.US.annualTfpPp}
              />
            </div>
          </div>

          <div>
            <p className="acm2-kicker">Stack rents &amp; leverage</p>
            <h2 className="acm2-h2">Where profits and coercive leverage actually sit</h2>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--v2-ink-mid)", marginBottom: "1rem" }}>
              If foundation models commoditize under open weights and distillation, economic rents
              migrate to the least substitutable layer in the stack — just as PC assembly gave way
              to Intel and Microsoft. Today&apos;s highest observed margins sit upstream in lithography,
              leading-edge foundries, and accelerator design.
            </p>
            <div className="acm2-desktop-only">
              <table className="acm2-table" style={{ fontSize: "0.78rem" }}>
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>2025–26 financial anchor</th>
                    <th>Erosion risk</th>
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
                  <p style={{ margin: 0, fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>Risk: {row.erosion}</p>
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
              COVERAGE AUDIT · OECD-STYLE
            </div>
            <h3 className="acm2-h3" style={{ fontSize: "1.14rem", marginTop: "0.35rem" }}>
              Why no single national score?
            </h3>
            <p style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--v2-ink-mid)", margin: 0 }}>
              Unlike the OECD.AI Index (which excludes China and averages treaty signatures with GPU clusters), ACM keeps 14 missing quantities explicitly unmarked.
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
