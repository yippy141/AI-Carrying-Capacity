"use client";

import { useState } from "react";
import {
  COMPUTE_LAYERS,
  PARAMS,
  computeStateCommandMetrics,
  type ComputeLayerId,
  type RunnableLayerId
} from "@/lib/acm-v2/engine";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

type MetricBasis = "flop" | "bandwidth" | "epoch";

export function ComputeLayerChart({
  selectedLayer,
  onSelectLayer
}: {
  selectedLayer?: RunnableLayerId;
  onSelectLayer?: (layer: RunnableLayerId) => void;
}) {
  const [inspectLayer, setInspectLayer] = useState<ComputeLayerId>(selectedLayer ?? "company_used");
  const [basis, setBasis] = useState<MetricBasis>("flop");
  const [postFeb2027, setPostFeb2027] = useState(false);

  const activeId = inspectLayer;
  const pickLayer = (id: ComputeLayerId) => {
    setInspectLayer(id);
    if (id !== "allied_mfg") {
      onSelectLayer?.(id);
    }
  };

  const active = PARAMS.computeLayers[activeId];
  const scUs = PARAMS.stateCommandFactors.US;
  const scCn = PARAMS.stateCommandFactors.CN;
  const scMetrics = computeStateCommandMetrics();

  const layers = COMPUTE_LAYERS.map((id) => {
    const l = PARAMS.computeLayers[id];
    let ratio: number | null =
      id === "state_command" ? Number(scMetrics.ratio.toFixed(1)) : l.headlineRatio;
    let usBar: number | null =
      id === "state_command" ? scMetrics.usEffectiveB300e : l.usValue;
    let cnBar: number | null =
      id === "state_command" ? scMetrics.cnEffectiveB300e : l.cnValue;
    let barScaleMax = 22;
    let subNote =
      usBar !== null && cnBar !== null
        ? `${usBar.toFixed(2).replace(/\.00$/, ".0")}M vs ${cnBar.toFixed(2)}M B300e`
        : "";
    let actorLeft = "US";
    let actorRight = "CN";
    let showBars = true;
    let tagLabel = l.shortLabel;

    if (basis === "flop") {
      if (id === "company_used" && postFeb2027) {
        // CTS Appendix F median: ~330k B300e (~15%) at risk under BIS §744.24 (80% CI 150k–540k)
        cnBar = Number((2.1 - 0.33).toFixed(2));
        ratio = Number(((usBar ?? 17.0) / cnBar).toFixed(1));
        subNote = `17.0M vs ${cnBar.toFixed(2)}M B300e (CTS App. F −330k est.)`;
        tagLabel = "Post-Feb 2027";
      } else if (id === "allied_mfg") {
        subNote = "21.0M (US+allies) vs 0.30M B300e";
      } else if (id === "state_command") {
        subNote = `${scMetrics.usEffectiveB300e.toFixed(2)}M vs ${scMetrics.cnEffectiveB300e.toFixed(2)}M eff. B300e`;
      }
    } else if (basis === "bandwidth") {
      showBars = false; // CTS publishes memory-bandwidth ratios, not absolute TB/s totals per country
      if (id === "allied_mfg") {
        ratio = l.bandwidthRatio;
        subNote = "Memory-bandwidth ratio (US+allies : CN)";
      } else if (id === "installed") {
        ratio = l.bandwidthRatio;
        subNote = "Memory-bandwidth ratio (CTS App. G)";
      } else if (id === "company_used") {
        ratio = l.bandwidthRatio;
        subNote = "Memory-bandwidth ratio (80% CI 3.3–7.0×, CTS App. G)";
      } else {
        ratio = null;
        subNote = "No published state-command bandwidth ratio";
      }
    } else if (basis === "epoch") {
      barScaleMax = 24;
      if (id === "allied_mfg") {
        ratio = l.epochRatio;
        usBar = l.epochUsValue;
        cnBar = l.epochCnValue;
        actorLeft = "NV";
        actorRight = "HW";
        subNote = "Nvidia ~23M vs Huawei ~0.88M H100e";
      } else if (id === "installed") {
        ratio = l.epochRatio;
        usBar = l.epochUsValue;
        cnBar = l.epochCnValue;
        subNote = "Arrivals 19.8M vs 2.6M H100e (2022–Jun 2026)";
      } else {
        ratio = null;
        usBar = null;
        cnBar = null;
        showBars = false;
        subNote = "No Epoch company-use or state-command series";
      }
    }

    return { id, l, ratio, usBar, cnBar, barScaleMax, subNote, actorLeft, actorRight, showBars, tagLabel };
  });

  const activeDisplay = layers.find((x) => x.id === activeId)!;

  return (
    <figure className="acm2-figure" id="figure-compute-layers">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Figure 1 · Four distinct compute denominators (end-2026)</span>
          <h2 className="acm2-fig-title">
            Changing the denominator moves the US–China ratio from 73× to roughly 8×–11× (or ~5× on memory bandwidth).
          </h2>
          <p className="acm2-fig-sub">
            These four layers measure different political and physical relationships — fabrication
            location, domestic installation, corporate control, and crisis requisition — rather than
            interchangeable inputs. Select a card to inspect its scope and source.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
          <div aria-label="Performance metric basis" className="acm2-seg" role="group">
            <button
              aria-pressed={basis === "flop"}
              onClick={() => setBasis("flop")}
              type="button"
            >
              Peak B300e
            </button>
            <button
              aria-pressed={basis === "bandwidth"}
              onClick={() => setBasis("bandwidth")}
              type="button"
            >
              Memory BW
            </button>
            <button
              aria-pressed={basis === "epoch"}
              onClick={() => setBasis("epoch")}
              type="button"
            >
              Epoch cross-check
            </button>
          </div>
          {basis === "flop" && (
            <button
              aria-pressed={postFeb2027}
              className="acm2-btn acm2-btn-crimson"
              onClick={() => setPostFeb2027((v) => !v)}
              title="Apply CTS Appendix F median (~330k B300e / 15%) remote-access risk after 17 Feb 2027 BIS window"
              type="button"
            >
              {postFeb2027 ? "BIS App. F (−330k): ON" : "Preview post-Feb 2027 BIS risk"}
            </button>
          )}
        </div>
      </div>

      {/* Interactive 4-layer strip */}
      <div className="acm2-grid-4" style={{ gap: 0, borderTop: "1px solid var(--v2-rule)", borderBottom: "1px solid var(--v2-rule)" }}>
        {layers.map(({ id, l, ratio, usBar, cnBar, barScaleMax, subNote, actorLeft, actorRight, showBars, tagLabel }, idx) => {
          const isSel = id === activeId;
          return (
            <button
              aria-pressed={isSel}
              key={id}
              onClick={() => pickLayer(id)}
              style={{
                textAlign: "left",
                padding: "1rem 1rem 0.95rem",
                background: isSel ? "var(--v2-ivory)" : "transparent",
                border: 0,
                borderRight: idx < 3 ? "1px solid var(--v2-rule)" : 0,
                borderTop: isSel ? "3px solid var(--v2-crimson)" : "3px solid transparent",
                cursor: "pointer"
              }}
              type="button"
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", textTransform: "uppercase", color: "var(--v2-ink-muted)" }}>
                  0{idx + 1} · {tagLabel}
                </span>
                <EvidenceTag cls={l.evidenceClass as EvidenceClass} />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "2.0rem",
                  fontWeight: 500,
                  lineHeight: 1.15,
                  margin: "0.42rem 0 0.22rem",
                  color: isSel ? "var(--v2-crimson)" : "var(--v2-ink)"
                }}
              >
                {ratio === null ? "n/a" : `${ratio}×`}
              </div>
              <div style={{ fontSize: "0.74rem", color: "var(--v2-ink-muted)", minHeight: "2.3em" }}>
                {subNote}
              </div>

              {/* Paired direct-scale bars ONLY when absolute stocks exist in the active basis */}
              {showBars && usBar !== null && cnBar !== null ? (
                <div style={{ marginTop: "0.65rem", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", width: "20px", color: "var(--v2-us)" }}>
                      {actorLeft}
                    </span>
                    <div style={{ flex: 1, height: "7px", background: "var(--v2-ivory-deep)" }}>
                      <div
                        style={{
                          width: `${Math.min(100, (usBar / barScaleMax) * 100)}%`,
                          height: "100%",
                          background: "var(--v2-us)"
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", width: "20px", color: "var(--v2-cn)" }}>
                      {actorRight}
                    </span>
                    <div style={{ flex: 1, height: "7px", background: "var(--v2-ivory-deep)" }}>
                      <div
                        style={{
                          width: `${Math.max(1.8, Math.min(100, (cnBar / barScaleMax) * 100))}%`,
                          height: "100%",
                          background: "var(--v2-cn)"
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ marginTop: "0.65rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.66rem", color: "var(--v2-ink-muted)" }}>
                  {ratio === null ? "No comparable series" : "Ratio-only estimate (no absolute TB/s bars)"}
                </div>
              )}

              {!l.runnable && (
                <div style={{ marginTop: "0.45rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", color: "var(--v2-ink-muted)" }}>
                  Supply evidence only (excluded from US fleet start)
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Layer Inspection Bay + Exact Reconciled Layer 04 Factor Table */}
      <div className="acm2-figure-bay" style={{ marginBottom: 0 }}>
        <div className="acm2-grid-2" style={{ gap: "1.75rem" }}>
          <div>
            <p className="acm2-kicker" style={{ marginBottom: "0.3rem" }}>
              Selected layer · {active.label}
            </p>
            <p style={{ margin: "0 0 0.6rem", fontSize: "0.9rem", lineHeight: 1.55 }}>
              <strong>Denominator:</strong> {active.denominator}
            </p>
            <p style={{ margin: "0 0 0.6rem", fontSize: "0.86rem", lineHeight: 1.55, color: "var(--v2-ink-mid)" }}>
              <strong>Ratio &amp; uncertainty:</strong>{" "}
              {activeDisplay.ratio !== null ? `${activeDisplay.ratio}×` : "n/a"} — {active.ratioNote}
            </p>
            <p style={{ margin: "0 0 0.6rem", fontSize: "0.84rem", color: "var(--v2-ink-muted)" }}>
              <strong>Cross-check:</strong> {active.crossCheck}
            </p>
            <p style={{ margin: 0, fontSize: "0.76rem", fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink-muted)" }}>
              CTS company-use history: End-2024 5.2× → End-2025 5.8× (5.5M vs 0.95M) → End-2026 8.1× (17.0M vs 2.1M).
            </p>
          </div>

          <div style={{ minWidth: 0 }}>
            <p className="acm2-kicker" style={{ marginBottom: "0.35rem" }}>
              Layer 04 illustrative decomposition (single-source product, 30-day crisis)
            </p>
            <div aria-label="State command factor table" style={{ overflowX: "auto" }} tabIndex={0}>
              <table className="acm2-table" style={{ fontSize: "0.78rem" }}>
                <thead>
                  <tr>
                    <th>Conversion factor</th>
                    <th style={{ color: "var(--v2-us)" }}>US</th>
                    <th style={{ color: "var(--v2-cn)" }}>China</th>
                    <th>Empirical / model status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Domestic installed base (M B300e)</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.installedB300e.toFixed(1)}</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.installedB300e.toFixed(1)}</td>
                    <td><EvidenceTag cls="estimated" /></td>
                  </tr>
                  <tr>
                    <td>Software / stack factor</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.workloadStackFactor.toFixed(2)}</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.workloadStackFactor.toFixed(2)}</td>
                    <td><EvidenceTag cls="prior" /></td>
                  </tr>
                  <tr>
                    <td>Operational readiness / utilization</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.utilizationReady.toFixed(2)}</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.utilizationReady.toFixed(2)}</td>
                    <td><EvidenceTag cls="prior" /></td>
                  </tr>
                  <tr>
                    <td>Statutory crisis reach (DPA / Art. 63–64)</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.legalReach.toFixed(2)}</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.legalReach.toFixed(2)}</td>
                    <td><EvidenceTag cls="prior" /></td>
                  </tr>
                  <tr>
                    <td>30-day re-taskability share</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.contractualRetask30d.toFixed(2)}</td>
                    <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.contractualRetask30d.toFixed(2)}</td>
                    <td>
                      <span style={{ display: "inline-flex", gap: "0.25rem", flexWrap: "wrap" }}>
                        <EvidenceTag cls="prior" />
                        <EvidenceTag cls="missing" />
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "0.74rem", color: "var(--v2-ink-muted)", margin: "0.45rem 0 0" }}>
              Exact factor product:{" "}
              <strong>
                {scMetrics.usEffectiveB300e.toFixed(2)}M vs {scMetrics.cnEffectiveB300e.toFixed(2)}M
                effective B300e ({scMetrics.ratio.toFixed(1)}×)
              </strong>
              . Empirical 30-day mobilization shares are <strong>missing</strong> in public records;
              these values are illustrative priors applied once (never double-discounted in the engine).
            </p>
          </div>
        </div>
      </div>

      <figcaption className="acm2-fig-foot">
        <span>
          Sources: <SourceLink label="CTS Net Assessment (Dec 2026)" sourceId="cts-2026-compute" /> ·{" "}
          <SourceLink label="Epoch AI Imports (Dec 2026)" sourceId="epoch-chips-2026" /> ·{" "}
          <SourceLink label="BIS §744.24 FAQ (Dec 2026)" sourceId="bis-ear-744-2026" /> ·{" "}
          <SourceLink label="PRC Defense Mobilization Law (Aug 2026)" sourceId="prc-ndml-2026" />
        </span>
        <span>
          {onSelectLayer
            ? "Selecting layers 02–04 updates the runnable simulation baseline."
            : "Unit: million Nvidia B300-equivalents (dense FP8/INT8, end-2026)."}
        </span>
      </figcaption>
    </figure>
  );
}
