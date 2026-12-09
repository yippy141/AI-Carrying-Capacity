"use client";

import {
  PARAMS,
  describeRelativeState,
  formatQuarter,
  formatSigned,
  formatYearMonth,
  type DomainId,
  type RunResult
} from "@/lib/acm-v2/engine";

export function OutcomeHeadline({
  run,
  unpacedComparison,
  domain,
  inspectYear
}: {
  run: RunResult;
  unpacedComparison: RunResult | null;
  domain: DomainId;
  inspectYear: number;
}) {
  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];

  const usD = snap.actors.US.domains[domain];
  const cnD = snap.actors.CN.domains[domain];
  const rel = describeRelativeState(run, domain, snap.year);
  const domainMeta = PARAMS.domains[domain];

  const maxGrowthBar = Math.max(25, Math.abs(rel.usPctChange), Math.abs(rel.cnPctChange));
  const maxDeltaBar = Math.max(15, Math.abs(usD.deltaY), Math.abs(cnD.deltaY));

  const pacingDelayMonths =
    unpacedComparison &&
    run.milestones.US.cap4x !== null &&
    unpacedComparison.milestones.US.cap4x !== null
      ? Math.round((run.milestones.US.cap4x - unpacedComparison.milestones.US.cap4x) * 12)
      : null;

  return (
    <div className="acm2-outcome-head">
      {/* Left: Plain-English Sector Verdict */}
      <div style={{ minWidth: 0 }}>
        <h2
          style={{
            fontFamily: "var(--font-newsreader), Georgia, serif",
            fontSize: "1.22rem",
            fontWeight: 600,
            lineHeight: 1.2,
            margin: "0 0 0.25rem",
            color: "var(--v2-ink)"
          }}
        >
          {domainMeta.name}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.86rem",
            lineHeight: 1.48,
            color: "var(--v2-ink-mid)",
            margin: 0
          }}
        >
          {rel.headline}
        </p>
        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.79rem",
            lineHeight: 1.45,
            color: "var(--v2-ink-muted)",
            margin: "0.25rem 0 0"
          }}
        >
          {rel.crossoverSentence} {rel.catchUpSentence}
        </p>
        <div className="acm2-outcome-pills">
          <span title="Estimated capacity retained if foreign chips, cloud, and rare-earth supply are cut off">
            Supply-cutoff retained:{" "}
            <strong style={{ color: "var(--v2-us)" }}>US {usD.cutoffHaircut.toFixed(0)}</strong>
            {" / "}
            <strong style={{ color: "var(--v2-cn)" }}>CN {cnD.cutoffHaircut.toFixed(0)}</strong>
          </span>
          <span title="National upstream AI capability milestone across all sectors — not specific to this single sector">
            National 4× AI milestone:{" "}
            <strong>US {formatYearMonth(run.milestones.US.cap4x)}</strong>
            {" · "}
            <strong>CN {formatYearMonth(run.milestones.CN.cap4x)}</strong>
            {pacingDelayMonths !== null && pacingDelayMonths > 0 && (
              <span style={{ color: "var(--v2-crimson)", marginLeft: "0.35rem" }}>
                (+{pacingDelayMonths} mo under R&amp;D cap)
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Right: Visual Side-by-Side Comparison of Total Growth vs Marginal AI Contribution */}
      <div className="acm2-outcome-pair">
        <div className="acm2-metric-block">
          <div className="acm2-metric-kicker">
            {rel.isNormalizedGrowth
              ? `Total growth by ${formatQuarter(snap.year)}`
              : `Stylized level (${formatQuarter(snap.year)})`}
          </div>
          <div className="acm2-metric-vals">
            <span style={{ color: "var(--v2-us)" }}>
              {rel.isNormalizedGrowth
                ? `${formatSigned(rel.usPctChange, 0)}%`
                : usD.capacity.toFixed(0)}
            </span>
            <span style={{ color: "var(--v2-ink-muted)", fontSize: "0.85rem" }}>vs</span>
            <span style={{ color: "var(--v2-cn)" }}>
              {rel.isNormalizedGrowth
                ? `${formatSigned(rel.cnPctChange, 0)}%`
                : cnD.capacity.toFixed(0)}
            </span>
          </div>
          <div className="acm2-mini-bars" aria-hidden="true">
            <div className="acm2-mini-bar-row">
              <span style={{ color: "var(--v2-us)" }}>US</span>
              <div className="acm2-mini-bar-track">
                <div
                  style={{
                    width: `${Math.min(100, (Math.max(0, rel.usPctChange) / maxGrowthBar) * 100)}%`,
                    height: "100%",
                    background: "var(--v2-us)"
                  }}
                />
              </div>
            </div>
            <div className="acm2-mini-bar-row">
              <span style={{ color: "var(--v2-cn)" }}>CN</span>
              <div className="acm2-mini-bar-track">
                <div
                  style={{
                    width: `${Math.min(100, (Math.max(0, rel.cnPctChange) / maxGrowthBar) * 100)}%`,
                    height: "100%",
                    background: "var(--v2-cn)"
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="acm2-metric-block">
          <div
            className="acm2-metric-kicker"
            title="Index points above a matched counterfactual whose AI stays frozen at late-2026 capability"
          >
            From post-2026 AI (ΔY)
          </div>
          <div className="acm2-metric-vals">
            <span style={{ color: "var(--v2-us)" }}>{formatSigned(usD.deltaY, 0)}</span>
            <span style={{ color: "var(--v2-ink-muted)", fontSize: "0.85rem" }}>vs</span>
            <span style={{ color: "var(--v2-cn)" }}>{formatSigned(cnD.deltaY, 0)}</span>
          </div>
          <div className="acm2-mini-bars" aria-hidden="true">
            <div className="acm2-mini-bar-row">
              <span style={{ color: "var(--v2-us)" }}>US</span>
              <div className="acm2-mini-bar-track">
                <div
                  style={{
                    width: `${Math.min(100, (Math.max(0, usD.deltaY) / maxDeltaBar) * 100)}%`,
                    height: "100%",
                    background: "var(--v2-us)",
                    opacity: 0.82
                  }}
                />
              </div>
            </div>
            <div className="acm2-mini-bar-row">
              <span style={{ color: "var(--v2-cn)" }}>CN</span>
              <div className="acm2-mini-bar-track">
                <div
                  style={{
                    width: `${Math.min(100, (Math.max(0, cnD.deltaY) / maxDeltaBar) * 100)}%`,
                    height: "100%",
                    background: "var(--v2-cn)",
                    opacity: 0.82
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
