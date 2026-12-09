"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  PARAMS,
  PRESETS,
  decodeShareQuery,
  diffControlsFromPreset,
  encodeShareQuery,
  formatQuarter,
  formatSigned,
  inputSensitivities,
  monteCarloBands,
  simulateV2,
  tornadoSensitivity,
  type Actor,
  type Controls,
  type DomainId,
  type TornadoMetric,
  type ViewTab
} from "@/lib/acm-v2/engine";
import {
  DeliveryBreakdownChart,
  DeltaYChart,
  InputSensitivityChart,
  TornadoChart,
  TrajectorySvg,
  computeTrajectoryYMax
} from "./TrajectoryCharts";
import { ControlRail, type RailTab } from "./workbench/ControlRail";
import { OutcomeHeadline } from "./workbench/OutcomeHeadline";
import { ScenarioToolbar } from "./workbench/ScenarioToolbar";
import { SmallMultiplesGrid } from "./workbench/SmallMultiplesGrid";
import { VIEW_TABS } from "./workbench/workbenchMeta";

export function ModelWorkbench() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initial = useMemo(() => decodeShareQuery(searchParams.toString()), [searchParams]);

  const initialPinnedControls = useMemo<Controls | null>(() => {
    if (initial.pinnedControls) return initial.pinnedControls;
    if (initial.pinnedPresetId) {
      const found = PRESETS.find((p) => p.id === initial.pinnedPresetId);
      return found ? { ...(found.controls as Controls) } : null;
    }
    return null;
  }, [initial]);

  const [presetId, setPresetId] = useState<string>(initial.presetId);
  const [controls, setControls] = useState<Controls>(initial.controls);
  const [mcControls, setMcControls] = useState<Controls>(initial.controls);
  const [allSectors, setAllSectors] = useState<boolean>(Boolean(initial.allSectors));
  const [view, setView] = useState<ViewTab>(initial.view);
  const [domain, setDomain] = useState<DomainId>(initial.domain);
  const [actorFocus, setActorFocus] = useState<Actor>(initial.actorFocus);
  const [inspectYear, setInspectYear] = useState<number>(initial.inspectYear);
  const [showMc, setShowMc] = useState<boolean>(initial.showMc);
  const [showCutoff, setShowCutoff] = useState<boolean>(initial.showCutoff);
  const [lockedYMax, setLockedYMax] = useState<number | null>(null);
  const [tornadoMetric, setTornadoMetric] = useState<TornadoMetric>(initial.tornadoMetric);
  const [pinnedControls, setPinnedControls] = useState<Controls | null>(initialPinnedControls);
  const [railTab, setRailTab] = useState<RailTab>("assumptions");
  const [mobileControlsOpen, setMobileControlsOpen] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const [fallbackUrl, setFallbackUrl] = useState<string>("");

  // Debounce expensive Monte Carlo draws during continuous slider drags (smooth 60fps UI)
  useEffect(() => {
    const id = window.setTimeout(() => setMcControls(controls), 140);
    return () => window.clearTimeout(id);
  }, [controls]);

  // Debounce URL query synchronization to prevent history-replace jank while dragging sliders
  useEffect(() => {
    const id = window.setTimeout(() => {
      const qs = encodeShareQuery({
        presetId,
        view,
        domain,
        allSectors,
        actorFocus,
        inspectYear,
        showMc,
        showCutoff,
        tornadoMetric,
        pinnedPresetId: null,
        pinnedControls,
        controls
      });
      const current = window.location.search.replace(/^\?/, "");
      if (qs !== current) {
        router.replace(`/model?${qs}`, { scroll: false });
      }
    }, 180);
    return () => window.clearTimeout(id);
  }, [
    presetId,
    view,
    domain,
    allSectors,
    actorFocus,
    inspectYear,
    showMc,
    showCutoff,
    tornadoMetric,
    pinnedControls,
    controls,
    router
  ]);

  const run = useMemo(() => simulateV2(controls, undefined, presetId), [controls, presetId]);
  const pinnedRun = useMemo(
    () => (pinnedControls ? simulateV2(pinnedControls) : null),
    [pinnedControls]
  );
  const unpacedComparison = useMemo(
    () =>
      controls.vcadCapActive
        ? simulateV2({ ...controls, vcadCapActive: false })
        : null,
    [controls]
  );

  const diffs = useMemo(() => diffControlsFromPreset(controls, presetId), [controls, presetId]);

  const mc = useMemo(
    () =>
      !allSectors && showMc && view === "trajectory"
        ? monteCarloBands(mcControls, domain, 96, 20261209)
        : null,
    [allSectors, showMc, view, mcControls, domain]
  );

  const tornado = useMemo(
    () =>
      !allSectors && view === "tornado"
        ? tornadoSensitivity(controls, domain, inspectYear, tornadoMetric)
        : [],
    [allSectors, view, controls, domain, inspectYear, tornadoMetric]
  );

  const sensitivities = useMemo(
    () =>
      !allSectors && view === "sensitivity"
        ? inputSensitivities(controls, actorFocus, domain, inspectYear)
        : [],
    [allSectors, view, controls, actorFocus, domain, inspectYear]
  );

  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];

  const domainMeta = PARAMS.domains[domain];
  const activeViewMeta = VIEW_TABS.find((t) => t.id === view) ?? VIEW_TABS[0];

  const applyPreset = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    const next = { ...(found.controls as Controls) };
    setPresetId(found.id);
    setControls(next);
    setMcControls(next);
  };

  const patch = <K extends keyof Controls>(key: K, value: Controls[K]) => {
    setControls((prev) => ({ ...prev, [key]: value }));
  };

  const togglePin = () => {
    if (pinnedControls) {
      setPinnedControls(null);
      return;
    }
    setPinnedControls({ ...controls });
  };

  const toggleLockYAxis = () => {
    if (lockedYMax !== null) {
      setLockedYMax(null);
    } else {
      setLockedYMax(computeTrajectoryYMax(run, pinnedRun, mc, domain));
    }
  };

  const copyShareUrl = async () => {
    const qs = encodeShareQuery({
      presetId,
      view,
      domain,
      allSectors,
      actorFocus,
      inspectYear,
      showMc,
      showCutoff,
      tornadoMetric,
      pinnedPresetId: null,
      pinnedControls,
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
      window.setTimeout(() => setCopyStatus("idle"), 2400);
    } catch {
      setFallbackUrl(full);
      setCopyStatus("fallback");
    }
  };

  return (
    <div className="acm2-sim-page">
      <ScenarioToolbar
        allSectors={allSectors}
        copyStatus={copyStatus}
        diffs={diffs}
        domain={domain}
        fallbackUrl={fallbackUrl}
        hasPinnedRun={Boolean(pinnedControls)}
        onCopyShare={copyShareUrl}
        onDismissFallback={() => setCopyStatus("idle")}
        onReset={() => {
          applyPreset("baseline-dec-2026");
          setPinnedControls(null);
          setLockedYMax(null);
        }}
        onRestorePreset={() => applyPreset(presetId)}
        onSelectAllSectors={() => {
          setAllSectors(true);
          setLockedYMax(null);
        }}
        onSelectDomain={(d) => {
          setDomain(d);
          setAllSectors(false);
          setLockedYMax(null);
        }}
        onSelectPreset={applyPreset}
        onSelectView={(v) => {
          setView(v);
          setAllSectors(false);
        }}
        onTogglePin={togglePin}
        presetId={presetId}
        view={view}
      />

      {/* Mobile-only top drawer button placed directly ABOVE the chart */}
      <button
        aria-expanded={mobileControlsOpen}
        className="acm2-sim-btn acm2-mobile-drawer-trigger acm2-no-print"
        onClick={() => setMobileControlsOpen((v) => !v)}
        type="button"
      >
        <span>
          {mobileControlsOpen
            ? "Hide assumptions & GPU allocation"
            : "Adjust assumptions & GPU allocation"}
          {diffs.length > 0 ? ` (${diffs.length} modified)` : ""}
        </span>
        <span>{mobileControlsOpen ? "▴" : "▾"}</span>
      </button>

      {mobileControlsOpen && (
        <div className="acm2-sim-mobile-drawer">
          <ControlRail
            activeTab={railTab}
            controls={controls}
            domain={domain}
            onChangeTab={setRailTab}
            onPatch={patch}
            presetId={presetId}
            run={run}
            unpacedComparison={unpacedComparison}
          />
        </div>
      )}

      {/* Main Split Workspace: Primary Chart Canvas (Left) + Sticky Controls Rail (Right) */}
      <div className="acm2-sim-grid">
        <div className="acm2-sim-card">
          {allSectors ? (
            <SmallMultiplesGrid
              inspectYear={inspectYear}
              onFocusDomain={(d) => {
                setDomain(d);
                setAllSectors(false);
                setLockedYMax(null);
              }}
              onSelectYear={setInspectYear}
              pinnedRun={pinnedRun}
              run={run}
              showCutoff={showCutoff}
            />
          ) : (
            <div
              aria-labelledby={`acm2-tab-${view}`}
              id={`acm2-panel-${view}`}
              role="tabpanel"
            >
              <OutcomeHeadline
                domain={domain}
                inspectYear={inspectYear}
                run={run}
                unpacedComparison={unpacedComparison}
              />

              {/* Compact Chart Toolbar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.45rem 1rem",
                  marginBottom: "0.55rem",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.8rem",
                  color: "var(--v2-ink-muted)"
                }}
              >
                <span>
                  {view === "trajectory"
                    ? "Click or drag on the chart to inspect any quarter."
                    : activeViewMeta.question}
                </span>

                {view === "trajectory" && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                      <input
                        checked={showMc}
                        onChange={(e) => setShowMc(e.target.checked)}
                        style={{ accentColor: "var(--v2-crimson)" }}
                        type="checkbox"
                      />
                      Uncertainty band
                    </label>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                      <input
                        checked={showCutoff}
                        onChange={(e) => setShowCutoff(e.target.checked)}
                        style={{ accentColor: "var(--v2-crimson)" }}
                        type="checkbox"
                      />
                      Supply-cutoff line
                    </label>
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", cursor: "pointer" }}>
                      <input
                        checked={lockedYMax !== null}
                        onChange={toggleLockYAxis}
                        style={{ accentColor: "var(--v2-crimson)" }}
                        type="checkbox"
                      />
                      Lock Y-axis
                    </label>
                  </div>
                )}

                {view === "tornado" && (
                  <div aria-label="Sensitivity outcome metric" className="acm2-sector-pills" role="group">
                    {(
                      [
                        ["ratio", "US:CN ratio"],
                        ["us_delta", "US AI impact"],
                        ["cn_delta", "CN AI impact"]
                      ] as Array<[TornadoMetric, string]>
                    ).map(([mId, mLabel]) => (
                      <button
                        aria-pressed={tornadoMetric === mId}
                        className="acm2-sector-pill"
                        key={mId}
                        onClick={() => setTornadoMetric(mId)}
                        style={{ minHeight: "28px", padding: "0.2rem 0.55rem", fontSize: "0.78rem" }}
                        type="button"
                      >
                        {mLabel}
                      </button>
                    ))}
                  </div>
                )}

                {(view === "delivery" || view === "sensitivity") && (
                  <div aria-label="Country focus" className="acm2-sector-pills" role="group">
                    <button
                      aria-pressed={actorFocus === "US"}
                      className="acm2-sector-pill"
                      onClick={() => setActorFocus("US")}
                      style={{ minHeight: "28px", padding: "0.2rem 0.55rem", fontSize: "0.78rem" }}
                      type="button"
                    >
                      United States
                    </button>
                    <button
                      aria-pressed={actorFocus === "CN"}
                      className="acm2-sector-pill"
                      onClick={() => setActorFocus("CN")}
                      style={{ minHeight: "28px", padding: "0.2rem 0.55rem", fontSize: "0.78rem" }}
                      type="button"
                    >
                      China
                    </button>
                  </div>
                )}
              </div>

              {view === "trajectory" && (
                <>
                  <TrajectorySvg
                    domain={domain}
                    height={272}
                    inspectYear={inspectYear}
                    lockedYMax={lockedYMax}
                    mcBands={mc}
                    onSelectYear={setInspectYear}
                    pinnedRun={pinnedRun}
                    run={run}
                    showCutoff={showCutoff}
                  />
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem 1.15rem",
                      marginTop: "0.4rem",
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "0.76rem",
                      color: "var(--v2-ink-muted)"
                    }}
                  >
                    <span style={{ color: "var(--v2-us)", fontWeight: 500 }}>━━ US (solid)</span>
                    <span style={{ color: "var(--v2-cn)", fontWeight: 500 }}>╍╍ China (dashed)</span>
                    {pinnedRun && <span>┄┄ Pinned comparison</span>}
                    {showMc && mc && mc.length > 0 && (
                      <span>
                        ░ Sensitivity band (96 draws, not calibrated probabilities) · All 4 model
                        structures in 2040: US {Math.round(mc[mc.length - 1].usStructMin)}–
                        {Math.round(mc[mc.length - 1].usStructMax)} / CN{" "}
                        {Math.round(mc[mc.length - 1].cnStructMin)}–
                        {Math.round(mc[mc.length - 1].cnStructMax)}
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
                      : `${formatQuarter(inspectYear)} ${tornadoMetric === "us_delta" ? "US" : "CN"} AI impact (ΔY)`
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
            </div>
          )}

          {/* Synchronized Inspect Quarter Bar */}
          <div style={{ marginTop: "0.85rem", paddingTop: "0.7rem", borderTop: "1px solid var(--v2-rule)" }}>
            <div className="acm2-ctrl-slider-head" style={{ fontSize: "0.82rem" }}>
              <span style={{ color: "var(--v2-ink-muted)", fontWeight: 500 }}>
                Inspect quarter
              </span>
              <span
                style={{
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "0.78rem",
                  color: "var(--v2-ink)"
                }}
              >
                {formatQuarter(snap.year)}
                {!allSectors && (
                  <>
                    {" · "}Annualized relative shift:{" "}
                    {formatSigned(snap.actors.US.domains[domain].logRatioShiftPerYr * 100, 1)} log pts/yr
                  </>
                )}
                {snap.actors.US.idleChipB300e > 0.05 && (
                  <span style={{ color: "var(--v2-crimson)", marginLeft: "0.45rem" }}>
                    · US power-capped ({snap.actors.US.idleChipB300e.toFixed(1)}M idle)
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
            {!allSectors && (
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.77rem",
                  lineHeight: 1.45,
                  color: "var(--v2-ink-muted)",
                  margin: "0.35rem 0 0"
                }}
              >
                <strong>Empirical anchor:</strong> {domainMeta.realWorldAnchor}
              </p>
            )}
          </div>
        </div>

        {/* Desktop Sticky Docked Control Rail (hidden on mobile where inline top drawer takes over) */}
        <div className="acm2-sim-rail-desktop-hidden">
          <ControlRail
            activeTab={railTab}
            controls={controls}
            domain={domain}
            onChangeTab={setRailTab}
            onPatch={patch}
            presetId={presetId}
            run={run}
            unpacedComparison={unpacedComparison}
          />
        </div>
      </div>
    </div>
  );
}
