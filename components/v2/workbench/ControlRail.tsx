"use client";

import { useState } from "react";
import {
  PARAMS,
  RUNNABLE_LAYERS,
  cesFixedPhysicalCeiling,
  computeStateCommandMetrics,
  exportRunCsv,
  formatQuarter,
  formatSigned,
  type Controls,
  type DomainId,
  type RunResult,
  type RunnableLayerId
} from "@/lib/acm-v2/engine";
import { AllocationBar } from "../AllocationBar";
import { EvidenceTag, SourceLink } from "../EvidenceBadge";
import { MacroBenchmarkTable } from "../TrajectoryCharts";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

export type RailTab = "assumptions" | "allocation" | "export";

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  unit,
  lowCue,
  highCue,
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
  lowCue: string;
  highCue: string;
  cls: EvidenceClass;
  sourceId: string;
  onChange: (v: number) => void;
}) {
  const formatted =
    step >= 1 ? `${Math.round(value)} ${unit}`.trim() : `${value.toFixed(2)} ${unit}`.trim();

  return (
    <div className="acm2-ctrl-slider">
      <div className="acm2-ctrl-slider-head">
        <span style={{ fontWeight: 500 }}>{label}</span>
        <span className="acm2-ctrl-slider-val">{formatted}</span>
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
      <div className="acm2-ctrl-slider-cues">
        <span>
          {lowCue} · {highCue}
        </span>
        <span style={{ display: "inline-flex", gap: "0.3rem", alignItems: "center", flexShrink: 0 }}>
          <EvidenceTag cls={cls} />
          <SourceLink label="src" sourceId={sourceId} />
        </span>
      </div>
    </div>
  );
}

export function ControlRail({
  controls,
  run,
  unpacedComparison,
  presetId,
  domain,
  activeTab,
  onChangeTab,
  onPatch
}: {
  controls: Controls;
  run: RunResult;
  unpacedComparison: RunResult | null;
  presetId: string;
  domain: DomainId;
  activeTab: RailTab;
  onChangeTab: (t: RailTab) => void;
  onPatch: <K extends keyof Controls>(key: K, value: Controls[K]) => void;
}) {
  const [mathOpen, setMathOpen] = useState(false);

  const scMetrics = computeStateCommandMetrics();
  const allocSnap = run.snapshots[1] ?? run.snapshots[0];
  const domainMeta = PARAMS.domains[domain];
  const liveSigma = (run.snapshots[run.snapshots.length - 1] ?? run.snapshots[0]).actors.US.domains[domain].sigmaUsed;
  const fixedPhysCeiling = cesFixedPhysicalCeiling(domainMeta.alpha, liveSigma);

  const pacingDelayMonths =
    unpacedComparison &&
    run.milestones.US.cap4x !== null &&
    unpacedComparison.milestones.US.cap4x !== null
      ? Math.round((run.milestones.US.cap4x - unpacedComparison.milestones.US.cap4x) * 12)
      : null;

  const downloadFile = (filename: string, text: string, mime: string) => {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside aria-label="Simulator controls and exports" className="acm2-sim-rail acm2-no-print">
      <div aria-label="Control panel sections" className="acm2-rail-tabs" role="tablist">
        <button
          aria-selected={activeTab === "assumptions"}
          className="acm2-rail-tab"
          onClick={() => onChangeTab("assumptions")}
          role="tab"
          type="button"
        >
          Assumptions
        </button>
        <button
          aria-selected={activeTab === "allocation"}
          className="acm2-rail-tab"
          onClick={() => onChangeTab("allocation")}
          role="tab"
          type="button"
        >
          GPU Allocation
        </button>
        <button
          aria-selected={activeTab === "export"}
          className="acm2-rail-tab"
          onClick={() => onChangeTab("export")}
          role="tab"
          type="button"
        >
          Export &amp; Data
        </button>
      </div>

      <div className="acm2-rail-body">
        {activeTab === "assumptions" && (
          <>
            {/* 1. Plain-English Structural Experiments */}
            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Can AI bypass physical bottlenecks?</h3>
              <div aria-label="Task substitutability regime" className="acm2-choice-pair" role="group">
                <button
                  aria-pressed={controls.substitutabilityRegime === "weak_link"}
                  className="acm2-choice-btn"
                  onClick={() => onPatch("substitutabilityRegime", "weak_link")}
                  type="button"
                >
                  <strong>Physical weak links</strong>
                  <span>Slowest real-world stage caps speedup</span>
                </button>
                <button
                  aria-pressed={controls.substitutabilityRegime === "broad_automation"}
                  className="acm2-choice-btn"
                  onClick={() => onPatch("substitutabilityRegime", "broad_automation")}
                  type="button"
                >
                  <strong>Broad automation</strong>
                  <span>AI substitutes directly for physical work</span>
                </button>
              </div>

              <h3 className="acm2-rail-heading" style={{ marginTop: "0.7rem" }}>
                How do physical projects enter service?
              </h3>
              <div aria-label="Delivery timing model" className="acm2-choice-pair" role="group">
                <button
                  aria-pressed={controls.deliveryMode === "cohort_queue"}
                  className="acm2-choice-btn"
                  onClick={() => onPatch("deliveryMode", "cohort_queue")}
                  type="button"
                >
                  <strong>Project queues</strong>
                  <span>Projects wait until commissioning finishes</span>
                </button>
                <button
                  aria-pressed={controls.deliveryMode === "continuous_flow"}
                  className="acm2-choice-btn"
                  onClick={() => onPatch("deliveryMode", "continuous_flow")}
                  type="button"
                >
                  <strong>Smooth flow</strong>
                  <span>Gradual continuous capacity buildup</span>
                </button>
              </div>
            </div>

            {/* 2. Starting Fleet Layer */}
            <div className="acm2-rail-group">
              <label
                htmlFor="layer-select"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  marginBottom: "0.4rem"
                }}
              >
                <span>Starting compute fleet (end-2026)</span>
                <EvidenceTag cls={PARAMS.computeLayers[controls.computeLayer].evidenceClass as EvidenceClass} />
              </label>
              <select
                className="acm2-sim-select"
                id="layer-select"
                onChange={(e) => onPatch("computeLayer", e.target.value as RunnableLayerId)}
                style={{ width: "100%" }}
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
            </div>

            {/* 3. Core 6 Readable Sliders with Human-Scale Anchors */}
            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Key scenario assumptions</h3>
              <SliderRow
                cls="prior"
                highCue="24 mo: closed"
                label="Rival catch-up lag (open weights & distillation)"
                lowCue="1 mo: fast leak"
                max={30}
                min={0}
                onChange={(v) => onPatch("diffusionLagMonths", v)}
                sourceId="deepseek-r1-2025"
                step={1}
                unit="mo"
                value={controls.diffusionLagMonths}
              />
              <SliderRow
                cls="prior"
                highCue="1.2×: rapid loop"
                label="AI helping build better AI (R&D feedback)"
                lowCue="0.1×: modest"
                max={1.4}
                min={0}
                onChange={(v) => onPatch("aiRdFeedback", v)}
                sourceId="aifm-2026"
                step={0.05}
                unit="×"
                value={controls.aiRdFeedback}
              />
              <SliderRow
                cls="prior"
                highCue="1.45×: flexible"
                label="How easily AI substitutes for human/physical tasks"
                lowCue="0.70×: rigid"
                max={1.55}
                min={0.6}
                onChange={(v) => onPatch("sigmaScale", v)}
                sourceId="jones-tonetti-2026"
                step={0.02}
                unit="×"
                value={controls.sigmaScale}
              />
              <SliderRow
                cls="prior"
                highCue="0.65: rapid drop"
                label="Engineering & testing speedup (non-locked stages)"
                lowCue="0: static 2026"
                max={0.8}
                min={0}
                onChange={(v) => onPatch("floorRelaxation", v)}
                sourceId="acm-dr-domains-2026"
                step={0.02}
                unit=""
                value={controls.floorRelaxation}
              />
              <SliderRow
                cls="prior"
                highCue="0.85: fast reform"
                label="US power grid & permitting reform"
                lowCue="0: status quo"
                max={1}
                min={0}
                onChange={(v) => onPatch("usGridReform", v)}
                sourceId="nerc-2026-largeload"
                step={0.05}
                unit=""
                value={controls.usGridReform}
              />
              <SliderRow
                cls="estimated"
                highCue="0.44: rapid ramp"
                label="China domestic chip manufacturing growth"
                lowCue="0.12: constrained"
                max={0.5}
                min={0.1}
                onChange={(v) => onPatch("cnDomesticChipRate", v)}
                sourceId="epoch-chips-2026"
                step={0.01}
                unit="log/yr"
                value={controls.cnDomesticChipRate}
              />
            </div>

            {/* 4. Policy & Structural Switches */}
            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Policy &amp; supply-chain switches</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <label className="acm2-ctrl-check">
                  <input
                    checked={controls.equalStartingPriors}
                    onChange={(e) => onPatch("equalStartingPriors", e.target.checked)}
                    type="checkbox"
                  />
                  <span>Equalize non-compute advantages (isolate compute &amp; allocation alone)</span>
                </label>
                <label className="acm2-ctrl-check">
                  <input
                    checked={controls.bisRemoteRuleActive}
                    onChange={(e) => onPatch("bisRemoteRuleActive", e.target.checked)}
                    type="checkbox"
                  />
                  <span>US remote-cloud export rule from 2027 Q1 (CTS ~15% at risk)</span>
                </label>
                {controls.bisRemoteRuleActive && controls.computeLayer === "company_used" && (
                  <label className="acm2-ctrl-check" style={{ paddingLeft: "1.4rem", color: "var(--v2-ink-mid)" }}>
                    <input
                      checked={controls.bisSevereCutoff}
                      onChange={(e) => onPatch("bisSevereCutoff", e.target.checked)}
                      type="checkbox"
                    />
                    <span>Severe remote-cloud cutoff (full 28.6% loss)</span>
                  </label>
                )}
                <label className="acm2-ctrl-check">
                  <input
                    checked={controls.bypassEnabled}
                    onChange={(e) => onPatch("bypassEnabled", e.target.checked)}
                    type="checkbox"
                  />
                  <span>Rare-earth-free magnet bypass (MagNex / FeN route)</span>
                </label>
                <label className="acm2-ctrl-check">
                  <input
                    checked={controls.dualUseShockMode}
                    onChange={(e) => onPatch("dualUseShockMode", e.target.checked)}
                    type="checkbox"
                  />
                  <span>Recurring dual-use compliance pullbacks</span>
                </label>
              </div>
            </div>

            {/* 5. Progressive Disclosure: Model Math & 6 Advanced Parameters */}
            <div className="acm2-rail-group">
              <button
                aria-expanded={mathOpen}
                className="acm2-sim-btn"
                onClick={() => setMathOpen((v) => !v)}
                style={{ width: "100%", justifyContent: "space-between" }}
                type="button"
              >
                <span>Model math &amp; advanced parameters (6)</span>
                <span>{mathOpen ? "▴" : "▾"}</span>
              </button>

              {mathOpen && (
                <div style={{ marginTop: "0.75rem" }}>
                  <div
                    style={{
                      padding: "0.6rem 0.7rem",
                      background: "var(--v2-paper)",
                      border: "1px solid var(--v2-rule)",
                      borderRadius: "2px",
                      fontFamily: "var(--font-ibm-plex-mono), monospace",
                      fontSize: "0.72rem",
                      lineHeight: 1.5,
                      color: "var(--v2-ink-mid)",
                      marginBottom: "0.65rem"
                    }}
                  >
                    {fixedPhysCeiling !== null ? (
                      <>
                        {domainMeta.shortName} CES (α={domainMeta.alpha}, σ={liveSigma.toFixed(2)}):
                        if only AI improves while physical inputs stay fixed, velocity saturates at{" "}
                        <strong>{fixedPhysCeiling.toFixed(2)}×</strong>.
                      </>
                    ) : (
                      <>
                        {domainMeta.shortName} CES (α={domainMeta.alpha}, σ={liveSigma.toFixed(2)}{" "}
                        &gt; 1): <strong>no fixed-physical ceiling</strong> (broad automation active).
                      </>
                    )}
                  </div>

                  <SliderRow
                    cls="prior"
                    highCue="0.55: heavy audit"
                    label="Verification & safety review share (v)"
                    lowCue="0.08: light"
                    max={0.85}
                    min={0}
                    onChange={(v) => onPatch("verificationShareV", v)}
                    sourceId="metr-uplift-2026"
                    step={0.02}
                    unit=""
                    value={controls.verificationShareV}
                  />
                  <SliderRow
                    cls="prior"
                    highCue="0.96: near parity"
                    label="Rival spillover quality ceiling"
                    lowCue="0.45: partial"
                    max={0.98}
                    min={0.3}
                    onChange={(v) => onPatch("spilloverShare", v)}
                    sourceId="rand-weights-2024"
                    step={0.02}
                    unit=""
                    value={controls.spilloverShare}
                  />
                  <SliderRow
                    cls="prior"
                    highCue="0.60: compute-heavy"
                    label="Compute share in frontier R&D (α)"
                    lowCue="0.40: labor-heavy"
                    max={0.7}
                    min={0.3}
                    onChange={(v) => onPatch("rdComputeShareAlpha", v)}
                    sourceId="larsen-dean-2026"
                    step={0.02}
                    unit=""
                    value={controls.rdComputeShareAlpha}
                  />
                  <SliderRow
                    cls="prior"
                    highCue="0.60: strong drag"
                    label="US local data-center permitting drag"
                    lowCue="0: none"
                    max={0.75}
                    min={0}
                    onChange={(v) => onPatch("usBacklashFriction", v)}
                    sourceId="pew-2025-ai"
                    step={0.02}
                    unit=""
                    value={controls.usBacklashFriction}
                  />
                  <SliderRow
                    cls="estimated"
                    highCue="0.75: fast catch-up"
                    label="China cluster utilization & software catch-up"
                    lowCue="0.10: slow"
                    max={0.95}
                    min={0}
                    onChange={(v) => onPatch("cnUtilizationCatchup", v)}
                    sourceId="caict-2026-bluebook"
                    step={0.05}
                    unit=""
                    value={controls.cnUtilizationCatchup}
                  />
                  <SliderRow
                    cls="prior"
                    highCue="0.28: strong loop"
                    label="Output-to-compute reinvestment rate"
                    lowCue="0: exogenous"
                    max={0.35}
                    min={0}
                    onChange={(v) => onPatch("reinvestmentRate", v)}
                    sourceId="epoch-gate-2025"
                    step={0.02}
                    unit=""
                    value={controls.reinvestmentRate}
                  />

                  <div style={{ marginTop: "0.7rem", paddingTop: "0.6rem", borderTop: "1px solid var(--v2-rule)" }}>
                    <label
                      className="acm2-ctrl-check"
                      style={{
                        opacity: controls.equalStartingPriors ? 0.5 : 1,
                        cursor: controls.equalStartingPriors ? "not-allowed" : "pointer",
                        fontSize: "0.8rem"
                      }}
                    >
                      <input
                        checked={!controls.equalStartingPriors && controls.asymmetricOpeningLevels}
                        disabled={controls.equalStartingPriors}
                        onChange={(e) => onPatch("asymmetricOpeningLevels", e.target.checked)}
                        type="checkbox"
                      />
                      <span>
                        Experimental: asymmetric relative starting levels (uncalibrated scenario
                        priors: CN 68/96/112/78/66 vs US 100)
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === "allocation" && (
          <div>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.84rem",
                lineHeight: 1.5,
                color: "var(--v2-ink-mid)",
                margin: "0 0 0.9rem"
              }}
            >
              Every GPU-hour is strictly conserved per quarter: frontier R&amp;D, domain serving,
              and safety assurance always sum to 100%. Adjust shares below while watching the chart
              respond live.
            </p>

            {pacingDelayMonths !== null && pacingDelayMonths > 0 && (
              <div
                style={{
                  padding: "0.55rem 0.7rem",
                  marginBottom: "0.85rem",
                  background: "var(--v2-crimson-soft)",
                  borderLeft: "3px solid var(--v2-crimson)",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.82rem",
                  color: "var(--v2-ink)"
                }}
              >
                <strong>20% R&amp;D cap active:</strong> delays US 4× AI capability by{" "}
                <strong>+{pacingDelayMonths} months</strong> while shifting freed GPUs into
                deployment and assurance.
              </div>
            )}

            <div className="acm2-rail-group">
              <AllocationBar
                actorColor="var(--v2-us)"
                actorLabel="United States fleet"
                allocation={allocSnap.actors.US.allocation}
                onChangeCyber={(v) => onPatch("usCyberShare", v)}
                onChangeIndustrial={(v) => onPatch("usIndustrialShare", v)}
                onChangeRd={(v) => onPatch("usRdShare", v)}
                onChangeScience={(v) => onPatch("usScienceShare", v)}
                onToggleVcad={() => onPatch("vcadCapActive", !controls.vcadCapActive)}
                periodLabel={formatQuarter(allocSnap.year)}
                stackedSliders
                totalUsableB300e={allocSnap.actors.US.usableB300e}
                vcadCapActive={controls.vcadCapActive}
              />
            </div>

            <div className="acm2-rail-group">
              <AllocationBar
                actorColor="var(--v2-cn)"
                actorLabel="China fleet"
                allocation={allocSnap.actors.CN.allocation}
                onChangeCyber={(v) => onPatch("cnCyberShare", v)}
                onChangeIndustrial={(v) => onPatch("cnIndustrialShare", v)}
                onChangeRd={(v) => onPatch("cnRdShare", v)}
                onChangeScience={(v) => onPatch("cnScienceShare", v)}
                periodLabel={formatQuarter(allocSnap.year)}
                stackedSliders
                totalUsableB300e={allocSnap.actors.CN.usableB300e}
              />
            </div>
          </div>
        )}

        {activeTab === "export" && (
          <div>
            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Download simulation run</h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.82rem",
                  color: "var(--v2-ink-muted)",
                  margin: "0 0 0.65rem"
                }}
              >
                Client-side TypeScript engine verified against an independent Python mirror to
                &lt;10⁻⁹ ({run.version}).
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <button
                  className="acm2-sim-btn"
                  onClick={() => downloadFile(`acm-${presetId}.csv`, exportRunCsv(run), "text/csv")}
                  type="button"
                >
                  Download CSV
                </button>
                <button
                  className="acm2-sim-btn"
                  onClick={() =>
                    downloadFile(
                      `acm-${presetId}.json`,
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
                  Download JSON
                </button>
              </div>
            </div>

            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Annual numeric output ({domainMeta.shortName})</h3>
              <div aria-label="Annual simulation outputs" style={{ overflowX: "auto" }} tabIndex={0}>
                <table className="acm2-table" style={{ fontSize: "0.75rem" }}>
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>US idx</th>
                      <th>US ΔY</th>
                      <th>CN idx</th>
                      <th>CN ΔY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {run.snapshots
                      .filter((s) => Math.abs((s.year - Math.floor(s.year)) - 0.75) < 0.01)
                      .filter((_, i) => i % 2 === 0 || i === 14)
                      .map((s) => {
                        const u = s.actors.US.domains[domain];
                        const c = s.actors.CN.domains[domain];
                        return (
                          <tr key={s.year}>
                            <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", whiteSpace: "nowrap" }}>
                              {Math.floor(s.year)} Q4
                            </td>
                            <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-us)" }}>
                              {u.capacity.toFixed(0)}
                            </td>
                            <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                              {formatSigned(u.deltaY, 0)}
                            </td>
                            <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-cn)" }}>
                              {c.capacity.toFixed(0)}
                            </td>
                            <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                              {formatSigned(c.deltaY, 0)}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="acm2-rail-group">
              <h3 className="acm2-rail-heading">Published macro benchmarks (context only)</h3>
              <MacroBenchmarkTable />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
