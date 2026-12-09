"use client";

import { useState } from "react";
import { COMPUTE_LAYERS, PARAMS, type ComputeLayerId } from "@/lib/acm-v2/engine";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

type MetricBasis = "flop" | "bandwidth" | "epoch";

export function ComputeLayerChart({
  selectedLayer,
  onSelectLayer
}: {
  selectedLayer?: ComputeLayerId;
  onSelectLayer?: (layer: ComputeLayerId) => void;
}) {
  const [internalLayer, setInternalLayer] = useState<ComputeLayerId>("company_used");
  const [basis, setBasis] = useState<MetricBasis>("flop");
  const [postFeb2027, setPostFeb2027] = useState(false);

  const activeId = selectedLayer ?? internalLayer;
  const pickLayer = (id: ComputeLayerId) => {
    setInternalLayer(id);
    onSelectLayer?.(id);
  };

  const active = PARAMS.computeLayers[activeId];
  const scUs = PARAMS.stateCommandFactors.US;
  const scCn = PARAMS.stateCommandFactors.CN;

  const layers = COMPUTE_LAYERS.map((id) => {
    const l = PARAMS.computeLayers[id];
    let ratio = l.headlineRatio;
    const usBar = l.usValue;
    let cnBar = l.cnValue;
    let note = l.shortLabel;

    if (id === "company_used" && postFeb2027) {
      cnBar = 1.55;
      ratio = Number((usBar / cnBar).toFixed(1));
      note = "Post-Feb 2027";
    } else if (basis === "bandwidth") {
      if (id === "allied_mfg") ratio = 44.0;
      if (id === "installed") ratio = 5.6;
    } else if (basis === "epoch") {
      if (id === "allied_mfg") ratio = 25.0;
      if (id === "installed") ratio = 7.6;
    }
    return { id, l, ratio, usBar, cnBar, note };
  });

  const activeDisplay = layers.find((x) => x.id === activeId)!;
  const maxB300 = 22;

  return (
    <figure className="acm2-figure" id="figure-compute-layers">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Figure 1 · Four layers of compute</span>
          <h3 className="acm2-fig-title">
            Changing the denominator moves the US–China ratio from 73× to roughly 5×.
          </h3>
          <p className="acm2-fig-sub">
            Select a layer to inspect its numerator, denominator, and independent cross-check.
            Chip fabrication is not installed stock; corporate use is not state command.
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
          <button
            aria-pressed={postFeb2027}
            className="acm2-btn acm2-btn-crimson"
            onClick={() => setPostFeb2027((v) => !v)}
            title="Apply BIS §744.24 remote-access cutoff window ending 17 Feb 2027"
            type="button"
          >
            {postFeb2027 ? "BIS Rule: Active" : "Toggle post-Feb 2027 BIS rule"}
          </button>
        </div>
      </div>

      {/* Interactive 4-layer strip */}
      <div className="acm2-grid-4" style={{ gap: 0, borderTop: "1px solid var(--v2-rule)", borderBottom: "1px solid var(--v2-rule)" }}>
        {layers.map(({ id, l, ratio, usBar, cnBar, note }, idx) => {
          const isSel = id === activeId;
          const bwMissing = basis === "bandwidth" && id !== "allied_mfg" && id !== "installed";
          const epMissing = basis === "epoch" && id !== "allied_mfg" && id !== "installed";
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
                  0{idx + 1} · {note}
                </span>
                <EvidenceTag cls={l.evidenceClass as EvidenceClass} />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "2.05rem",
                  fontWeight: 500,
                  lineHeight: 1.15,
                  margin: "0.45rem 0 0.25rem",
                  color: isSel ? "var(--v2-crimson)" : "var(--v2-ink)"
                }}
              >
                {bwMissing || epMissing ? "n/a" : `${ratio}×`}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--v2-ink-muted)", minHeight: "2.1em" }}>
                {bwMissing
                  ? "No published bandwidth ratio"
                  : epMissing
                    ? "No Epoch national-use ratio"
                    : basis === "epoch" && id === "allied_mfg"
                      ? "Nvidia vs Huawei (~23M / 0.88M H100e)"
                      : basis === "epoch" && id === "installed"
                        ? "Arrivals 19.8M vs 2.6M H100e"
                        : `${usBar.toFixed(1)}M vs ${cnBar.toFixed(2)}M B300e`}
              </div>

              {/* Paired horizontal direct-scale bars */}
              <div style={{ marginTop: "0.7rem", display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", width: "18px", color: "var(--v2-us)" }}>US</span>
                  <div style={{ flex: 1, height: "7px", background: "var(--v2-ivory-deep)" }}>
                    <div style={{ width: `${Math.min(100, (usBar / maxB300) * 100)}%`, height: "100%", background: "var(--v2-us)" }} />
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", width: "18px", color: "var(--v2-cn)" }}>CN</span>
                  <div style={{ flex: 1, height: "7px", background: "var(--v2-ivory-deep)" }}>
                    <div style={{ width: `${Math.max(1.5, Math.min(100, (cnBar / maxB300) * 100))}%`, height: "100%", background: "var(--v2-cn)" }} />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Layer Detail & 4-Factor State-Command Breakdown */}
      <div className="acm2-figure-bay" style={{ marginTop: "1rem", marginBottom: 0 }}>
        <div className="acm2-grid-2" style={{ gap: "1.5rem" }}>
          <div>
            <p className="acm2-kicker" style={{ marginBottom: "0.25rem" }}>
              Selected layer · {active.label}
            </p>
            <p style={{ margin: "0 0 0.55rem", fontSize: "0.9rem", color: "var(--v2-ink)" }}>
              <strong>Denominator:</strong> {active.denominator}
            </p>
            <p style={{ margin: "0 0 0.55rem", fontSize: "0.86rem", color: "var(--v2-ink-mid)" }}>
              <strong>Uncertainty &amp; alternatives:</strong>{" "}
              {activeId === "company_used" && postFeb2027
                ? `With the BIS §744.24 remote-access rule (effective 19 Nov 2026; 90-day transition ending 17 Feb 2027), offshore rented capacity falls sharply, moving the estimated US:CN ratio from 8.1× toward ~${activeDisplay.ratio}×.`
                : active.ratioNote}
            </p>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--v2-ink-muted)" }}>
              <strong>Cross-check:</strong> {active.crossCheck}
            </p>
          </div>

          <div style={{ minWidth: 0 }}>
            <p className="acm2-kicker" style={{ marginBottom: "0.35rem" }}>
              Why layer 04 is not a single percentage (30-day crisis tier)
            </p>
            <div style={{ overflowX: "auto" }}>
            <table className="acm2-table" style={{ fontSize: "0.78rem" }}>
              <thead>
                <tr>
                  <th>Conversion factor</th>
                  <th style={{ color: "var(--v2-us)" }}>US</th>
                  <th style={{ color: "var(--v2-cn)" }}>China</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Installed base (M B300e)</td>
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
                  <td>Operational utilization</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.utilizationReady.toFixed(2)}</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.utilizationReady.toFixed(2)}</td>
                  <td><EvidenceTag cls="estimated" /></td>
                </tr>
                <tr>
                  <td>Statutory crisis reach</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.legalReach.toFixed(2)}</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.legalReach.toFixed(2)}</td>
                  <td><EvidenceTag cls="prior" /></td>
                </tr>
                <tr>
                  <td>30-day technical re-task</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scUs.contractualRetask30d.toFixed(2)}</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{scCn.contractualRetask30d.toFixed(2)}</td>
                  <td><EvidenceTag cls="missing" /></td>
                </tr>
              </tbody>
            </table>
            </div>
            <p style={{ fontSize: "0.74rem", color: "var(--v2-ink-muted)", margin: "0.45rem 0 0" }}>
              Illustrative product: <strong>4.91M vs 0.91M effective B300e</strong> (~5.4×). US denial leverage
              (export licenses, cloud KYC) substantially exceeds its tested requisition power; China&apos;s
              Aug 2026 revised Defense Mobilization Law grants broad legal authority while stack heterogeneity
              penalizes pooled training.
            </p>
          </div>
        </div>
      </div>

      <figcaption className="acm2-fig-foot">
        <span>
          Sources: <SourceLink label="CTS Net Assessment (Dec 2026)" sourceId="cts-2026-compute" /> ·{" "}
          <SourceLink label="Epoch AI Shipments (Dec 2026)" sourceId="epoch-chips-2026" /> ·{" "}
          <SourceLink label="BIS §744.24 (Nov 2026)" sourceId="bis-ear-744-2026" /> ·{" "}
          <SourceLink label="PRC Defense Mobilization Law (Aug 2026)" sourceId="prc-ndml-2026" />
        </span>
        <span>
          {onSelectLayer
            ? "Clicking a layer above updates the active simulation start."
            : "Unit: million Nvidia B300-equivalents (dense FP8/INT8)."}
        </span>
      </figcaption>
    </figure>
  );
}
