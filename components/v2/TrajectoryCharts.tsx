"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent } from "react";
import {
  DOMAINS,
  PARAMS,
  formatQuarter,
  formatSigned,
  type Actor,
  type DomainId,
  type InputSensitivityItem,
  type MonteCarloBand,
  type RunResult,
  type TornadoBar
} from "@/lib/acm-v2/engine";
import { MACRO_BENCHMARK_GROUPS } from "@/lib/acm-v2/sources";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

function niceMax(val: number): number {
  if (val <= 10) return Math.ceil(val);
  const exp = Math.floor(Math.log10(val));
  const base = Math.pow(10, exp);
  const frac = val / base;
  const step =
    frac <= 1.2
      ? 1.2
      : frac <= 1.5
        ? 1.5
        : frac <= 2
          ? 2
          : frac <= 2.5
            ? 2.5
            : frac <= 3
              ? 3
              : frac <= 4
                ? 4
                : frac <= 5
                  ? 5
                  : frac <= 6
                    ? 6
                    : frac <= 8
                      ? 8
                      : 10;
  return step * base;
}

function fmtNum(v: number): string {
  if (Math.abs(v) < 1e-6) return "0";
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString("en-US");
  if (Math.abs(v) >= 50 || Math.abs(v - Math.round(v)) < 0.05) return Math.round(v).toString();
  return v.toFixed(1);
}

/** Compute the clean nice Y-axis ceiling for a trajectory (exported so Lock Y-axis can freeze it). */
export function computeTrajectoryYMax(
  run: RunResult,
  pinnedRun: RunResult | null,
  mcBands: MonteCarloBand[] | null,
  domain: DomainId
): number {
  let rawMax = 120;
  for (const s of run.snapshots) {
    rawMax = Math.max(
      rawMax,
      s.actors.US.domains[domain].capacity,
      s.actors.CN.domains[domain].capacity
    );
  }
  if (pinnedRun) {
    for (const s of pinnedRun.snapshots) {
      rawMax = Math.max(
        rawMax,
        s.actors.US.domains[domain].capacity,
        s.actors.CN.domains[domain].capacity
      );
    }
  }
  if (mcBands) {
    for (const b of mcBands) {
      rawMax = Math.max(rawMax, b.usP90, b.cnP90);
    }
  }
  return niceMax(rawMax * 1.08);
}

export function TrajectorySvg({
  run,
  pinnedRun,
  mcBands,
  domain,
  inspectYear,
  showCutoff,
  lockedYMax = null,
  onSelectYear,
  compact = false,
  height = 278
}: {
  run: RunResult;
  pinnedRun: RunResult | null;
  mcBands: MonteCarloBand[] | null;
  domain: DomainId;
  inspectYear: number;
  showCutoff: boolean;
  lockedYMax?: number | null;
  onSelectYear?: (year: number) => void;
  compact?: boolean;
  height?: number;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  // Compact viewBox keeps SVG labels crisp across 1440px desktop and 390px mobile
  const W = compact ? 380 : 600;
  const H = compact ? 186 : height;
  const padL = compact ? 40 : 48;
  const padR = compact ? 64 : 88;
  const padT = compact ? 18 : 26;
  const padB = compact ? 26 : 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const startYr = PARAMS.startYear;
  const endYr = PARAMS.endYear;
  const spanYr = endYr - startYr;

  const snaps = run.snapshots;
  const autoYMax = computeTrajectoryYMax(run, pinnedRun, mcBands, domain);
  const yMax = lockedYMax !== null && lockedYMax > 0 ? Math.max(lockedYMax, 120) : autoYMax;

  const xOf = (yr: number) => padL + ((yr - startYr) / spanYr) * plotW;
  const yOf = (v: number) => padT + plotH - (Math.min(yMax * 1.08, Math.max(0, v)) / yMax) * plotH;

  const clientXToQuarter = (clientX: number): number | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * W;
    const frac = Math.min(1, Math.max(0, (svgX - padL) / plotW));
    const rawYr = startYr + frac * spanYr;
    const qYr = Math.round(rawYr * 4) / 4;
    return Math.min(endYr, Math.max(startYr, qYr));
  };

  const handlePointerDown = (e: ReactPointerEvent<SVGRectElement>) => {
    if (!onSelectYear) return;
    draggingRef.current = true;
    const q = clientXToQuarter(e.clientX);
    if (q !== null) onSelectYear(q);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic click events without active pointer id
    }
  };

  const handlePointerMove = (e: ReactPointerEvent<SVGRectElement>) => {
    if (!onSelectYear || !draggingRef.current) return;
    const q = clientXToQuarter(e.clientX);
    if (q !== null) onSelectYear(q);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleClick = (e: ReactMouseEvent<SVGRectElement>) => {
    if (!onSelectYear) return;
    const q = clientXToQuarter(e.clientX);
    if (q !== null) onSelectYear(q);
  };

  const linePath = (pts: Array<[number, number]>) =>
    pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  const areaPath = (top: Array<[number, number]>, bot: Array<[number, number]>) => {
    const rev = [...bot].reverse();
    return (
      top.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") +
      " " +
      rev.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(" ") +
      " Z"
    );
  };

  const usPts: Array<[number, number]> = snaps.map((s) => [
    xOf(s.year),
    yOf(s.actors.US.domains[domain].capacity)
  ]);
  const cnPts: Array<[number, number]> = snaps.map((s) => [
    xOf(s.year),
    yOf(s.actors.CN.domains[domain].capacity)
  ]);

  const last = snaps[snaps.length - 1];
  const endUsVal = last.actors.US.domains[domain].capacity;
  const endCnVal = last.actors.CN.domains[domain].capacity;
  let endUsY = yOf(endUsVal);
  let endCnY = yOf(endCnVal);
  const minGap = compact ? 15 : 17;
  if (Math.abs(endUsY - endCnY) < minGap) {
    const mid = (endUsY + endCnY) / 2;
    if (endUsVal >= endCnVal) {
      endUsY = mid - minGap / 2;
      endCnY = mid + minGap / 2;
    } else {
      endCnY = mid - minGap / 2;
      endUsY = mid + minGap / 2;
    }
  }

  const ticks = compact ? [0, 0.5, 1].map((f) => f * yMax) : [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const years = compact ? [2027, 2033, 2040] : [2027, 2030, 2033, 2036, 2040];
  const cross = run.crossovers[domain];
  const inspSnap =
    snaps.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    snaps.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    snaps[snaps.length - 1];
  const inspX = xOf(inspSnap.year);

  return (
    <svg
      aria-label={`${PARAMS.domains[domain].name} scenario trajectory 2026 Q4 to 2040 Q4`}
      ref={svgRef}
      role="img"
      style={{ width: "100%", height: "auto", display: "block", userSelect: "none" }}
      viewBox={`0 0 ${W} ${H}`}
    >
      {/* Horizontal hairlines */}
      {ticks.map((t, i) => {
        const y = yOf(t);
        return (
          <g key={i}>
            <line
              stroke={i === 0 ? "#1e2124" : "#e7e3da"}
              strokeWidth={i === 0 ? 1.15 : 0.85}
              x1={padL}
              x2={padL + plotW}
              y1={y}
              y2={y}
            />
            <text
              fill="#5a6066"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize={compact ? "10.5" : "11"}
              textAnchor="end"
              x={padL - 7}
              y={y + 3.5}
            >
              {fmtNum(t)}
            </text>
          </g>
        );
      })}

      {/* Year ticks */}
      {years.map((yr) => (
        <text
          fill="#5a6066"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize={compact ? "10.5" : "11"}
          key={yr}
          textAnchor="middle"
          x={xOf(yr)}
          y={padT + plotH + (compact ? 17 : 20)}
        >
          {yr}
        </text>
      ))}

      {/* Post-Feb 2027 BIS remote-access deadline marker */}
      {!compact && run.controls.bisRemoteRuleActive && run.controls.computeLayer === "company_used" && (
        <g>
          <line
            stroke="#8c6239"
            strokeDasharray="2 3"
            strokeWidth={1}
            x1={xOf(2027.0)}
            x2={xOf(2027.0)}
            y1={padT}
            y2={padT + plotH}
          />
          <text
            fill="#734c0d"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fontSize="9.5"
            x={xOf(2027.0) + 4}
            y={padT + 10}
          >
            BIS 2027 Q1
          </text>
        </g>
      )}

      {/* Seeded Monte Carlo P10-P90 and P25-P75 fans */}
      {mcBands && (
        <g>
          <path
            d={areaPath(
              mcBands.map((b) => [xOf(b.year), yOf(b.usP90)]),
              mcBands.map((b) => [xOf(b.year), yOf(b.usP10)])
            )}
            fill="rgba(31, 78, 121, 0.08)"
          />
          <path
            d={areaPath(
              mcBands.map((b) => [xOf(b.year), yOf(b.usP75)]),
              mcBands.map((b) => [xOf(b.year), yOf(b.usP25)])
            )}
            fill="rgba(31, 78, 121, 0.14)"
          />
          <path
            d={areaPath(
              mcBands.map((b) => [xOf(b.year), yOf(b.cnP90)]),
              mcBands.map((b) => [xOf(b.year), yOf(b.cnP10)])
            )}
            fill="rgba(166, 58, 36, 0.08)"
          />
          <path
            d={areaPath(
              mcBands.map((b) => [xOf(b.year), yOf(b.cnP75)]),
              mcBands.map((b) => [xOf(b.year), yOf(b.cnP25)])
            )}
            fill="rgba(166, 58, 36, 0.14)"
          />
        </g>
      )}

      {/* Structural-choice 4-variant range whiskers omitted from main SVG scale so rival broad_automation
          ceilings do not crush the active trajectory; shown as a concise text comparison below the chart. */}

      {/* Pinned comparison ghost lines */}
      {pinnedRun && (
        <g opacity={0.48}>
          <path
            d={linePath(
              pinnedRun.snapshots.map((s) => [
                xOf(s.year),
                yOf(s.actors.US.domains[domain].capacity)
              ])
            )}
            fill="none"
            stroke="#1f4e79"
            strokeDasharray="3 4"
            strokeWidth={1.4}
          />
          <path
            d={linePath(
              pinnedRun.snapshots.map((s) => [
                xOf(s.year),
                yOf(s.actors.CN.domains[domain].capacity)
              ])
            )}
            fill="none"
            stroke="#a63a24"
            strokeDasharray="3 4"
            strokeWidth={1.4}
          />
        </g>
      )}

      {/* Illustrative static dependency haircuts */}
      {showCutoff && (
        <g>
          <path
            d={linePath(
              snaps.map((s) => [
                xOf(s.year),
                yOf(s.actors.US.domains[domain].cutoffHaircut)
              ])
            )}
            fill="none"
            stroke="#1f4e79"
            strokeDasharray="1.5 3"
            strokeWidth={1.5}
          />
          <path
            d={linePath(
              snaps.map((s) => [
                xOf(s.year),
                yOf(s.actors.CN.domains[domain].cutoffHaircut)
              ])
            )}
            fill="none"
            stroke="#a63a24"
            strokeDasharray="1.5 3"
            strokeWidth={1.5}
          />
        </g>
      )}

      {/* Crossover dotted hairline */}
      {!compact && cross !== null && (
        <g>
          <line
            stroke="#7c1d1d"
            strokeDasharray="2 2"
            strokeWidth={1}
            x1={xOf(cross)}
            x2={xOf(cross)}
            y1={padT + 14}
            y2={padT + plotH}
          />
          <text
            fill="#7c1d1d"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fontSize="10"
            textAnchor="middle"
            x={Math.max(padL + 36, Math.min(padL + plotW - 36, xOf(cross)))}
            y={
              run.controls.bisRemoteRuleActive &&
              run.controls.computeLayer === "company_used" &&
              Math.abs(cross - 2027.0) < 2.8
                ? padT + 25
                : padT + 10
            }
          >
            {formatQuarter(cross)}
          </text>
        </g>
      )}

      {/* Inspected quarter cursor */}
      <line
        stroke="#1e2124"
        strokeOpacity={0.34}
        strokeWidth={1}
        x1={inspX}
        x2={inspX}
        y1={padT}
        y2={padT + plotH}
      />

      {/* Primary trajectories (solid US, dashed CN) */}
      <path d={linePath(usPts)} fill="none" stroke="#1f4e79" strokeWidth={compact ? 2.1 : 2.5} />
      <path
        d={linePath(cnPts)}
        fill="none"
        stroke="#a63a24"
        strokeDasharray="8 3.5"
        strokeWidth={compact ? 2 : 2.4}
      />

      {/* Inspected dots */}
      <circle
        cx={inspX}
        cy={yOf(inspSnap.actors.US.domains[domain].capacity)}
        fill="#1f4e79"
        r={compact ? 3.3 : 4.4}
        stroke="#ffffff"
        strokeWidth={1.6}
      />
      <circle
        cx={inspX}
        cy={yOf(inspSnap.actors.CN.domains[domain].capacity)}
        fill="#a63a24"
        r={compact ? 3.3 : 4.4}
        stroke="#ffffff"
        strokeWidth={1.6}
      />

      {/* Interactive quarter indicator pill when full-size */}
      {!compact && (
        <g pointerEvents="none">
          <rect
            fill="#1e2124"
            height={16}
            rx={2}
            width={52}
            x={Math.max(padL, Math.min(padL + plotW - 52, inspX - 26))}
            y={padT + plotH - 16}
          />
          <text
            fill="#ffffff"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fontSize="9.5"
            textAnchor="middle"
            x={Math.max(padL + 26, Math.min(padL + plotW - 26, inspX))}
            y={padT + plotH - 5}
          >
            {formatQuarter(inspSnap.year)}
          </text>
        </g>
      )}

      {/* Direct right-hand endpoint labels */}
      <text
        fill="#1f4e79"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize={compact ? "10.5" : "11.5"}
        fontWeight="600"
        x={padL + plotW + (compact ? 6 : 12)}
        y={endUsY + 3.5}
      >
        US {fmtNum(endUsVal)}
      </text>
      <text
        fill="#a63a24"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize={compact ? "10.5" : "11.5"}
        fontWeight="600"
        x={padL + plotW + (compact ? 6 : 12)}
        y={endCnY + 3.5}
      >
        CN {fmtNum(endCnVal)}
      </text>

      {/* Y-axis unit tag */}
      {!compact && (
        <text
          fill="#5a6066"
          fontFamily="var(--font-inter), sans-serif"
          fontSize="10.5"
          x={padL}
          y={14}
        >
          {!run.controls.equalStartingPriors && run.controls.asymmetricOpeningLevels
            ? "Stylized index · US 2026 Q4 = 100 (asymmetric CN priors)"
            : "Indexed growth · Own late-2026 baseline = 100"}
          {lockedYMax !== null ? " · Y-axis locked" : ""}
        </text>
      )}

      {/* Transparent interactive scrubbing surface */}
      {onSelectYear && (
        <rect
          data-testid="trajectory-scrub-area"
          fill="transparent"
          height={plotH}
          onClick={handleClick}
          onPointerCancel={handlePointerUp}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{ cursor: "crosshair", touchAction: "pan-y" }}
          width={plotW}
          x={padL}
          y={padT}
        />
      )}
    </svg>
  );
}

export function DeltaYChart({
  run,
  inspectYear
}: {
  run: RunResult;
  inspectYear: number;
}) {
  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];

  const rows = DOMAINS.map((dId) => {
    const u = snap.actors.US.domains[dId];
    const c = snap.actors.CN.domains[dId];
    return {
      dId,
      name: PARAMS.domains[dId].shortName,
      usDelta: u.deltaY,
      cnDelta: c.deltaY,
      usCut: u.cutoffHaircut,
      cnCut: c.cutoffHaircut
    };
  });

  const allDeltas = rows.flatMap((r) => [r.usDelta, r.cnDelta]);
  const minVal = Math.min(0, ...allDeltas);
  const maxVal = Math.max(25, ...allDeltas);
  const span = Math.max(1e-6, maxVal - minVal);
  const zeroPct = ((0 - minVal) / span) * 100;
  const hasNeg = minVal < -0.05;

  const barGeom = (val: number) => {
    if (val >= 0) {
      return { left: zeroPct, width: (val / span) * 100 };
    }
    const w = (Math.abs(val) / span) * 100;
    return { left: Math.max(0, zeroPct - w), width: w };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
      <p style={{ fontSize: "0.82rem", color: "var(--v2-ink-muted)", margin: 0 }}>
        <strong>ΔY attributable to post-2026 AI progress</strong> in {formatQuarter(snap.year)} —
        computed as active scenario minus a matched counterfactual whose frontier capability and
        opening inference productivity stay frozen at 2026 Q4 levels
        {run.controls.reinvestmentRate > 0
          ? " (total effect, including induced reinvestment)."
          : " (direct effect, reinvestment set to 0)."}
      </p>
      {rows.map((r) => {
        const uG = barGeom(r.usDelta);
        const cG = barGeom(r.cnDelta);
        return (
          <div
            key={r.dId}
            style={{
              borderBottom: "1px solid var(--v2-rule)",
              paddingBottom: "0.7rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.35rem", fontSize: "0.82rem", marginBottom: "0.35rem" }}>
              <strong>{r.name}</strong>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
                Supply-cutoff cap. · US {fmtNum(r.usCut)} / CN {fmtNum(r.cnCut)}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 88px", gap: "0.45rem", alignItems: "center", marginBottom: "0.25rem" }}>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-us)" }}>US</span>
              <div style={{ position: "relative", height: "13px", background: "var(--v2-ivory-deep)" }}>
                {hasNeg && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${zeroPct}%`,
                      top: 0,
                      bottom: 0,
                      width: "1px",
                      background: "#181715",
                      zIndex: 2
                    }}
                  />
                )}
                <div
                  style={{
                    position: "absolute",
                    left: `${uG.left}%`,
                    width: `${Math.min(100, uG.width)}%`,
                    top: 0,
                    bottom: 0,
                    background: r.usDelta >= 0 ? "var(--v2-us)" : "repeating-linear-gradient(135deg, #1f4e79 0 3px, #f1ede4 3px 6px)"
                  }}
                />
              </div>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", textAlign: "right" }}>
                {formatSigned(r.usDelta, 1)} pts
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 88px", gap: "0.45rem", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-cn)" }}>CN</span>
              <div style={{ position: "relative", height: "13px", background: "var(--v2-ivory-deep)" }}>
                {hasNeg && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${zeroPct}%`,
                      top: 0,
                      bottom: 0,
                      width: "1px",
                      background: "#181715",
                      zIndex: 2
                    }}
                  />
                )}
                <div
                  style={{
                    position: "absolute",
                    left: `${cG.left}%`,
                    width: `${Math.min(100, cG.width)}%`,
                    top: 0,
                    bottom: 0,
                    background: r.cnDelta >= 0 ? "var(--v2-cn)" : "repeating-linear-gradient(135deg, #a63a24 0 3px, #f1ede4 3px 6px)"
                  }}
                />
              </div>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", textAlign: "right" }}>
                {formatSigned(r.cnDelta, 1)} pts
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function TornadoChart({
  bars,
  metricLabel,
  isRatio
}: {
  bars: TornadoBar[];
  metricLabel: string;
  isRatio: boolean;
}) {
  if (!bars.length) return null;
  const base = bars[0].baseOutcome;
  const allVals = bars.flatMap((b) => [b.lowOutcome, b.highOutcome, base]);
  const minV = Math.min(...allVals);
  const maxV = Math.max(...allVals);
  const span = Math.max(1e-4, maxV - minV);
  const padMin = minV - span * 0.08;
  const padMax = maxV + span * 0.08;
  const totalSpan = padMax - padMin;
  const pct = (v: number) => ((v - padMin) / totalSpan) * 100;
  const basePct = pct(base);

  const fmt = (v: number) => (isRatio ? `${v.toFixed(2)}×` : formatSigned(v, 1));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.85rem", fontSize: "0.8rem", color: "var(--v2-ink-muted)" }}>
        <span>
          One-at-a-time <strong>P10 → P90</strong> sweep on <strong>{metricLabel}</strong> (active run{" "}
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink)" }}>{fmt(base)}</span>).
        </span>
        <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem" }}>
          <span style={{ color: "var(--v2-cn)" }}>■ P10 input</span>{" · "}
          <span style={{ color: "var(--v2-us)" }}>■ P90 input</span>
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.62rem" }}>
        {bars.slice(0, 8).map((b) => {
          const loP = pct(b.lowOutcome);
          const hiP = pct(b.highOutcome);
          const lowLeft = Math.min(loP, basePct);
          const lowW = Math.abs(basePct - loP);
          const hiLeft = Math.min(hiP, basePct);
          const hiW = Math.abs(hiP - basePct);
          return (
            <div key={b.key} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.6rem", fontSize: "0.8rem", marginBottom: "0.28rem", flexWrap: "wrap" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                  <strong style={{ fontWeight: 600 }}>{b.label}</strong>
                  <EvidenceTag cls={b.evidenceClass as EvidenceClass} />
                  <SourceLink label="src" sourceId={b.sourceId} />
                </span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
                  [{b.p10} → {b.p90}] · spread {isRatio ? `${b.spread.toFixed(2)}×` : `${b.spread.toFixed(1)} pts`}
                </span>
              </div>
              <div style={{ position: "relative", height: "16px", background: "var(--v2-ivory-deep)" }}>
                <div
                  style={{
                    position: "absolute",
                    left: `${lowLeft}%`,
                    width: `${Math.max(0.5, lowW)}%`,
                    top: "2px",
                    height: "12px",
                    background: "var(--v2-cn)",
                    opacity: 0.85
                  }}
                  title={`At P10 (${b.p10}): ${fmt(b.lowOutcome)}`}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${hiLeft}%`,
                    width: `${Math.max(0.5, hiW)}%`,
                    top: "2px",
                    height: "12px",
                    background: "var(--v2-us)",
                    opacity: 0.88
                  }}
                  title={`At P90 (${b.p90}): ${fmt(b.highOutcome)}`}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${basePct}%`,
                    top: 0,
                    bottom: 0,
                    width: "1.5px",
                    background: "#181715"
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.67rem", color: "var(--v2-ink-muted)", marginTop: "2px" }}>
                <span>{fmt(Math.min(b.lowOutcome, b.highOutcome))}</span>
                <span>{fmt(Math.max(b.lowOutcome, b.highOutcome))}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DeliveryBreakdownChart({
  run,
  actor,
  domain,
  inspectYear
}: {
  run: RunResult;
  actor: Actor;
  domain: DomainId;
  inspectYear: number;
}) {
  const snap =
    run.snapshots.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    run.snapshots.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    run.snapshots[run.snapshots.length - 1];
  const d = snap.actors[actor].domains[domain];
  const maxStage = Math.max(...d.stages.map((s) => Math.max(s.baselineYears, s.years)), 0.5);
  const baseTotal = d.stages.reduce((a, s) => a + s.baselineYears, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.9rem", fontSize: "0.82rem" }}>
        <span style={{ color: "var(--v2-ink-muted)" }}>
          Six-term additive delivery path (<em>{actor}</em> · {formatQuarter(snap.year)} ·{" "}
          {run.controls.deliveryMode === "cohort_queue" ? "cohort queue" : "continuous flow"}).
          Baseline <strong>{baseTotal.toFixed(2)} yr</strong> → scenario <strong>{d.totalYears.toFixed(2)} yr</strong>.
        </span>
        <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.69rem", color: "var(--v2-ink-muted)" }}>
          <span style={{ color: "#181715" }}>■ Floor</span> ·{" "}
          <span style={{ color: "#736b5e" }}>■ Remaining</span> ·{" "}
          <span style={{ color: "#2e5a4c" }}>▨ Reduced by AI/reform</span>
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
        {d.stages.map((s, idx) => {
          const floorW = (s.floor / maxStage) * 100;
          const remW = (Math.max(0, s.years - s.floor) / maxStage) * 100;
          const savedW = (Math.max(0, s.savedYears) / maxStage) * 100;
          const isLongest = s.label === d.longestStage;
          return (
            <div
              key={s.key}
              style={{
                padding: "0.45rem 0.55rem",
                background: isLongest ? "var(--v2-crimson-soft)" : "transparent",
                borderBottom: "1px solid var(--v2-rule)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.35rem 0.5rem", fontSize: "0.8rem", marginBottom: "0.25rem" }}>
                <span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)", marginRight: "0.4rem" }}>
                    0{idx + 1}
                  </span>
                  <strong>{s.label}</strong>
                  {isLongest && (
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.66rem", color: "var(--v2-crimson)", marginLeft: "0.5rem", textTransform: "uppercase" }}>
                      Longest serial stage
                    </span>
                  )}
                  {s.clockLocked && (
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.64rem", color: "#181715", border: "1px solid #181715", padding: "0.05rem 0.3rem", marginLeft: "0.45rem", textTransform: "uppercase" }}>
                      Min. elapsed time
                    </span>
                  )}
                </span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.76rem", whiteSpace: "nowrap" }}>
                  {s.years.toFixed(2)} yr{" "}
                  <span style={{ color: "var(--v2-ink-muted)" }}>(floor {s.floor.toFixed(2)})</span>
                </span>
              </div>
              <div style={{ display: "flex", height: "13px", width: "100%", background: "var(--v2-ivory-deep)" }}>
                <div style={{ width: `${floorW}%`, background: "#181715" }} />
                <div style={{ width: `${remW}%`, background: "#736b5e" }} />
                {savedW > 0.2 && (
                  <div
                    style={{
                      width: `${savedW}%`,
                      background: "repeating-linear-gradient(135deg, #2e5a4c 0 3px, #f1ede4 3px 6px)",
                      borderRight: "1px dashed #2e5a4c"
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: "0.74rem", color: "var(--v2-ink-muted)", margin: "0.75rem 0 0" }}>
        Stages marked <strong>Min. elapsed time</strong> (neutron irradiation exposure and human
        clinical follow-up) require a minimum calendar duration and do not shorten under global
        floor relaxation. Use the <strong>Input sensitivity</strong> tab to compare isolated +10%
        resource perturbations.
      </p>
    </div>
  );
}

export function InputSensitivityChart({
  items,
  actor,
  domain,
  inspectYear
}: {
  items: InputSensitivityItem[];
  actor: Actor;
  domain: DomainId;
  inspectYear: number;
}) {
  const maxPct = Math.max(0.5, ...items.map((x) => Math.abs(x.pctGainFrom10Pct)));
  return (
    <div>
      <p style={{ fontSize: "0.82rem", color: "var(--v2-ink-muted)", margin: "0 0 0.9rem" }}>
        Isolated +10% single-input output sensitivity for{" "}
        <strong>{actor} · {PARAMS.domains[domain].shortName}</strong> in{" "}
        {formatQuarter(inspectYear)}: each row raises one independent input by <strong>+10%</strong>{" "}
        while holding all others fixed (chips and firm power are perturbed separately). Because input
        dollar costs are not modeled, this measures unpriced output sensitivity rather than economic
        ROI or rent capture.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {items.map((item) => (
          <div key={item.lever} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", fontSize: "0.82rem", marginBottom: "0.25rem", gap: "0.35rem 0.5rem" }}>
              <span>
                <strong>{item.lever}</strong>
                {item.isHighest && (
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.66rem", color: "var(--v2-crimson)", marginLeft: "0.5rem", textTransform: "uppercase" }}>
                    Highest output sensitivity
                  </span>
                )}
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.78rem", color: item.isHighest ? "var(--v2-crimson)" : "var(--v2-ink)" }}>
                {formatSigned(item.pctGainFrom10Pct, 2)}% ({formatSigned(item.deltaUnits, 1)} pts)
              </span>
            </div>
            <div style={{ height: "14px", background: "var(--v2-ivory-deep)" }}>
              <div
                style={{
                  width: `${item.pctGainFrom10Pct <= 1e-4 ? 0 : Math.max(1.2, (Math.abs(item.pctGainFrom10Pct) / maxPct) * 100)}%`,
                  height: "100%",
                  background: item.isHighest ? "var(--v2-crimson)" : "#413e38"
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MacroBenchmarkTable() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
      {MACRO_BENCHMARK_GROUPS.map((grp) => (
        <div key={grp.group} style={{ borderTop: "1px solid var(--v2-rule-strong)", paddingTop: "0.55rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.25rem 0.75rem", marginBottom: "0.3rem" }}>
            <strong style={{ fontSize: "0.78rem", color: "var(--v2-ink)" }}>{grp.group}</strong>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.66rem", color: "var(--v2-ink-muted)" }}>
              {grp.unitNote}
            </span>
          </div>
          {grp.rows.map((row) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: "0.25rem 0.75rem",
                padding: "0.32rem 0",
                borderTop: "1px solid var(--v2-rule)",
                fontSize: "0.8rem"
              }}
            >
              <span>
                <SourceLink label={row.label} sourceId={row.sourceId} />{" "}
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
                  ({row.country} · {row.horizon})
                </span>
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", fontWeight: 500, color: "var(--v2-ink)" }}>
                {row.reportedValue}
              </span>
            </div>
          ))}
        </div>
      ))}
      <p style={{ margin: 0, fontSize: "0.74rem", color: "var(--v2-ink-muted)", borderTop: "1px solid var(--v2-rule)", paddingTop: "0.55rem" }}>
        ACM simulates indexed sectoral capacity and commissioning delays, not national-accounts GDP
        or TFP. No synthetic aggregate productivity score is plotted alongside these published
        benchmarks.
      </p>
    </div>
  );
}
