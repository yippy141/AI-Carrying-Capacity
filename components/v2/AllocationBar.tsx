"use client";

import { PARAMS, type Allocation, type AllocKey } from "@/lib/acm-v2/engine";

export function AllocationBar({
  actorLabel,
  actorColor,
  allocation,
  totalUsableB300e,
  onChangeRd,
  onChangeScience,
  onChangeIndustrial,
  onChangeCyber,
  vcadCapActive,
  onToggleVcad,
  compact = false
}: {
  actorLabel: string;
  actorColor: string;
  allocation: Allocation;
  totalUsableB300e: number;
  onChangeRd: (next: number) => void;
  onChangeScience?: (next: number) => void;
  onChangeIndustrial?: (next: number) => void;
  onChangeCyber?: (next: number) => void;
  vcadCapActive?: boolean;
  onToggleVcad?: () => void;
  compact?: boolean;
}) {
  const buckets = PARAMS.allocationBuckets;
  const rdPct = Math.round(allocation.capabilities_rd * 100);

  return (
    <div style={{ marginBottom: compact ? "0.85rem" : "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.35rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.55rem" }}>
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
            {totalUsableB300e.toFixed(1)}M usable B300e (2025 start)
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
            {vcadCapActive ? "VCAD 20% R&D Cap: ON" : "Apply VCAD 20% R&D Cap"}
          </button>
        )}
      </div>

      {/* Stacked proportional compute-disclosure rectangle (inspired by print allocation schematics) */}
      <div
        aria-label={`${actorLabel} compute allocation summing to 100%`}
        style={{
          display: "flex",
          width: "100%",
          height: compact ? "58px" : "88px",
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
      <div style={{ marginTop: "0.35rem" }}>
        <div className="acm2-slider-note">
          <span>← More downstream use &amp; safety</span>
          <span style={{ color: "var(--v2-crimson)", fontWeight: 500 }}>
            Capabilities R&amp;D: {rdPct}% {vcadCapActive ? "(capped at 20%)" : ""}
          </span>
          <span>Faster frontier R&amp;D →</span>
        </div>
        <input
          aria-label={`${actorLabel} capabilities R&D share`}
          className="acm2-range acm2-range-crimson"
          disabled={Boolean(vcadCapActive)}
          max={0.72}
          min={0.08}
          onChange={(e) => onChangeRd(Number(e.target.value))}
          step={0.01}
          type="range"
          value={allocation.capabilities_rd}
        />
      </div>

      {/* Optional fine-grained split */}
      {!compact && onChangeScience && onChangeIndustrial && onChangeCyber && (
        <div className="acm2-grid-3" style={{ gap: "0.85rem", marginTop: "0.35rem" }}>
          <label style={{ fontSize: "0.74rem", color: "var(--v2-ink-mid)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Science R&amp;D</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{Math.round(allocation.science_rd * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.4}
              min={0.04}
              onChange={(e) => onChangeScience(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.science_rd}
            />
          </label>
          <label style={{ fontSize: "0.74rem", color: "var(--v2-ink-mid)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Industrial inference</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{Math.round(allocation.industrial_inference * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.65}
              min={0.08}
              onChange={(e) => onChangeIndustrial(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.industrial_inference}
            />
          </label>
          <label style={{ fontSize: "0.74rem", color: "var(--v2-ink-mid)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Cyber / strategic</span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{Math.round(allocation.strategic_cyber * 100)}%</span>
            </div>
            <input
              className="acm2-range"
              max={0.35}
              min={0.03}
              onChange={(e) => onChangeCyber(Number(e.target.value))}
              step={0.01}
              type="range"
              value={allocation.strategic_cyber}
            />
          </label>
        </div>
      )}

      {/* Compact inline legend with exact percentages */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem 1rem", marginTop: "0.25rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
        {buckets.map((b) => (
          <span key={b.key} style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
            <i style={{ display: "inline-block", width: "8px", height: "8px", background: b.color, border: b.key === "safety_idle" ? "1px solid var(--v2-ink-muted)" : "none" }} />
            {b.shortLabel} {Math.round(allocation[b.key as AllocKey] * 100)}%
          </span>
        ))}
      </div>
    </div>
  );
}
