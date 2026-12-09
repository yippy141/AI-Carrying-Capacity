"use client";

import { PARAMS, type Allocation, type AllocKey } from "@/lib/acm-v2/engine";

export function AllocationBar({
  actorLabel,
  actorColor,
  allocation,
  totalUsableB300e,
  periodLabel = "2027 Q1",
  onChangeRd,
  onChangeScience,
  onChangeIndustrial,
  onChangeCyber,
  vcadCapActive,
  onToggleVcad,
  compact = false,
  stackedSliders = false
}: {
  actorLabel: string;
  actorColor: string;
  allocation: Allocation;
  totalUsableB300e: number;
  periodLabel?: string;
  onChangeRd: (next: number) => void;
  onChangeScience?: (next: number) => void;
  onChangeIndustrial?: (next: number) => void;
  onChangeCyber?: (next: number) => void;
  vcadCapActive?: boolean;
  onToggleVcad?: () => void;
  compact?: boolean;
  stackedSliders?: boolean;
}) {
  const buckets = PARAMS.allocationBuckets;
  const rdPct = Math.round(allocation.capabilities_rd * 100);

  return (
    <div style={{ marginBottom: compact ? "0.85rem" : "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.35rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.55rem", flexWrap: "wrap" }}>
          <span
            style={{
              display: "inline-block",
              width: "9px",
              height: "9px",
              background: actorColor
            }}
          />
          <strong style={{ fontSize: "0.88rem", fontWeight: 600 }}>{actorLabel}</strong>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>
            {totalUsableB300e.toFixed(2)}M usable B300e ({periodLabel})
          </span>
        </div>
        {onToggleVcad && (
          <button
            aria-pressed={Boolean(vcadCapActive)}
            className="acm2-btn acm2-btn-crimson"
            onClick={onToggleVcad}
            style={{ padding: "0.24rem 0.6rem", fontSize: "0.7rem" }}
            type="button"
          >
            {vcadCapActive ? "VCAD 20% R&D Cap (2027 Q1+): ON" : "Apply VCAD 20% R&D Cap (2027 Q1+)"}
          </button>
        )}
      </div>

      {/* Stacked proportional compute allocation bar (strictly conserved to 100% across domains, R&D, safety) */}
      <div
        aria-label={`${actorLabel} compute allocation summing strictly to 100%`}
        style={{
          display: "flex",
          width: "100%",
          height: compact ? "58px" : "84px",
          border: "1px solid var(--v2-rule-strong)",
          overflow: "hidden"
        }}
      >
        {buckets.map((b) => {
          const share = allocation[b.key as AllocKey];
          const pct = share * 100;
          const showFull = pct >= 14;
          const showPctOnly = pct >= 7 && pct < 14;
          return (
            <div
              key={b.key}
              style={{
                width: `${pct}%`,
                background: b.color,
                color: b.textColor,
                borderRight: "1px solid rgba(249,247,242,0.45)",
                padding: compact ? "0.3rem 0.4rem" : "0.45rem 0.55rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
                transition: "width 140ms ease-out"
              }}
              title={`${b.label}: ${pct.toFixed(1)}% (${(totalUsableB300e * share).toFixed(2)}M B300e)`}
            >
              {showFull && (
                <>
                  <span style={{ fontSize: compact ? "0.66rem" : "0.72rem", fontWeight: 600, lineHeight: 1.15 }}>
                    {b.shortLabel}
                  </span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: compact ? "0.72rem" : "0.86rem", fontWeight: 500 }}>
                    {Math.round(pct)}%
                  </span>
                </>
              )}
              {showPctOnly && (
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", marginTop: "auto" }}>
                  {Math.round(pct)}%
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Primary bottom rail directly mutating Capabilities R&D share */}
      <div style={{ marginTop: "0.45rem" }}>
        {stackedSliders ? (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.4rem", fontFamily: "var(--font-inter), sans-serif", fontSize: "0.82rem" }}>
            <span style={{ color: "var(--v2-crimson)", fontWeight: 600 }}>
              Frontier R&amp;D {vcadCapActive ? "(capped at 20%)" : "share"}
            </span>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-crimson)", fontWeight: 500 }}>
              {rdPct}%
            </span>
          </div>
        ) : (
          <div className="acm2-slider-note">
            <span>← More downstream serving &amp; safety</span>
            <span style={{ color: "var(--v2-crimson)", fontWeight: 500 }}>
              Capabilities R&amp;D: {rdPct}% {vcadCapActive ? "(capped at 20% from 2027 Q1)" : ""}
            </span>
            <span>Faster frontier R&amp;D →</span>
          </div>
        )}
        <input
          aria-label={`${actorLabel} capabilities R&D share`}
          className="acm2-range acm2-range-crimson"
          disabled={Boolean(vcadCapActive)}
          max={0.75}
          min={0.0}
          onChange={(e) => onChangeRd(Number(e.target.value))}
          step={0.01}
          type="range"
          value={allocation.capabilities_rd}
        />
        {stackedSliders && (
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-inter), sans-serif", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
            <span>← More deployment &amp; safety</span>
            <span>More frontier R&amp;D →</span>
          </div>
        )}
      </div>

      {/* Fine-grained bucket split (available symmetrically for both US and China) */}
      {!compact && onChangeScience && onChangeIndustrial && onChangeCyber && (
        <div
          className={stackedSliders ? undefined : "acm2-grid-3"}
          style={
            stackedSliders
              ? { display: "flex", flexDirection: "column", gap: "0.55rem", marginTop: "0.45rem" }
              : { gap: "0.85rem", marginTop: "0.35rem" }
          }
        >
          <label style={{ fontSize: "0.82rem", color: "var(--v2-ink-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Science &amp; Biomed (50/50 split)</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink)" }}>{Math.round(allocation.science_rd * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.45}
              min={0.02}
              onChange={(e) => onChangeScience(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.science_rd}
            />
          </label>
          <label style={{ fontSize: "0.82rem", color: "var(--v2-ink-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Industry &amp; Grid (62/38 split)</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink)" }}>{Math.round(allocation.industrial_inference * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.65}
              min={0.05}
              onChange={(e) => onChangeIndustrial(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.industrial_inference}
            />
          </label>
          <label style={{ fontSize: "0.82rem", color: "var(--v2-ink-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Software &amp; Cyber (100%)</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink)" }}>{Math.round(allocation.strategic_cyber * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.4}
              min={0.02}
              onChange={(e) => onChangeCyber(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.strategic_cyber}
            />
          </label>
        </div>
      )}

      {/* Compact inline legend */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem 1rem", marginTop: "0.25rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
        {buckets.map((b) => (
          <span key={b.key} style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
            <i style={{ display: "inline-block", width: "8px", height: "8px", background: b.color, border: b.key === "safety_assurance" ? "1px solid var(--v2-ink-muted)" : "none" }} />
            {b.shortLabel} {Math.round(allocation[b.key as AllocKey] * 100)}%
          </span>
        ))}
      </div>
    </div>
  );
}
