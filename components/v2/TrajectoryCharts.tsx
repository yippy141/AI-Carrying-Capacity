"use client";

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
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString("en-US");
  if (Math.abs(v) >= 100) return v.toFixed(0);
  return v.toFixed(1);
}

export function TrajectorySvg({
  run,
  pinnedRun,
  mcBands,
  domain,
  inspectYear,
  showCutoff,
  height = 310
}: {
  run: RunResult;
  pinnedRun: RunResult | null;
  mcBands: MonteCarloBand[] | null;
  domain: DomainId;
  inspectYear: number;
  showCutoff: boolean;
  height?: number;
}) {
  // Compact viewBox (580px) keeps SVG text legible when scaled down to 390px phones
  const W = 580;
  const H = height;
  const padL = 48;
  const padR = 86;
  const padT = 26;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const startYr = PARAMS.startYear;
  const endYr = PARAMS.endYear;
  const spanYr = endYr - startYr;

  const snaps = run.snapshots;
  let rawMax = 120;
  for (const s of snaps) {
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
      rawMax = Math.max(rawMax, b.usP90, b.cnP90, b.usStructMax, b.cnStructMax);
    }
  }
  const yMax = niceMax(rawMax * 1.06);

  const xOf = (yr: number) => padL + ((yr - startYr) / spanYr) * plotW;
  const yOf = (v: number) => padT + plotH - (Math.max(0, v) / yMax) * plotH;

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
  if (Math.abs(endUsY - endCnY) < 17) {
    const mid = (endUsY + endCnY) / 2;
    if (endUsVal >= endCnVal) {
      endUsY = mid - 9.5;
      endCnY = mid + 9.5;
    } else {
      endCnY = mid - 9.5;
      endUsY = mid + 9.5;
    }
  }

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const years = [2027, 2030, 2033, 2036, 2040];
  const cross = run.crossovers[domain];
  const inspSnap =
    snaps.find((s) => Math.abs(s.year - inspectYear) < 0.01) ??
    snaps.find((s) => Math.abs(s.year - 2035) < 0.01) ??
    snaps[snaps.length - 1];
  const lastBand = mcBands && mcBands.length > 0 ? mcBands[mcBands.length - 1] : null;

  return (
    <svg
      aria-label={`${PARAMS.domains[domain].name} scenario trajectory 2026 Q4 to 2040 Q4`}
      role="img"
      style={{ width: "100%", height: "auto", display: "block" }}
      viewBox={`0 0 ${W} ${H}`}
    >
      {/* Horizontal hairlines */}
      {ticks.map((t, i) => {
        const y = yOf(t);
        return (
          <g key={i}>
            <line
              stroke={i === 0 ? "#181715" : "#ddd6c9"}
              strokeWidth={i === 0 ? 1.2 : 0.8}
              x1={padL}
              x2={padL + plotW}
              y1={y}
              y2={y}
            />
            <text
              fill="#59544c"
              fontFamily="var(--font-ibm-plex-mono), monospace"
              fontSize="11.5"
              textAnchor="end"
              x={padL - 7}
              y={y + 4}
            >
              {fmtNum(t)}
            </text>
          </g>
        );
      })}

      {/* Year ticks */}
      {years.map((yr) => (
        <text
          fill="#59544c"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="11.5"
          key={yr}
          textAnchor="middle"
          x={xOf(yr)}
          y={padT + plotH + 22}
        >
          {yr}
        </text>
      ))}

      {/* Post-Feb 2027 BIS remote-access deadline marker */}
      {run.controls.bisRemoteRuleActive && run.controls.computeLayer === "company_used" && (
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
            fontSize="10"
            x={xOf(2027.0) + 4}
            y={padT + 11}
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
            fill="rgba(31, 78, 121, 0.09)"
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
            fill="rgba(166, 58, 36, 0.09)"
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

      {/* Structural-choice 4-variant range whiskers at 2040 Q4 */}
      {lastBand && (
        <g opacity={0.7}>
          <line
            stroke="#1f4e79"
            strokeWidth={1.6}
            x1={padL + plotW + 3}
            x2={padL + plotW + 3}
            y1={yOf(lastBand.usStructMax)}
            y2={yOf(lastBand.usStructMin)}
          />
          <line
            stroke="#1f4e79"
            strokeWidth={1.2}
            x1={padL + plotW}
            x2={padL + plotW + 5}
            y1={yOf(lastBand.usStructMax)}
            y2={yOf(lastBand.usStructMax)}
          />
          <line
            stroke="#1f4e79"
            strokeWidth={1.2}
            x1={padL + plotW}
            x2={padL + plotW + 5}
            y1={yOf(lastBand.usStructMin)}
            y2={yOf(lastBand.usStructMin)}
          />
          <line
            stroke="#a63a24"
            strokeWidth={1.6}
            x1={padL + plotW + 6.5}
            x2={padL + plotW + 6.5}
            y1={yOf(lastBand.cnStructMax)}
            y2={yOf(lastBand.cnStructMin)}
          />
          <line
            stroke="#a63a24"
            strokeWidth={1.2}
            x1={padL + plotW + 4}
            x2={padL + plotW + 9}
            y1={yOf(lastBand.cnStructMax)}
            y2={yOf(lastBand.cnStructMax)}
          />
          <line
            stroke="#a63a24"
            strokeWidth={1.2}
            x1={padL + plotW + 4}
            x2={padL + plotW + 9}
            y1={yOf(lastBand.cnStructMin)}
            y2={yOf(lastBand.cnStructMin)}
          />
        </g>
      )}

      {/* Pinned comparison ghost lines */}
      {pinnedRun && (
        <g opacity={0.5}>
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
      {cross !== null && (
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
            fontSize="10.5"
            textAnchor="middle"
            x={Math.max(padL + 34, Math.min(padL + plotW - 34, xOf(cross)))}
            y={
              run.controls.bisRemoteRuleActive &&
              run.controls.computeLayer === "company_used" &&
              Math.abs(cross - 2027.0) < 2.8
                ? padT + 25
                : padT + 11
            }
          >
            {formatQuarter(cross)}
          </text>
        </g>
      )}

      {/* Inspected quarter cursor */}
      <line
        stroke="#181715"
        strokeOpacity={0.32}
        strokeWidth={1}
        x1={xOf(inspSnap.year)}
        x2={xOf(inspSnap.year)}
        y1={padT}
        y2={padT + plotH}
      />

      {/* Primary trajectories (solid US, dashed CN) */}
      <path d={linePath(usPts)} fill="none" stroke="#1f4e79" strokeWidth={2.5} />
      <path
        d={linePath(cnPts)}
        fill="none"
        stroke="#a63a24"
        strokeDasharray="8 3.5"
        strokeWidth={2.4}
      />

      {/* Inspected dots */}
      <circle
        cx={xOf(inspSnap.year)}
        cy={yOf(inspSnap.actors.US.domains[domain].capacity)}
        fill="#1f4e79"
        r={4.2}
        stroke="#f9f7f2"
        strokeWidth={1.5}
      />
      <circle
        cx={xOf(inspSnap.year)}
        cy={yOf(inspSnap.actors.CN.domains[domain].capacity)}
        fill="#a63a24"
        r={4.2}
        stroke="#f9f7f2"
        strokeWidth={1.5}
      />

      {/* Direct right-hand endpoint labels */}
      <text
        fill="#1f4e79"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="12"
        fontWeight="600"
        x={padL + plotW + 12}
        y={endUsY + 4}
      >
        US {fmtNum(endUsVal)}
      </text>
      <text
        fill="#a63a24"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="12"
        fontWeight="600"
        x={padL + plotW + 12}
        y={endCnY + 4}
      >
        CN {fmtNum(endCnVal)}
      </text>

      {/* Y-axis unit tag */}
      <text
        fill="#59544c"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="10.5"
        x={padL}
        y={14}
      >
        Scenario index · US 2026 Q4 = 100
      </text>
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
                Dep. haircut · US {fmtNum(r.usCut)} / CN {fmtNum(r.cnCut)}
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
                      Clock-locked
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
        Clock-locked stages (such as neutron irradiation exposure and human clinical follow-up) do
        not shorten under global floor relaxation. Use the <strong>Input sensitivity</strong> tab
        to compare isolated +10% resource perturbations.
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

export function MacroBenchmarkTable({
  usVelocityLiftPct,
  cnVelocityLiftPct,
  inspectYearLabel
}: {
  usVelocityLiftPct: number;
  cnVelocityLiftPct: number;
  inspectYearLabel: string;
}) {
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

      {/* Active ACM run kept strictly separate from published national accounts */}
      <div style={{ background: "var(--v2-ivory)", border: "1px solid var(--v2-rule-strong)", padding: "0.65rem 0.8rem" }}>
        <div style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-crimson)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.25rem" }}>
          Active ACM scenario readout ({inspectYearLabel}) · NOT national-accounts TFP
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.35rem 1rem", fontSize: "0.82rem" }}>
          <span>Domain-weighted AI velocity lift vs. matched frozen-2026 counterfactual</span>
          <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontWeight: 600 }}>
            <span style={{ color: "var(--v2-us)" }}>US {formatSigned(usVelocityLiftPct, 1)}%</span>
            {" · "}
            <span style={{ color: "var(--v2-cn)" }}>CN {formatSigned(cnVelocityLiftPct, 1)}%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
