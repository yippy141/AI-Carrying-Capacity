"use client";

import {
  DOMAINS,
  PARAMS,
  type ControlDiffItem,
  type DomainId,
  type ViewTab
} from "@/lib/acm-v2/engine";
import {
  PRESET_DISPLAY,
  PRESET_GROUPS,
  VIEW_TABS,
  formatDiffItem,
  getPresetById
} from "./workbenchMeta";

export function ScenarioToolbar({
  presetId,
  diffs,
  allSectors,
  domain,
  view,
  hasPinnedRun,
  copyStatus,
  fallbackUrl,
  onSelectPreset,
  onRestorePreset,
  onSelectAllSectors,
  onSelectDomain,
  onSelectView,
  onTogglePin,
  onReset,
  onCopyShare,
  onDismissFallback
}: {
  presetId: string;
  diffs: ControlDiffItem[];
  allSectors: boolean;
  domain: DomainId;
  view: ViewTab;
  hasPinnedRun: boolean;
  copyStatus: "idle" | "copied" | "fallback";
  fallbackUrl: string;
  onSelectPreset: (id: string) => void;
  onRestorePreset: () => void;
  onSelectAllSectors: () => void;
  onSelectDomain: (d: DomainId) => void;
  onSelectView: (v: ViewTab) => void;
  onTogglePin: () => void;
  onReset: () => void;
  onCopyShare: () => void;
  onDismissFallback: () => void;
}) {
  const activePreset = getPresetById(presetId);
  const presetInfo = PRESET_DISPLAY[presetId];
  const isModified = diffs.length > 0;

  return (
    <section aria-label="Scenario controls and navigation">
      {/* Row 1: Compact simulator title, grouped experiment selector, and quiet utility actions */}
      <div className="acm2-sim-topbar">
        <div className="acm2-sim-topbar-left">
          <h1 className="acm2-sim-title">Scenario Simulator</h1>
          <label
            htmlFor="scenario-preset-select"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.84rem",
              color: "var(--v2-ink-muted)"
            }}
          >
            <span>Scenario</span>
            <select
              className="acm2-sim-select"
              id="scenario-preset-select"
              onChange={(e) => onSelectPreset(e.target.value)}
              value={presetId}
            >
              {PRESET_GROUPS.map((grp) => (
                <optgroup key={grp.groupLabel} label={grp.groupLabel}>
                  {grp.presetIds.map((pid) => {
                    const p = getPresetById(pid);
                    const label = PRESET_DISPLAY[pid]?.label ?? p.name;
                    return (
                      <option key={pid} value={pid}>
                        {label}
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
          </label>
        </div>

        <div className="acm2-sim-actions acm2-no-print">
          <button
            aria-pressed={hasPinnedRun}
            className="acm2-sim-btn"
            onClick={onTogglePin}
            title="Overlay your current run as dashed ghost lines while testing other changes"
            type="button"
          >
            {hasPinnedRun ? "Clear comparison" : "Compare run"}
          </button>
          <button
            className="acm2-sim-btn acm2-sim-btn-subtle"
            onClick={onReset}
            type="button"
          >
            Reset
          </button>
          <button
            className="acm2-sim-btn"
            onClick={onCopyShare}
            type="button"
          >
            {copyStatus === "copied" ? "Link copied ✓" : "Share link"}
          </button>
        </div>
      </div>

      {/* Explicit fallback URL box if browser blocks clipboard writes */}
      {copyStatus === "fallback" && fallbackUrl && (
        <div
          style={{
            marginTop: "0.55rem",
            padding: "0.5rem 0.75rem",
            background: "var(--v2-surface)",
            border: "1px solid var(--v2-rule-strong)",
            borderRadius: "3px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.82rem"
          }}
        >
          <label htmlFor="share-url-fallback" style={{ color: "var(--v2-ink-mid)" }}>
            Copy scenario URL:
          </label>
          <input
            id="share-url-fallback"
            onFocus={(e) => e.currentTarget.select()}
            readOnly
            style={{
              flex: "1 1 260px",
              padding: "0.3rem 0.5rem",
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "0.75rem",
              background: "var(--v2-paper)",
              border: "1px solid var(--v2-rule)"
            }}
            type="text"
            value={fallbackUrl}
          />
          <button
            className="acm2-sim-btn"
            onClick={onDismissFallback}
            style={{ minHeight: "30px", padding: "0.2rem 0.55rem", fontSize: "0.78rem" }}
            type="button"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Row 2: Sector switcher (including All 5 sectors overview) + analytical view tabs */}
      <div className="acm2-sim-subbar">
        <div aria-label="Sector selection" className="acm2-sector-pills" role="group">
          <button
            aria-pressed={allSectors}
            className="acm2-sector-pill"
            onClick={onSelectAllSectors}
            type="button"
          >
            All 5 sectors
          </button>
          {DOMAINS.map((dId) => (
            <button
              aria-pressed={!allSectors && domain === dId}
              className="acm2-sector-pill"
              key={dId}
              onClick={() => onSelectDomain(dId)}
              type="button"
            >
              {PARAMS.domains[dId].shortName}
            </button>
          ))}
        </div>

        {!allSectors && (
          <div aria-label="Analytical views" className="acm2-view-tabs" role="tablist">
            {VIEW_TABS.map((t) => (
              <button
                aria-controls={`acm2-panel-${t.id}`}
                aria-selected={view === t.id}
                className="acm2-view-tab"
                id={`acm2-tab-${t.id}`}
                key={t.id}
                onClick={() => onSelectView(t.id)}
                role="tab"
                type="button"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Transparent state indicator: explicit Modified diff strip OR quiet 1-line scenario description */}
      {isModified ? (
        <div className="acm2-diff-banner" role="status">
          <div className="acm2-diff-chips">
            <strong style={{ color: "var(--v2-crimson)", fontWeight: 600 }}>
              Modified from {presetInfo?.label ?? activePreset.name}
            </strong>
            {diffs.slice(0, 5).map((item) => (
              <span className="acm2-diff-chip" key={item.key}>
                {formatDiffItem(item)}
              </span>
            ))}
            {diffs.length > 5 && (
              <span className="acm2-diff-chip">+{diffs.length - 5} more</span>
            )}
          </div>
          <button
            className="acm2-sim-btn"
            onClick={onRestorePreset}
            style={{ minHeight: "28px", padding: "0.18rem 0.6rem", fontSize: "0.78rem" }}
            type="button"
          >
            Restore preset
          </button>
        </div>
      ) : (
        <div className="acm2-rationale-bar">
          <span>
            <strong style={{ color: "var(--v2-ink)", fontWeight: 600 }}>
              {presetInfo?.label ?? activePreset.name}:
            </strong>{" "}
            {presetInfo?.shortDesc ?? activePreset.tagline}
          </span>
          <span style={{ fontSize: "0.76rem", color: "var(--v2-ink-muted)" }}>
            Conditional scenario output (2026 Q4–2040 Q4) · Not an empirical forecast
          </span>
        </div>
      )}
    </section>
  );
}
