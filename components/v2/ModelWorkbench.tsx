"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BASELINE_CONTROLS,
  DELIVERY_MODES,
  DOMAINS,
  PARAMS,
  PRESETS,
  RUNNABLE_LAYERS,
  SUBSTITUTABILITY_REGIMES,
  cesFixedPhysicalCeiling,
  computeCatchUpAtYear,
  computeStateCommandMetrics,
  decodeShareQuery,
  encodeShareQuery,
  exportRunCsv,
  formatQuarter,
  formatSigned,
  formatYearMonth,
  inputSensitivities,
  monteCarloBands,
  simulateV2,
  tornadoSensitivity,
  type Actor,
  type Controls,
  type DeliveryMode,
  type DomainId,
  type RunResult,
  type RunnableLayerId,
  type SubstitutabilityRegime,
  type TornadoMetric,
  type ViewTab
} from "@/lib/acm-v2/engine";
import { AllocationBar } from "./AllocationBar";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import {
  DeliveryBreakdownChart,
  DeltaYChart,
  InputSensitivityChart,
  MacroBenchmarkTable,
  TornadoChart,
  TrajectorySvg
} from "./TrajectoryCharts";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

const DELIVERY_LABELS: Record<DeliveryMode, { short: string; desc: string }> = {
  cohort_queue: {
    short: "Cohort queue",
    desc: "Default: age-tracked commissioning buffers prevent new projects from entering service before physical lead times finish."
  },
  continuous_flow: {
    short: "Continuous flow",
    desc: "Exponential WIP drain; faster short-run responsiveness than discrete cohort queues."
  }
};

const REGIME_LABELS: Record<SubstitutabilityRegime, { short: string; desc: string }> = {
  weak_link: {
    short: "Weak-link CES",
    desc: "Distinct sector sigma < 1 and physical qualification floors (Jones & Tonetti)."
  },
  broad_automation: {
    short: "Broad automation",
    desc: "High task substitutability (sigma > 1), endogenous floor relaxation (clock-locked stages remain bound)."
  }
};

const VIEW_TABS: Array<[ViewTab, string]> = [
  ["trajectory", "Trajectories"],
  ["delta", "ΔY vs frozen"],
  ["tornado", "Tornado sensitivity"],
  ["delivery", "Delivery path"],
  ["sensitivity", "Input sensitivity"]
];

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
  const [tornadoMetric, setTornadoMetric] = useState<TornadoMetric>(initial.tornadoMetric);
  const [pinnedPresetId, setPinnedPresetId] = useState<string | null>(initial.pinnedPresetId);
  const [customPinnedRun, setCustomPinnedRun] = useState<RunResult | null>(null);
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [mobileAssumptionsOpen, setMobileAssumptionsOpen] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const [fallbackUrl, setFallbackUrl] = useState<string>("");

  const pinnedRun = useMemo(() => {
    if (customPinnedRun) return customPinnedRun;
    if (!pinnedPresetId) return null;
    const found = PRESETS.find((p) => p.id === pinnedPresetId);
    if (!found) return null;
    return simulateV2(found.controls as Controls, undefined, found.id);
  }, [customPinnedRun, pinnedPresetId]);

  // Sync full reading state into URL query string without scroll jump
  useEffect(() => {
    const qs = encodeShareQuery({
      presetId,
      view,
      domain,
      actorFocus,
      inspectYear,
      showMc,
      showCutoff,
      tornadoMetric,
      pinnedPresetId,
      controls
    });
    const current = window.location.search.replace(/^\?/, "");
    if (qs !== current) {
      router.replace(`/model?${qs}`, { scroll: false });
    }
  }, [
    presetId,
    view,
    domain,
    actorFocus,
    inspectYear,
    showMc,
    showCutoff,
    tornadoMetric,
    pinnedPresetId,
    controls,
    router
  ]);

  const run = useMemo(() => simulateV2(controls, undefined, presetId), [controls, presetId]);
  const unpacedComparison = useMemo(
    () =>
      controls.vcadCapActive
        ? simulateV2({ ...controls, vcadCapActive: false })
        : null,
    [controls]
  );

  const mc = useMemo(
    () => (showMc && view === "trajectory" ? monteCarloBands(controls, domain, 96, 20261209) : null),
    [showMc, view, controls, domain]
  );

  // Exact inspected quarter (no Math.round!)
  const tornado = useMemo(
    () =>
      view === "tornado"
        ? tornadoSensitivity(controls, domain, inspectYear, tornadoMetric)
        : [],
    [view, controls, domain, inspectYear, tornadoMetric]
  );

  const sensitivities = useMemo(
    () =>
      view === "sensitivity"
        ? inputSensitivities(controls, actorFocus, domain, inspectYear)
        : [],
    [view, controls, actorFocus, domain, inspectYear]
  );

  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];
  const usD = snap.actors.US.domains[domain];
  const cnD = snap.actors.CN.domains[domain];
  const ratio = usD.capacity / Math.max(1e-6, cnD.capacity);
  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const scMetrics = computeStateCommandMetrics();

  const catchUp = useMemo(
    () => computeCatchUpAtYear(run.snapshots, domain, snap.year),
    [run.snapshots, domain, snap.year]
  );
  const catchUpText =
    catchUp.leader === "TIE"
      ? "Parity"
      : catchUp.quarters === null
        ? `${catchUp.leader} level not reached by 2040`
        : `${catchUp.leader} +${(catchUp.quarters / 4).toFixed(1)} yr`;

  const applyPreset = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setControls({ ...(found.controls as Controls) });
  };

  const patch = <K extends keyof Controls>(key: K, value: Controls[K]) => {
    setControls((prev) => ({ ...prev, [key]: value }));
  };

  const togglePin = () => {
    if (pinnedRun) {
      setPinnedPresetId(null);
      setCustomPinnedRun(null);
      return;
    }
    // Check if active controls match the selected preset cleanly so URL sharing preserves the pin
    const presetControls = activePreset.controls as Controls;
    const isExactPreset = (Object.keys(BASELINE_CONTROLS) as Array<keyof Controls>).every(
      (k) => controls[k] === presetControls[k]
    );
    if (isExactPreset) {
      setPinnedPresetId(presetId);
      setCustomPinnedRun(null);
    } else {
      setPinnedPresetId("baseline-dec-2026");
      setCustomPinnedRun(run);
    }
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
      tornadoMetric,
      pinnedPresetId,
      controls
    });
    const full = `${window.location.origin}/model?${qs}`;
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(full);
      setFallbackUrl("");
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2400);
    } catch {
      setFallbackUrl(full);
      setCopyStatus("fallback");
    }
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

  // 2027 Q1 snapshot shows both VCAD cap (2027 Q1+) and post-BIS compute cleanly inside AllocationBar
  const allocSnap = run.snapshots[1] ?? run.snapshots[0];
  const domainMeta = PARAMS.domains[domain];
  // Single source of truth: read sigmaUsed directly from the live simulation snapshot (never recomputed in UI!)
  const liveSigma = usD.sigmaUsed;
  const fixedPhysCeiling = cesFixedPhysicalCeiling(domainMeta.alpha, liveSigma);

  return (
    <div className="acm2-page" style={{ paddingTop: "1.15rem", paddingBottom: "4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <p className="acm2-kicker" style={{ marginBottom: "0.3rem" }}>Interactive Scenario Model · {PARAMS.version}</p>
          <h1 className="acm2-h1" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.25rem)", maxWidth: "30ch" }}>
            AI Conversion Model Workbench
          </h1>
          <p style={{ margin: "0.28rem 0 0", fontSize: "0.85rem", color: "var(--v2-ink-muted)", maxWidth: "78ch" }}>
            Quarterly simulation (2026 Q4–2040 Q4), anchored to CTS end-2026 compute data. Client-side
            TypeScript verified against an independent Python mirror to &lt;10⁻⁹. Conditional scenario
            outputs are <strong>not</strong> empirical forecasts.
          </p>
        </div>
        <div className="acm2-no-print" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button className="acm2-btn" onClick={togglePin} type="button">
            {pinnedRun ? "Clear pinned run" : "Pin current run"}
          </button>
          <button
            className="acm2-btn"
            onClick={() => {
              applyPreset("baseline-dec-2026");
              setPinnedPresetId(null);
              setCustomPinnedRun(null);
            }}
            type="button"
          >
            Reset
          </button>
          <button
            className="acm2-btn acm2-btn-primary"
            onClick={copyShareUrl}
            type="button"
          >
            {copyStatus === "copied" ? "Share link copied ✓" : "Copy share link"}
          </button>
        </div>
      </div>

      {/* Explicit fallback copy input when browser blocks clipboard access */}
      {copyStatus === "fallback" && fallbackUrl && (
        <div style={{ marginTop: "0.65rem", padding: "0.55rem 0.75rem", background: "var(--v2-ivory)", border: "1px solid var(--v2-rule-strong)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem", fontSize: "0.75rem" }}>
          <label htmlFor="share-url-fallback" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink-mid)" }}>
            Clipboard restricted — select &amp; copy URL:
          </label>
          <input
            id="share-url-fallback"
            onFocus={(e) => e.currentTarget.select()}
            readOnly
            style={{ flex: "1 1 260px", padding: "0.3rem 0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", background: "var(--v2-paper)", border: "1px solid var(--v2-rule)" }}
            type="text"
            value={fallbackUrl}
          />
          <button className="acm2-btn" onClick={() => setCopyStatus("idle")} style={{ padding: "0.22rem 0.55rem", fontSize: "0.68rem" }} type="button">
            Dismiss
          </button>
        </div>
      )}

      {/* 6 Dated Scenario Presets */}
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

      {/* Main Split: Visualization Canvas (Left) + Assumptions Rail (Right) */}
      <div className="acm2-workbench">
        <div style={{ minWidth: 0 }}>
          {/* Domain Selector + Orthogonal Structural Model Switches */}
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
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              <div aria-label="Delivery timing model" className="acm2-seg" role="group">
                {DELIVERY_MODES.map((dm) => (
                  <button
                    aria-pressed={controls.deliveryMode === dm}
                    key={dm}
                    onClick={() => patch("deliveryMode", dm)}
                    title={DELIVERY_LABELS[dm].desc}
                    type="button"
                  >
                    {DELIVERY_LABELS[dm].short}
                  </button>
                ))}
              </div>
              <div aria-label="Task substitutability regime" className="acm2-seg" role="group">
                {SUBSTITUTABILITY_REGIMES.map((sr) => (
                  <button
                    aria-pressed={controls.substitutabilityRegime === sr}
                    key={sr}
                    onClick={() => patch("substitutabilityRegime", sr)}
                    title={REGIME_LABELS[sr].desc}
                    type="button"
                  >
                    {REGIME_LABELS[sr].short}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Transparent Strategic Readouts */}
          <div className="acm2-readout-strip">
            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">
                {!controls.equalStartingPriors && controls.asymmetricOpeningLevels
                  ? `Stylized index (${formatQuarter(snap.year)})`
                  : `Indexed growth (${formatQuarter(snap.year)})`}
              </div>
              <div className="acm2-readout-num">
                <span style={{ color: "var(--v2-us)" }}>{usD.capacity >= 1000 ? Math.round(usD.capacity) : usD.capacity.toFixed(0)}</span>
                <span style={{ color: "var(--v2-ink-muted)", margin: "0 0.25rem", fontSize: "1rem" }}>/</span>
                <span style={{ color: "var(--v2-cn)" }}>{cnD.capacity >= 1000 ? Math.round(cnD.capacity) : cnD.capacity.toFixed(0)}</span>
              </div>
              <div className="acm2-readout-sub">
                ΔY vs frozen: US {formatSigned(usD.deltaY, 0)} · CN {formatSigned(cnD.deltaY, 0)}
              </div>
            </div>

            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Ratio, cross &amp; catch-up</div>
              <div className="acm2-readout-num">{ratio.toFixed(2)}×</div>
              <div className="acm2-readout-sub">
                Cross: {formatQuarter(run.crossovers[domain])} · Catch-up: {catchUpText}
              </div>
            </div>

            <div className="acm2-readout-cell">
              <div className="acm2-readout-label">Supply-cutoff capacity</div>
              <div className="acm2-readout-num">
                <span style={{ color: "var(--v2-us)" }}>{usD.cutoffHaircut.toFixed(0)}</span>
                <span style={{ color: "var(--v2-ink-muted)", margin: "0 0.25rem", fontSize: "1rem" }}>/</span>
                <span style={{ color: "var(--v2-cn)" }}>{cnD.cutoffHaircut.toFixed(0)}</span>
              </div>
              <div className="acm2-readout-sub">
                Estimated capacity retained if foreign chips, cloud &amp; rare earths are cut off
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
                  : run.milestones.US.capHitYear !== null
                    ? `US ceiling hit ${formatYearMonth(run.milestones.US.capHitYear)}`
                    : `CN 4×: ${formatYearMonth(run.milestones.CN.cap4x)}`}
              </div>
            </div>
          </div>

          {/* 5 Analytical Views with Full ARIA tablist/tabpanel Semantics */}
          <div aria-label="Analytical views" className="acm2-tabs" role="tablist">
            {VIEW_TABS.map(([tId, label]) => (
              <button
                aria-controls={`acm2-panel-${tId}`}
                aria-selected={view === tId}
                className="acm2-tab"
                id={`acm2-tab-${tId}`}
                key={tId}
                onClick={() => setView(tId)}
                role="tab"
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <div
            aria-labelledby={`acm2-tab-${view}`}
            className="acm2-figure-bay"
            id={`acm2-panel-${view}`}
            role="tabpanel"
            style={{ marginTop: 0 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div>
                <h2 className="acm2-h3" style={{ margin: 0, fontSize: "1.15rem" }}>
                  {domainMeta.name}
                </h2>
                <p style={{ margin: "0.12rem 0 0", fontSize: "0.75rem", color: "var(--v2-ink-muted)" }}>
                  {domainMeta.realWorldAnchor}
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
                    Sensitivity band
                  </label>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                    <input
                      checked={showCutoff}
                      onChange={(e) => setShowCutoff(e.target.checked)}
                      type="checkbox"
                    />
                    Supply-cutoff line
                  </label>
                </div>
              )}
              {view === "tornado" && (
                <div aria-label="Tornado outcome metric" className="acm2-seg" role="group">
                  <button aria-pressed={tornadoMetric === "ratio"} onClick={() => setTornadoMetric("ratio")} type="button">US:CN ratio</button>
                  <button aria-pressed={tornadoMetric === "us_delta"} onClick={() => setTornadoMetric("us_delta")} type="button">US ΔY</button>
                  <button aria-pressed={tornadoMetric === "cn_delta"} onClick={() => setTornadoMetric("cn_delta")} type="button">CN ΔY</button>
                </div>
              )}
              {(view === "delivery" || view === "sensitivity") && (
                <div aria-label="Actor focus" className="acm2-seg" role="group">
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
                  {pinnedRun && <span>┄┄ Pinned comparison</span>}
                  {showMc && (
                    <span>
                      ░ Parameter sensitivity band (n=96 independent draws — not calibrated
                      probabilities) + 2040 4-structure whiskers
                    </span>
                  )}
                  {showCutoff && <span>···· Supply-cutoff capacity</span>}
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
                    ? `${formatQuarter(inspectYear)} US:CN ratio (${domainMeta.shortName})`
                    : `${formatQuarter(inspectYear)} ${tornadoMetric === "us_delta" ? "US" : "CN"} ΔY`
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

            {view === "sensitivity" && (
              <InputSensitivityChart
                actor={actorFocus}
                domain={domain}
                inspectYear={inspectYear}
                items={sensitivities}
              />
            )}

            {/* Inspect Quarter Rail (2026 Q4 -> 2040 Q4) */}
            <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--v2-rule)" }}>
              <div className="acm2-slider-head">
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
                  Inspect quarter
                </span>
                <span className="acm2-slider-val" style={{ whiteSpace: "normal" }}>
                  {formatQuarter(snap.year)} · Annualized relative shift:{" "}
                  {formatSigned(usD.logRatioShiftPerYr * 100, 1)} log pts/yr
                  {snap.actors.US.idleChipB300e > 0.05 && (
                    <span style={{ color: "var(--v2-crimson)", marginLeft: "0.5rem" }}>
                      · US power-capped ({snap.actors.US.idleChipB300e.toFixed(1)}M B300e idle)
                    </span>
                  )}
                </span>
              </div>
              <input
                aria-label="Inspect simulation quarter"
                className="acm2-range"
                max={PARAMS.endYear}
                min={PARAMS.startYear}
                onChange={(e) => setInspectYear(Number(e.target.value))}
                step={0.25}
                type="range"
                value={inspectYear}
              />
            </div>
          </div>

          {/* Symmetric Dual Strategic Compute Allocation Bars (100% conserved per actor) */}
          <div className="acm2-figure" style={{ marginTop: "1.5rem" }}>
            <div className="acm2-fig-head">
              <div>
                <span className="acm2-fig-num">Compute allocation (100% conserved across all 5 domains + R&amp;D + assurance)</span>
                <h2 className="acm2-fig-title" style={{ fontSize: "1.18rem" }}>
                  Allocate Capabilities R&amp;D vs. science, industry, cyber, and assurance.
                </h2>
                <p className="acm2-fig-sub">
                  Every GPU-hour is strictly conserved per quarter: domain inference shares, frontier
                  R&amp;D, and safety assurance always sum to 100% of usable compute. Final named
                  training runs were ~9.6% of OpenAI&apos;s 2024 R&amp;D compute spending (Epoch AI).
                </p>
              </div>
              <EvidenceTag cls="prior" />
            </div>

            <AllocationBar
              actorColor="var(--v2-us)"
              actorLabel="United States fleet"
              allocation={allocSnap.actors.US.allocation}
              onChangeCyber={(v) => patch("usCyberShare", v)}
              onChangeIndustrial={(v) => patch("usIndustrialShare", v)}
              onChangeRd={(v) => patch("usRdShare", v)}
              onChangeScience={(v) => patch("usScienceShare", v)}
              onToggleVcad={() => patch("vcadCapActive", !controls.vcadCapActive)}
              periodLabel={formatQuarter(allocSnap.year)}
              totalUsableB300e={allocSnap.actors.US.usableB300e}
              vcadCapActive={controls.vcadCapActive}
            />

            <AllocationBar
              actorColor="var(--v2-cn)"
              actorLabel="China fleet"
              allocation={allocSnap.actors.CN.allocation}
              onChangeCyber={(v) => patch("cnCyberShare", v)}
              onChangeIndustrial={(v) => patch("cnIndustrialShare", v)}
              onChangeRd={(v) => patch("cnRdShare", v)}
              onChangeScience={(v) => patch("cnScienceShare", v)}
              periodLabel={formatQuarter(allocSnap.year)}
              totalUsableB300e={allocSnap.actors.CN.usableB300e}
            />
          </div>

          {/* Grouped Macroeconomic Comparators (Incompatible Objects Kept Separate) */}
          <div className="acm2-figure" style={{ marginTop: "1.5rem" }}>
            <div className="acm2-fig-head">
              <div>
                <span className="acm2-fig-num">External macro comparators (context only)</span>
                <h2 className="acm2-fig-title" style={{ fontSize: "1.15rem" }}>
                  Keep TFP, labor productivity, GDP scenarios, and quarterly capex separate.
                </h2>
                <p className="acm2-fig-sub">
                  Published macroeconomic studies appear below in their own unit groups for context.
                  ACM models sectoral commissioning and capacity growth, not national-accounts GDP or TFP.
                </p>
              </div>
            </div>
            <MacroBenchmarkTable />
          </div>

          {/* Accessible Data Table + Export */}
          <details style={{ marginTop: "1.25rem", borderTop: "1px solid var(--v2-rule)", paddingTop: "0.75rem" }}>
            <summary>Inspect raw numeric table &amp; export (CSV / JSON)</summary>
            <div style={{ display: "flex", gap: "0.6rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
              <button
                className="acm2-btn"
                onClick={() => downloadFile(`acm-v2-2-${presetId}.csv`, exportRunCsv(run), "text/csv")}
                type="button"
              >
                Download CSV
              </button>
              <button
                className="acm2-btn"
                onClick={() =>
                  downloadFile(
                    `acm-v2-2-${presetId}.json`,
                    JSON.stringify(
                      {
                        version: run.version,
                        presetId,
                        controls,
                        milestones: run.milestones,
                        crossovers: run.crossovers,
                        catchUp2035: run.catchUp2035
                      },
                      null,
                      2
                    ),
                    "application/json"
                  )
                }
                type="button"
              >
                Download run JSON
              </button>
            </div>
            <div
              aria-label="Annual scenario simulation outputs"
              style={{ overflowX: "auto" }}
              tabIndex={0}
            >
              <table className="acm2-table" style={{ fontSize: "0.76rem" }}>
                <thead>
                  <tr>
                    <th>Quarter</th>
                    <th>US stock</th>
                    <th>US ΔY</th>
                    <th>US usable (M)</th>
                    <th>CN stock</th>
                    <th>CN ΔY</th>
                    <th>CN usable (M)</th>
                    <th>US:CN</th>
                  </tr>
                </thead>
                <tbody>
                  {run.snapshots
                    .filter((s) => Math.abs((s.year - Math.floor(s.year)) - 0.75) < 0.01)
                    .map((s) => {
                      const u = s.actors.US.domains[domain];
                      const c = s.actors.CN.domains[domain];
                      return (
                        <tr key={s.year}>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", whiteSpace: "nowrap" }}>
                            {formatQuarter(s.year)}
                          </td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{u.capacity.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{formatSigned(u.deltaY, 1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.actors.US.usableB300e.toFixed(2)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{c.capacity.toFixed(1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{formatSigned(c.deltaY, 1)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.actors.CN.usableB300e.toFixed(2)}</td>
                          <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                            {(u.capacity / Math.max(1e-6, c.capacity)).toFixed(2)}×
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </details>
        </div>

        {/* Right Column: Calibrated Parameter Rail (collapsible on mobile screens) */}
        <aside
          aria-label="Model assumptions"
          className="acm2-figure-bay acm2-no-print"
          style={{ marginTop: 0, position: "sticky", top: "4.4rem" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.55rem", gap: "0.5rem" }}>
            <h2 className="acm2-h3" style={{ fontSize: "1.1rem", margin: 0 }}>Assumptions</h2>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
              {DELIVERY_LABELS[controls.deliveryMode].short} · {REGIME_LABELS[controls.substitutabilityRegime].short}
            </span>
          </div>

          <button
            aria-expanded={mobileAssumptionsOpen}
            className="acm2-btn acm2-mobile-only"
            onClick={() => setMobileAssumptionsOpen((v) => !v)}
            style={{ width: "100%", justifyContent: "space-between", marginBottom: mobileAssumptionsOpen ? "0.85rem" : 0 }}
            type="button"
          >
            <span>{mobileAssumptionsOpen ? "Hide assumptions & sliders" : "Adjust assumptions & sliders"}</span>
            <span>{mobileAssumptionsOpen ? "▴" : "▾"}</span>
          </button>

          <div className={mobileAssumptionsOpen ? "" : "acm2-desktop-only"}>
            {/* Single-source CES diagnostic derived strictly from live engine snapshot sigmaUsed */}
            <p style={{ margin: "0 0 0.7rem", padding: "0.45rem 0.55rem", background: "var(--v2-paper)", border: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.67rem", color: "var(--v2-ink-mid)", lineHeight: 1.45 }}>
              {fixedPhysCeiling !== null ? (
                <>
                  Active {domainMeta.shortName} CES (α={domainMeta.alpha}, σ={liveSigma.toFixed(2)}): fixed-physical
                  velocity ceiling = <strong>{fixedPhysCeiling.toFixed(2)}×</strong>. Switch to{" "}
                  <em>Broad automation</em> for σ &gt; 1.
                </>
              ) : (
                <>
                  Active {domainMeta.shortName} CES (α={domainMeta.alpha}, σ={liveSigma.toFixed(2)} &gt; 1):{" "}
                  <strong>no fixed-physical velocity ceiling</strong> (genuine broad-automation rival).
                </>
              )}
            </p>

            {/* Layer Denominator (runnable fleet layers only — allied fabrication is evidence-only) */}
            <div style={{ paddingBottom: "0.8rem", borderBottom: "1px solid var(--v2-rule)", marginBottom: "0.4rem" }}>
              <label
                htmlFor="layer-select"
                style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.35rem" }}
              >
                <span>Starting fleet layer (end-2026)</span>
                <EvidenceTag cls={PARAMS.computeLayers[controls.computeLayer].evidenceClass as EvidenceClass} />
              </label>
              <select
                id="layer-select"
                onChange={(e) => patch("computeLayer", e.target.value as RunnableLayerId)}
                style={{
                  width: "100%",
                  padding: "0.45rem 0.55rem",
                  background: "var(--v2-paper)",
                  border: "1px solid var(--v2-rule-strong)",
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "0.75rem",
                  color: "var(--v2-ink)"
                }}
                value={controls.computeLayer}
              >
                {RUNNABLE_LAYERS.map((id) => {
                  const l = PARAMS.computeLayers[id];
                  const labelText =
                    id === "state_command"
                      ? `${scMetrics.ratio.toFixed(1)}× · ${l.shortLabel} (${scMetrics.usEffectiveB300e.toFixed(2)}M vs ${scMetrics.cnEffectiveB300e.toFixed(2)}M)`
                      : `${l.headlineRatio}× · ${l.shortLabel} (${l.usValue}M vs ${l.cnValue}M)`;
                  return (
                    <option key={id} value={id}>
                      {labelText}
                    </option>
                  );
                })}
              </select>
              <p style={{ margin: "0.35rem 0 0", fontSize: "0.69rem", color: "var(--v2-ink-muted)", lineHeight: 1.4 }}>
                Allied logic-die fabrication (73×) is shown as an upstream supply-evidence layer in
                Figure 1 rather than an interchangeable domestic fleet.
              </p>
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
              label="Physical-floor relaxation (non-locked)"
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
              pNote="Phases in post-2026 Q4"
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
              pNote="P10: 0.12 · P90: 0.44 log/yr"
              sourceId="epoch-chips-2026"
              step={0.01}
              unit="log/yr"
              value={controls.cnDomesticChipRate}
            />

            {/* Policy, Fairness & Shock Checkboxes */}
            <div style={{ padding: "0.75rem 0", borderTop: "1px solid var(--v2-rule)", borderBottom: "1px solid var(--v2-rule)", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.79rem" }}>
              <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer" }}>
                <input
                  checked={controls.equalStartingPriors}
                  onChange={(e) => patch("equalStartingPriors", e.target.checked)}
                  type="checkbox"
                />
                <span>Equal structural priors (isolate compute &amp; allocation alone)</span>
              </label>
              <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: controls.equalStartingPriors ? "not-allowed" : "pointer", opacity: controls.equalStartingPriors ? 0.55 : 1 }}>
                <input
                  checked={!controls.equalStartingPriors && controls.asymmetricOpeningLevels}
                  disabled={controls.equalStartingPriors}
                  onChange={(e) => patch("asymmetricOpeningLevels", e.target.checked)}
                  type="checkbox"
                />
                <span>Experimental: stylized relative opening levels (CN 68/96/112/78/66 vs. US 100 — uncalibrated prior)</span>
              </label>
              <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer" }}>
                <input
                  checked={controls.bisRemoteRuleActive}
                  onChange={(e) => patch("bisRemoteRuleActive", e.target.checked)}
                  type="checkbox"
                />
                <span>BIS remote-access rule (2027 Q1+, CTS App. F ~15% at risk)</span>
              </label>
              {controls.bisRemoteRuleActive && controls.computeLayer === "company_used" && (
                <label style={{ display: "flex", gap: "0.45rem", alignItems: "flex-start", cursor: "pointer", paddingLeft: "1.2rem", color: "var(--v2-ink-mid)" }}>
                  <input
                    checked={controls.bisSevereCutoff}
                    onChange={(e) => patch("bisSevereCutoff", e.target.checked)}
                    type="checkbox"
                  />
                  <span>Severe remote-cloud cutoff (28.6% loss vs. 15% CTS median)</span>
                </label>
              )}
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
                <span>Recurring dual-use compliance pullbacks (after June 2026 Fable 5 18-day suspension)</span>
              </label>
            </div>

            {/* Advanced Parameters Toggle */}
            <button
              className="acm2-src-btn"
              onClick={() => setAdvancedOpen((v) => !v)}
              style={{ marginTop: "0.75rem", fontSize: "0.74rem" }}
              type="button"
            >
              {advancedOpen ? "▾ Hide advanced parameters (6)" : "▸ Show advanced parameters (6)"}
            </button>

            {advancedOpen && (
              <div style={{ marginTop: "0.4rem" }}>
                <ParamSlider
                  cls="prior"
                  label="Verification bottleneck share (v)"
                  max={0.85}
                  min={0}
                  onChange={(v) => patch("verificationShareV", v)}
                  pNote="P10: 0.08 · P90: 0.55 (Amdahl)"
                  sourceId="metr-uplift-2026"
                  step={0.02}
                  unit=""
                  value={controls.verificationShareV}
                />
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
          </div>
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
  const formatted =
    step >= 1 ? `${Math.round(value)} ${unit}`.trim() : `${value.toFixed(2)} ${unit}`.trim();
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
