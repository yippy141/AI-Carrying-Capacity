"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BASELINE_CONTROLS,
  COMPUTE_LAYERS,
  DOMAINS,
  PARAMS,
  PRESETS,
  RIVAL_MODELS,
  decodeShareQuery,
  encodeShareQuery,
  exportRunCsv,
  formatQuarter,
  formatYearMonth,
  monteCarloBands,
  shadowPrices,
  simulateV2,
  tornadoSensitivity,
  type Actor,
  type ComputeLayerId,
  type Controls,
  type DomainId,
  type RivalModelId,
  type RunResult,
  type ViewTab
} from "@/lib/acm-v2/engine";
import { AllocationBar } from "./AllocationBar";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import {
  DeliveryBreakdownChart,
  DeltaYChart,
  MacroBenchmarkStrip,
  ShadowPriceChart,
  TornadoChart,
  TrajectorySvg
} from "./TrajectoryCharts";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

const RIVAL_LABELS: Record<RivalModelId, { short: string; desc: string }> = {
  bottleneck_ces: {
    short: "Weak-link CES",
    desc: "Distinct sector sigma < 1 and physical qualification floors (Jones & Tonetti)."
  },
  broad_automation: {
    short: "Broad automation",
    desc: "Higher task substitution, output reinvestment, faster floor relaxation (GATE-inspired)."
  },
  cohort_queue: {
    short: "Cohort queue",
    desc: "Age-tracked commissioning buffers; new projects cannot enter service early."
  }
};

export function ModelWorkbench() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initial = useMemo(() => decodeShareQuery(searchParams.toString()), [searchParams]);

  const [presetId, setPresetId] = useState<string>(initial.presetId);
  const [controls, setControls] = useState<Controls>(initial.controls);
  const [view, setView] = useState<ViewTab>(initial.view);
  const [domain, setDomain] = useState<DomainId>(initial.domain);
  const [actorFocus, setActorFocus] = useState<Actor>(initial.actorFocus);
  const [inspectYear, setInspectYear] = useState<number>(initial.inspectYear);
  const [showMc, setShowMc] = useState<boolean>(initial.showMc);
  const [showCutoff, setShowCutoff] = useState<boolean>(initial.showCutoff);
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [tornadoMetric, setTornadoMetric] = useState<"ratio" | "us_delta" | "cn_delta">("ratio");
  const [pinnedRun, setPinnedRun] = useState<RunResult | null>(() =>
    simulateV2(BASELINE_CONTROLS, undefined, "baseline-dec-2026")
  );
  const [copied, setCopied] = useState<boolean>(false);

  // Sync URL query parameters without scroll jump so Back/Forward & reload preserve exact state
  useEffect(() => {
    const qs = encodeShareQuery({
      presetId,
      view,
      domain,
      actorFocus,
      inspectYear,
      showMc,
      showCutoff,
      controls
    });
    const current = window.location.search.replace(/^\?/, "");
    if (qs !== current) {
      router.replace(`/model?${qs}`, { scroll: false });
    }
  }, [presetId, view, domain, actorFocus, inspectYear, showMc, showCutoff, controls, router]);

  const run = useMemo(() => simulateV2(controls, undefined, presetId), [controls, presetId]);
  const unpacedComparison = useMemo(
    () =>
      controls.vcadCapActive
        ? simulateV2({ ...controls, vcadCapActive: false, usRdShare: Math.max(0.34, controls.usRdShare) })
        : null,
    [controls]
  );

  const mc = useMemo(
    () => (showMc && view === "trajectory" ? monteCarloBands(controls, domain, 84, 20261209) : null),
    [showMc, view, controls, domain]
  );

  const tornado = useMemo(
    () =>
      view === "tornado"
        ? tornadoSensitivity(controls, domain, Math.round(inspectYear), tornadoMetric)
        : [],
    [view, controls, domain, inspectYear, tornadoMetric]
  );

  const shadows = useMemo(
    () =>
      view === "shadow"
        ? shadowPrices(controls, actorFocus, domain, inspectYear)
        : [],
    [view, controls, actorFocus, domain, inspectYear]
  );

  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots[40];
  const usD = snap.actors.US.domains[domain];
  const cnD = snap.actors.CN.domains[domain];
  const ratio = usD.capacity / Math.max(1e-6, cnD.capacity);
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const applyPreset = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setControls({ ...(found.controls as Controls) });
  };

  const patch = <K extends keyof Controls>(key: K, value: Controls[K]) => {
    setControls((prev) => ({ ...prev, [key]: value }));
  };

  const copyShareUrl = async () => {
    const qs = encodeShareQuery({
      presetId,
      view,
      domain,
      actorFocus,
      inspectYear,
      showMc,
      showCutoff,
      controls
    });
    const full = `${window.location.origin}/model?${qs}`;
    try {
      await navigator.clipboard.writeText(full);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const downloadFile = (filename: string, text: string, mime: string) => {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pacingDelayMonths =
    unpacedComparison &&
    run.milestones.US.cap4x !== null &&
    unpacedComparison.milestones.US.cap4x !== null
      ? Math.round((run.milestones.US.cap4x - unpacedComparison.milestones.US.cap4x) * 12)
      : null;

  const leadQ = run.leadQuarters2035[domain];
  const leadText =
    leadQ === 0
      ? "Parity in 2035"
      : leadQ > 0
        ? leadQ >= 20
          ? "US >5 yr ahead"
          : `US +${(leadQ / 4).toFixed(1)} yr`
        : leadQ <= -20
          ? "CN >5 yr ahead"
          : `CN +${(Math.abs(leadQ) / 4).toFixed(1)} yr`;

  return (
    <div className="acm2-page" style={{ paddingTop: "1.15rem", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <p className="acm2-kicker" style={{ marginBottom: "0.3rem" }}>Interactive Scenario Model · {PARAMS.version}</p>
          <h1 className="acm2-h1" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.25rem)", maxWidth: "30ch" }}>
            AI Conversion Model Workbench
          </h1>
          <p style={{ margin: "0.28rem 0 0", fontSize: "0.85rem", color: "var(--v2-ink-muted)", maxWidth: "78ch" }}>
            Quarterly simulation (2025–2040). Client-side TypeScript verified against an independent Python mirror to &lt;10⁻⁹.
            Conditional scenario trajectories are <strong>not</strong> empirical forecasts.
          </p>
        </div>
        <div className="acm2-no-print" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            className="acm2-btn"
            onClick={() => setPinnedRun(pinnedRun ? null : run)}
            type="button"
          >
            {pinnedRun ? "Clear baseline pin" : "Pin current run"}
          </button>
          <button
            className="acm2-btn"
            onClick={() => applyPreset("baseline-dec-2026")}
            type="button"
          >
            Reset
          </button>
          <button
            className="acm2-btn acm2-btn-primary"
            onClick={copyShareUrl}
            type="button"
          >
            {copied ? "Share link copied ✓" : "Copy share link"}
          </button>
        </div>
      </div>

      {/* 6 Dated Analyst / Worldview Presets */}
      <div aria-label="Dated scenario presets" className="acm2-preset-strip" role="group">
        {PRESETS.map((p) => (
          <button
            aria-pressed={presetId === p.id}
            className="acm2-preset-btn"
            key={p.id}
            onClick={() => applyPreset(p.id)}
            type="button"
          >
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.65rem", color: "var(--v2-ink-muted)" }}>
              {p.dated}
            </span>
            <strong style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "0.96rem", color: "var(--v2-ink)" }}>
              {p.name}
            </strong>
            <span style={{ fontSize: "0.72rem", lineHeight: 1.3, color: "var(--v2-ink-muted)" }}>
              {p.tagline}
            </span>
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.8rem", color: "var(--v2-ink-mid)", margin: "-0.3rem 0 0.85rem", paddingBottom: "0.55rem", borderBottom: "1px solid var(--v2-rule)" }}>
        <strong>{activePreset.name}</strong> ({activePreset.author}, {activePreset.dated}): {activePreset.rationale}
      </p>

      {/* Main Split: Visualization Canvas (Left) + Instrument Controls (Right) */}
      <div className="acm2-workbench">
        <div style={{ minWidth: 0 }}>
          {/* Domain Selector + Rival Structure Selector */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.45rem", marginBottom: "0.45rem" }}>
            <div aria-label="Output domain" className="acm2-seg" role="group">
              {DOMAINS.map((dId) => (
                <button
                  aria-pressed={domain === dId}
                  key={dId}
                  onClick={() => setDomain(dId)}
                  type="button"
                >
                  {PARAMS.domains[dId].shortName}
                </button>
              ))}
            </div>
            <div aria-label="Structural model rival" className="acm2-seg" role="group">
              {RIVAL_MODELS.map((rm) => (
                <button
                  aria-pressed={controls.rivalModel === rm}
                  key={rm}
                  onClick={() => patch("rivalModel", rm)}
                  title={RIVAL_LABELS[rm].desc}
                  type="button"
                >
                  {RIVAL_LABELS[rm].short}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Distinct Strategic Outcomes + Milestone Readout */}
          <div className="acm2-readout-strip">
            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Absolute ({formatQuarter(snap.year)})</div>
              <div className="acm2-readout-num">
                <span style={{ color: "var(--v2-us)" }}>{usD.capacity >= 1000 ? Math.round(usD.capacity) : usD.capacity.toFixed(0)}</span>
                <span style={{ color: "var(--v2-ink-muted)", margin: "0 0.25rem", fontSize: "1rem" }}>/</span>
                <span style={{ color: "var(--v2-cn)" }}>{cnD.capacity >= 1000 ? Math.round(cnD.capacity) : cnD.capacity.toFixed(0)}</span>
              </div>
              <div className="acm2-readout-sub">
                ΔY vs frozen: US +{usD.deltaY.toFixed(0)} · CN +{cnD.deltaY.toFixed(0)}
              </div>
            </div>

            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Relative ratio &amp; lead</div>
              <div className="acm2-readout-num">{ratio.toFixed(2)}×</div>
              <div className="acm2-readout-sub">
                US:CN · {leadText} · Cross: {formatQuarter(run.crossovers[domain])}
              </div>
            </div>

            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Cutoff-resilient floor</div>
              <div className="acm2-readout-num">
                <span style={{ color: "var(--v2-us)" }}>{usD.cutoffFloor.toFixed(0)}</span>
                <span style={{ color: "var(--v2-ink-muted)", margin: "0 0.25rem", fontSize: "1rem" }}>/</span>
                <span style={{ color: "var(--v2-cn)" }}>{cnD.cutoffFloor.toFixed(0)}</span>
              </div>
              <div className="acm2-readout-sub">
                Survives severed foreign chips, cloud &amp; rare earths
              </div>
            </div>

            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Internal 4× cap. date</div>
              <div className="acm2-readout-num" style={{ fontSize: "1.18rem" }}>
                {formatYearMonth(run.milestones.US.cap4x)}
              </div>
              <div className="acm2-readout-sub">
                {pacingDelayMonths !== null && pacingDelayMonths > 0
                  ? `+${pacingDelayMonths} mo delay vs unpaced`
                  : `CN 4×: ${formatYearMonth(run.milestones.CN.cap4x)}`}
              </div>
            </div>
          </div>

          {/* 5 Analytical Views */}
          <div className="acm2-tabs" role="tablist">
            {(
              [
                ["trajectory", "Trajectories"],
                ["delta", "ΔY vs frozen"],
                ["tornado", "Tornado sensitivity"],
                ["delivery", "Delivery path"],
                ["shadow", "Shadow prices"]
              ] as Array<[ViewTab, string]>
            ).map(([tId, label]) => (
              <button
                aria-selected={view === tId}
                className="acm2-tab"
                key={tId}
                onClick={() => setView(tId)}
                role="tab"
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="acm2-figure-bay" style={{ marginTop: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div>
                <h2 className="acm2-h3" style={{ margin: 0, fontSize: "1.15rem" }}>
                  {PARAMS.domains[domain].name}
                </h2>
                <p style={{ margin: "0.12rem 0 0", fontSize: "0.75rem", color: "var(--v2-ink-muted)" }}>
                  {PARAMS.domains[domain].realWorldAnchor}
                </p>
              </div>
              {view === "trajectory" && (
                <div style={{ display: "flex", gap: "0.65rem", fontSize: "0.74rem", fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                    <input
                      checked={showMc}
                      onChange={(e) => setShowMc(e.target.checked)}
                      type="checkbox"
                    />
                    P10–P90 fan
                  </label>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                    <input
                      checked={showCutoff}
                      onChange={(e) => setShowCutoff(e.target.checked)}
                      type="checkbox"
                    />
                    Cutoff floor
                  </label>
                </div>
              )}
              {view === "tornado" && (
                <div className="acm2-seg" role="group">
                  <button aria-pressed={tornadoMetric === "ratio"} onClick={() => setTornadoMetric("ratio")} type="button">US:CN ratio</button>
                  <button aria-pressed={tornadoMetric === "us_delta"} onClick={() => setTornadoMetric("us_delta")} type="button">US ΔY</button>
                  <button aria-pressed={tornadoMetric === "cn_delta"} onClick={() => setTornadoMetric("cn_delta")} type="button">CN ΔY</button>
                </div>
              )}
              {(view === "delivery" || view === "shadow") && (
                <div className="acm2-seg" role="group">
                  <button aria-pressed={actorFocus === "US"} onClick={() => setActorFocus("US")} type="button">United States</button>
                  <button aria-pressed={actorFocus === "CN"} onClick={() => setActorFocus("CN")} type="button">China</button>
                </div>
              )}
            </div>

            {view === "trajectory" && (
              <>
                <TrajectorySvg
                  domain={domain}
                  inspectYear={inspectYear}
                  mcBands={mc}
                  pinnedRun={pinnedRun}
                  run={run}
                  showCutoff={showCutoff}
                />
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem 1.25rem", marginTop: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
                  <span style={{ color: "var(--v2-us)" }}>━━ US (solid)</span>
                  <span style={{ color: "var(--v2-cn)" }}>╍╍ China (dashed)</span>
                  {pinnedRun && <span>┄┄ Pinned baseline</span>}
                  {showMc && <span>░ P10–P90 / P25–P75 seeded Monte Carlo (n=84)</span>}
                  {showCutoff && <span>···· Domestic cutoff floor</span>}
                </div>
              </>
            )}

            {view === "delta" && <DeltaYChart inspectYear={inspectYear} run={run} />}

            {view === "tornado" && (
              <TornadoChart
                bars={tornado}
                isRatio={tornadoMetric === "ratio"}
                metricLabel={
                  tornadoMetric === "ratio"
                    ? `${Math.round(inspectYear)} US:CN ratio (${PARAMS.domains[domain].shortName})`
                    : `${Math.round(inspectYear)} ${tornadoMetric === "us_delta" ? "US" : "CN"} ΔY`
                }
              />
            )}

            {view === "delivery" && (
              <DeliveryBreakdownChart
                actor={actorFocus}
                domain={domain}
                inspectYear={inspectYear}
                run={run}
              />
            )}

            {view === "shadow" && (
              <ShadowPriceChart
                actor={actorFocus}
                domain={domain}
                inspectYear={inspectYear}
                items={shadows}
              />
            )}

            {/* Inspect Year Rail */}
            <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--v2-rule)" }}>
              <div className="acm2-slider-head">
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
                  Inspect quarter
                </span>
                <span className="acm2-slider-val" style={{ whiteSpace: "normal" }}>
                  {formatQuarter(inspectYear)} · Powell coercive shift rate:{" "}
                  {snap.powellShiftRatePerYr >= 0 ? "+" : ""}
                  {(snap.powellShiftRatePerYr * 100).toFixed(1)}%/yr
                </span>
              </div>
              <input
                aria-label="Inspect simulation quarter"
                className="acm2-range"
                max={2040}
                min={2025}
                onChange={(e) => setInspectYear(Number(e.target.value))}
                step={0.25}
                type="range"
                value={inspectYear}
              />
            </div>
          </div>

          {/* Dual Strategic Compute Allocation Bars */}
          <div className="acm2-figure" style={{ marginTop: "1.5rem" }}>
            <div className="acm2-fig-head">
              <div>
                <span className="acm2-fig-num">Compute allocation (100% conserved)</span>
                <h3 className="acm2-fig-title" style={{ fontSize: "1.18rem" }}>
                  Drag Capabilities R&amp;D vs. downstream inference and safety.
                </h3>
                <p className="acm2-fig-sub">
                  A GPU-hour spent on frontier R&amp;D cannot simultaneously serve industry, biology, or assurance.
                  Note: final named training runs were only ~9.6% of OpenAI&apos;s 2024 R&amp;D spend; experiments dominate.
                </p>
              </div>
              <EvidenceTag cls="prior" />
            </div>

            <AllocationBar
              actorColor="var(--v2-us)"
              actorLabel="United States fleet"
              allocation={run.snapshots[0].actors.US.allocation}
              onChangeCyber={(v) => patch("usCyberShare", v)}
              onChangeIndustrial={(v) => patch("usIndustrialShare", v)}
              onChangeRd={(v) => patch("usRdShare", v)}
              onChangeScience={(v) => patch("usScienceShare", v)}
              onToggleVcad={() => patch("vcadCapActive", !controls.vcadCapActive)}
              totalUsableB300e={run.snapshots[0].actors.US.usableB300e}
              vcadCapActive={controls.vcadCapActive}
            />

            <AllocationBar
              actorColor="var(--v2-cn)"
              actorLabel="China fleet"
              allocation={run.snapshots[0].actors.CN.allocation}
              compact
              onChangeRd={(v) => patch("cnRdShare", v)}
              totalUsableB300e={run.snapshots[0].actors.CN.usableB300e}
            />
          </div>

          {/* National Accounts Reality Check: Separate Expenditure I vs Production TFP */}
          <div className="acm2-figure" style={{ marginTop: "1.5rem" }}>
            <div className="acm2-fig-head">
              <div>
                <span className="acm2-fig-num">Macro benchmark comparator ({formatQuarter(snap.year)})</span>
                <h3 className="acm2-fig-title" style={{ fontSize: "1.15rem" }}>
                  Do not mix capex buildout (<em>I</em>) with productivity growth (<em>TFP</em>).
                </h3>
                <p className="acm2-fig-sub">
                  Expenditure buildout now: US gross capex <strong>+{snap.actors.US.grossCapexPp.toFixed(2)} pp</strong> minus{" "}
                  <strong>{snap.actors.US.importOffsetPp.toFixed(2)} pp</strong> imported chips ={" "}
                  <strong>+{snap.actors.US.netCapexPp.toFixed(2)} pp net <em>I</em></strong>. Production-side TFP sits separately below.
                </p>
              </div>
            </div>
            <MacroBenchmarkStrip
              cnTfpPp={snap.actors.CN.annualTfpPp}
              usNetCapexPp={snap.actors.US.netCapexPp}
              usTfpPp={snap.actors.US.annualTfpPp}
            />
          </div>

          {/* Accessible Data Table + Export */}
          <details style={{ marginTop: "1.25rem", borderTop: "1px solid var(--v2-rule)", paddingTop: "0.75rem" }}>
            <summary>Inspect raw numeric table &amp; export (CSV / JSON)</summary>
            <div style={{ display: "flex", gap: "0.6rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
              <button
                className="acm2-btn"
                onClick={() => downloadFile(`acm-v2-${presetId}.csv`, exportRunCsv(run), "text/csv")}
                type="button"
              >
                Download CSV
              </button>
              <button
                className="acm2-btn"
                onClick={() =>
                  downloadFile(
                    `acm-v2-${presetId}.json`,
                    JSON.stringify({ version: run.version, presetId, controls, milestones: run.milestones, crossovers: run.crossovers }, null, 2),
                    "application/json"
                  )
                }
                type="button"
              >
                Download run JSON
              </button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="acm2-table" style={{ fontSize: "0.76rem" }}>
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>US stock</th>
                    <th>US ΔY</th>
                    <th>US B300e (M)</th>
                    <th>CN stock</th>
                    <th>CN ΔY</th>
                    <th>CN B300e (M)</th>
                    <th>US:CN</th>
                  </tr>
                </thead>
                <tbody>
                  {run.snapshots
                    .filter((s) => Number.isInteger(s.year))
                    .map((s) => {
                      const u = s.actors.US.domains[domain];
                      const c = s.actors.CN.domains[domain];
                      return (
                        <tr key={s.year}>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.year}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{u.capacity.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>+{u.deltaY.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.actors.US.usableB300e.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{c.capacity.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>+{c.deltaY.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.actors.CN.usableB300e.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{(u.capacity / Math.max(1e-6, c.capacity)).toFixed(2)}×</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </details>
        </div>

        {/* Right Column: Calibrated Parameter Rail */}
        <aside
          aria-label="Model assumptions"
          className="acm2-figure-bay acm2-no-print"
          style={{ marginTop: 0, position: "sticky", top: "4.4rem" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.65rem" }}>
            <h2 className="acm2-h3" style={{ fontSize: "1.1rem", margin: 0 }}>Assumptions</h2>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
              {RIVAL_LABELS[controls.rivalModel].short}
            </span>
          </div>

          {/* Layer Denominator */}
          <div style={{ paddingBottom: "0.85rem", borderBottom: "1px solid var(--v2-rule)", marginBottom: "0.4rem" }}>
            <label
              htmlFor="layer-select"
              style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.35rem" }}
            >
              <span>Starting compute layer</span>
              <EvidenceTag cls={PARAMS.computeLayers[controls.computeLayer].evidenceClass as EvidenceClass} />
            </label>
            <select
              id="layer-select"
              onChange={(e) => patch("computeLayer", e.target.value as ComputeLayerId)}
              style={{
                width: "100%",
                padding: "0.45rem 0.55rem",
                background: "var(--v2-paper)",
                border: "1px solid var(--v2-rule-strong)",
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: "0.76rem",
                color: "var(--v2-ink)"
              }}
              value={controls.computeLayer}
            >
              {COMPUTE_LAYERS.map((id) => {
                const l = PARAMS.computeLayers[id];
                return (
                  <option key={id} value={id}>
                    {l.headlineRatio}× · {l.shortLabel} ({l.usValue}M vs {l.cnValue}M)
                  </option>
                );
              })}
            </select>
          </div>

          {/* Core Sliders */}
          <ParamSlider
            cls="prior"
            label="Spillover lag (open weights / distillation)"
            max={30}
            min={0}
            onChange={(v) => patch("diffusionLagMonths", v)}
            pNote="P10: 1 mo · P90: 24 mo"
            sourceId="deepseek-r1-2025"
            step={1}
            unit="mo"
            value={controls.diffusionLagMonths}
          />
          <ParamSlider
            cls="prior"
            label="Upstream AI R&D feedback"
            max={1.4}
            min={0}
            onChange={(v) => patch("aiRdFeedback", v)}
            pNote="P10: 0.10 · P90: 1.15"
            sourceId="aifm-2026"
            step={0.05}
            unit="×"
            value={controls.aiRdFeedback}
          />
          <ParamSlider
            cls="prior"
            label="Task substitution elasticity (σ scale)"
            max={1.55}
            min={0.6}
            onChange={(v) => patch("sigmaScale", v)}
            pNote="P10: 0.70 · P90: 1.45"
            sourceId="jones-tonetti-2026"
            step={0.02}
            unit="×"
            value={controls.sigmaScale}
          />
          <ParamSlider
            cls="prior"
            label="Physical-floor relaxation"
            max={0.8}
            min={0}
            onChange={(v) => patch("floorRelaxation", v)}
            pNote="0 = static 2026 floors"
            sourceId="acm-dr-domains-2026"
            step={0.02}
            unit=""
            value={controls.floorRelaxation}
          />
          <ParamSlider
            cls="prior"
            label="US firm power & permitting reform"
            max={1}
            min={0}
            onChange={(v) => patch("usGridReform", v)}
            pNote="Transformers / FERC queues"
            sourceId="nerc-2026-largeload"
            step={0.05}
            unit=""
            value={controls.usGridReform}
          />
          <ParamSlider
            cls="estimated"
            label="China domestic chip growth"
            max={0.5}
            min={0.1}
            onChange={(v) => patch("cnDomesticChipRate", v)}
            pNote="P10: 12% · P90: 44%/yr"
            sourceId="epoch-chips-2026"
            step={0.01}
            unit="log/yr"
            value={controls.cnDomesticChipRate}
          />

          {/* Policy & Shock Checkboxes */}
          <div style={{ padding: "0.75rem 0", borderTop: "1px solid var(--v2-rule)", borderBottom: "1px solid var(--v2-rule)", display: "flex", flexDirection: "column", gap: "0.48rem", fontSize: "0.79rem" }}>
            <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer" }}>
              <input
                checked={controls.bisRemoteRuleActive}
                onChange={(e) => patch("bisRemoteRuleActive", e.target.checked)}
                type="checkbox"
              />
              <span>BIS remote-access rule (post-17 Feb 2027)</span>
            </label>
            <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer" }}>
              <input
                checked={controls.bypassEnabled}
                onChange={(e) => patch("bypassEnabled", e.target.checked)}
                type="checkbox"
              />
              <span>Rare-earth-free substitute bypass (MagNex / FeN route)</span>
            </label>
            <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer" }}>
              <input
                checked={controls.dualUseShockMode}
                onChange={(e) => patch("dualUseShockMode", e.target.checked)}
                type="checkbox"
              />
              <span>Recurring dual-use pullbacks (Fable 5 style shock)</span>
            </label>
          </div>

          {/* Advanced Parameters Toggle */}
          <button
            className="acm2-src-btn"
            onClick={() => setAdvancedOpen((v) => !v)}
            style={{ marginTop: "0.75rem", fontSize: "0.74rem" }}
            type="button"
          >
            {advancedOpen ? "▾ Hide advanced parameters (5)" : "▸ Show advanced parameters (5)"}
          </button>

          {advancedOpen && (
            <div style={{ marginTop: "0.4rem" }}>
              <ParamSlider
                cls="prior"
                label="Spillover quality ceiling"
                max={0.98}
                min={0.3}
                onChange={(v) => patch("spilloverShare", v)}
                pNote="P10: 0.45 · P90: 0.96"
                sourceId="rand-weights-2024"
                step={0.02}
                unit=""
                value={controls.spilloverShare}
              />
              <ParamSlider
                cls="prior"
                label="R&D compute share (α)"
                max={0.7}
                min={0.3}
                onChange={(v) => patch("rdComputeShareAlpha", v)}
                pNote="Larsen & Dean: 0.4–0.6"
                sourceId="larsen-dean-2026"
                step={0.02}
                unit=""
                value={controls.rdComputeShareAlpha}
              />
              <ParamSlider
                cls="prior"
                label="US local permitting / backlash drag"
                max={0.75}
                min={0}
                onChange={(v) => patch("usBacklashFriction", v)}
                pNote="Loudoun / Pew attitude"
                sourceId="pew-2025-ai"
                step={0.02}
                unit=""
                value={controls.usBacklashFriction}
              />
              <ParamSlider
                cls="estimated"
                label="China cluster utilization catch-up"
                max={0.95}
                min={0}
                onChange={(v) => patch("cnUtilizationCatchup", v)}
                pNote="CAICT ~30% to >75% racks"
                sourceId="caict-2026-bluebook"
                step={0.05}
                unit=""
                value={controls.cnUtilizationCatchup}
              />
              <ParamSlider
                cls="prior"
                label="Output-to-compute reinvestment"
                max={0.35}
                min={0}
                onChange={(v) => patch("reinvestmentRate", v)}
                pNote="GATE feedback strength"
                sourceId="epoch-gate-2025"
                step={0.02}
                unit=""
                value={controls.reinvestmentRate}
              />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function ParamSlider({
  label,
  value,
  min,
  max,
  step,
  unit,
  pNote,
  cls,
  sourceId,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  pNote: string;
  cls: EvidenceClass;
  sourceId: string;
  onChange: (v: number) => void;
}) {
  const formatted = step >= 1 ? `${Math.round(value)} ${unit}`.trim() : `${value.toFixed(2)} ${unit}`.trim();
  return (
    <div className="acm2-slider-row">
      <div className="acm2-slider-head">
        <span style={{ color: "var(--v2-ink)", fontWeight: 500, fontSize: "0.78rem" }}>{label}</span>
        <span className="acm2-slider-val">{formatted}</span>
      </div>
      <input
        aria-label={label}
        className="acm2-range"
        max={max}
        min={min}
        onChange={(e) => onChange(Number(e.target.value))}
        step={step}
        type="range"
        value={value}
      />
      <div className="acm2-slider-note">
        <span>{pNote}</span>
        <span style={{ display: "inline-flex", gap: "0.35rem", alignItems: "center" }}>
          <EvidenceTag cls={cls} />
          <SourceLink label="src" sourceId={sourceId} />
        </span>
      </div>
    </div>
  );
}
