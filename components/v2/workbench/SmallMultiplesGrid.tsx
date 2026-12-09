"use client";

import {
  DOMAINS,
  PARAMS,
  describeRelativeState,
  formatQuarter,
  formatSigned,
  type DomainId,
  type RunResult
} from "@/lib/acm-v2/engine";
import { TrajectorySvg } from "../TrajectoryCharts";
import { SECTOR_SHORT_SUMMARY } from "./workbenchMeta";

export function SmallMultiplesGrid({
  run,
  pinnedRun,
  inspectYear,
  showCutoff,
  onSelectYear,
  onFocusDomain
}: {
  run: RunResult;
  pinnedRun: RunResult | null;
  inspectYear: number;
  showCutoff: boolean;
  onSelectYear: (yr: number) => void;
  onFocusDomain: (d: DomainId) => void;
}) {
  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];

  const endSnap = run.snapshots[run.snapshots.length - 1];
  const swEndUs = endSnap.actors.US.domains.software_cyber.capacity;
  const swEndCn = endSnap.actors.CN.domains.software_cyber.capacity;
  const sciEndUs = endSnap.actors.US.domains.science_materials.capacity;
  const sciEndCn = endSnap.actors.CN.domains.science_materials.capacity;

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "0.5rem 1rem",
          marginBottom: "0.85rem"
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "var(--font-newsreader), Georgia, serif",
              fontSize: "1.22rem",
              fontWeight: 600,
              margin: 0,
              color: "var(--v2-ink)"
            }}
          >
            All five sectors compared ({formatQuarter(snap.year)})
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.84rem",
              color: "var(--v2-ink-muted)",
              margin: "0.2rem 0 0"
            }}
          >
            Notice how the same national compute lead produces rapid divergence in digital software
            while stalling behind physical and clinical timelines elsewhere. Select any sector to
            inspect its bottlenecks.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            gap: "0.9rem",
            fontFamily: "var(--font-ibm-plex-mono), monospace",
            fontSize: "0.74rem",
            color: "var(--v2-ink-muted)"
          }}
        >
          <span style={{ color: "var(--v2-us)" }}>━━ US</span>
          <span style={{ color: "var(--v2-cn)" }}>╍╍ China</span>
          {pinnedRun && <span>┄┄ Pinned</span>}
        </div>
      </div>

      <div className="acm2-multiples-grid">
        {DOMAINS.map((dId) => {
          const meta = PARAMS.domains[dId];
          const usD = snap.actors.US.domains[dId];
          const cnD = snap.actors.CN.domains[dId];
          const rel = describeRelativeState(run, dId, snap.year);

          return (
            <article className="acm2-multiple-card" key={dId}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "0.45rem"
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-newsreader), Georgia, serif",
                      fontSize: "1.02rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      margin: 0,
                      color: "var(--v2-ink)"
                    }}
                  >
                    {meta.shortName}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "0.76rem",
                      lineHeight: 1.38,
                      color: "var(--v2-ink-muted)",
                      margin: "0.2rem 0 0"
                    }}
                  >
                    {SECTOR_SHORT_SUMMARY[dId]}
                  </p>
                </div>
                <button
                  className="acm2-sim-btn acm2-sim-btn-subtle"
                  onClick={() => onFocusDomain(dId)}
                  style={{ minHeight: "28px", padding: "0.18rem 0.5rem", fontSize: "0.76rem", flexShrink: 0 }}
                  type="button"
                >
                  Inspect →
                </button>
              </div>

              <TrajectorySvg
                compact
                domain={dId}
                inspectYear={inspectYear}
                mcBands={null}
                onSelectYear={onSelectYear}
                pinnedRun={pinnedRun}
                run={run}
                showCutoff={showCutoff}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  flexWrap: "wrap",
                  gap: "0.3rem 0.65rem",
                  paddingTop: "0.4rem",
                  borderTop: "1px solid var(--v2-rule)",
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "0.75rem"
                }}
              >
                <span>
                  <span style={{ color: "var(--v2-us)", fontWeight: 500 }}>
                    US {rel.isNormalizedGrowth ? `${formatSigned(rel.usPctChange, 0)}%` : usD.capacity.toFixed(0)}
                  </span>
                  {" · "}
                  <span style={{ color: "var(--v2-cn)", fontWeight: 500 }}>
                    CN {rel.isNormalizedGrowth ? `${formatSigned(rel.cnPctChange, 0)}%` : cnD.capacity.toFixed(0)}
                  </span>
                </span>
                <span style={{ color: "var(--v2-ink-muted)", fontSize: "0.71rem" }}>
                  AI ΔY: {formatSigned(usD.deltaY, 0)} / {formatSigned(cnD.deltaY, 0)}
                </span>
              </div>
            </article>
          );
        })}

        {/* Sixth panel balances the 3x2 grid with a live cross-sector synthesis */}
        <aside
          aria-label="Cross-sector takeaway"
          style={{
            background: "var(--v2-paper)",
            border: "1px solid var(--v2-rule)",
            borderRadius: "3px",
            padding: "0.95rem 1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "0.65rem"
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.73rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "var(--v2-crimson)",
                margin: "0 0 0.35rem"
              }}
            >
              Why sectors diverge
            </p>
            <h3
              style={{
                fontFamily: "var(--font-newsreader), Georgia, serif",
                fontSize: "1.06rem",
                fontWeight: 600,
                lineHeight: 1.25,
                margin: "0 0 0.45rem",
                color: "var(--v2-ink)"
              }}
            >
              Same national compute fleet, five different clocks
            </h3>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.8rem",
                lineHeight: 1.5,
                color: "var(--v2-ink-mid)",
                margin: 0
              }}
            >
              Under your current settings, <strong>Software &amp; Cyber</strong> reaches{" "}
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-us)" }}>
                {(swEndUs / 100).toFixed(1)}×
              </span>{" "}
              (US) and{" "}
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-cn)" }}>
                {(swEndCn / 100).toFixed(1)}×
              </span>{" "}
              (CN) by 2040, while <strong>Science &amp; Materials</strong> reaches{" "}
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-us)" }}>
                {(sciEndUs / 100).toFixed(2)}×
              </span>{" "}
              vs{" "}
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-cn)" }}>
                {(sciEndCn / 100).toFixed(2)}×
              </span>
              .
            </p>
          </div>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.76rem",
              lineHeight: 1.45,
              color: "var(--v2-ink-muted)",
              margin: 0,
              paddingTop: "0.55rem",
              borderTop: "1px solid var(--v2-rule)"
            }}
          >
            Toggle <strong>Broad automation</strong> in the right rail to test what changes if AI
            directly substitutes for physical stages.
          </p>
        </aside>
      </div>
    </div>
  );
}
