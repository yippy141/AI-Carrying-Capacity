"use client";

import {
  DOMAINS,
  PARAMS,
  formatQuarter,
  type Actor,
  type DomainId,
  type MonteCarloBand,
  type RunResult,
  type ShadowPriceItem,
  type TornadoBar
} from "@/lib/acm-v2/engine";
import { MACRO_BENCHMARKS } from "@/lib/acm-v2/sources";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import type { EvidenceClass } from "@/lib/acm-v2/sources";

function niceMax(val: number): number {
  if (val <= 10) return Math.ceil(val);
  const exp = Math.floor(Math.log10(val));
  const base = Math.pow(10, exp);
  const frac = val / base;
  const step = frac <= 1.2 ? 1.2 : frac <= 1.5 ? 1.5 : frac <= 2 ? 2 : frac <= 2.5 ? 2.5 : frac <= 3 ? 3 : frac <= 4 ? 4 : frac <= 5 ? 5 : frac <= 6 ? 6 : frac <= 8 ? 8 : 10;
  return step * base;
}

function fmtNum(v: number): string {
  if (v >= 1000) return Math.round(v).toLocaleString("en-US");
  if (v >= 100) return v.toFixed(0);
  return v.toFixed(1);
}

export function TrajectorySvg({
  run,
  pinnedRun,
  mcBands,
  domain,
  inspectYear,
  showCutoff,
  height = 330
}: {
  run: RunResult;
  pinnedRun: RunResult | null;
  mcBands: MonteCarloBand[] | null;
  domain: DomainId;
  inspectYear: number;
  showCutoff: boolean;
  height?: number;
}) {
  const W = 720;
  const H = height;
  const padL = 52;
  const padR = 96;
  const padT = 24;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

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
      rawMax = Math.max(rawMax, b.usP90, b.cnP90);
    }
  }
  const yMax = niceMax(rawMax * 1.06);

  const xOf = (yr: number) => padL + ((yr - 2025) / 15) * plotW;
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
  if (Math.abs(endUsY - endCnY) < 16) {
    const mid = (endUsY + endCnY) / 2;
    if (endUsVal >= endCnVal) {
      endUsY = mid - 9;
      endCnY = mid + 9;
    } else {
      endCnY = mid - 9;
      endUsY = mid + 9;
    }
  }

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const years = [2025, 2028, 2031, 2034, 2037, 2040];
  const cross = run.crossovers[domain];
  const inspSnap =
    snaps.find((s) => Math.abs(s.year - inspectYear) < 0.01) ?? snaps[40];

  return (
    <svg
      aria-label={`${PARAMS.domains[domain].name} capacity trajectory 2025 to 2040`}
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
              fontSize="10"
              textAnchor="end"
              x={padL - 8}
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
          fill="#59544c"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="10"
          key={yr}
          textAnchor="middle"
          x={xOf(yr)}
          y={padT + plotH + 20}
        >
          {yr}
        </text>
      ))}

      {/* Post-Feb 2027 BIS rule marker */}
      {run.controls.bisRemoteRuleActive && run.controls.computeLayer === "company_used" && (
        <g>
          <line
            stroke="#8c6239"
            strokeDasharray="2 3"
            strokeWidth={0.9}
            x1={xOf(2027.25)}
            x2={xOf(2027.25)}
            y1={padT}
            y2={padT + plotH}
          />
          <text
            fill="#734c0d"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fontSize="8.5"
            x={xOf(2027.25) + 4}
            y={padT + 10}
          >
            BIS rule
          </text>
        </g>
      )}

      {/* Monte Carlo P10–P90 and P25–P75 fans */}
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

      {/* Pinned baseline ghost lines */}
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
            strokeWidth={1.3}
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
            strokeWidth={1.3}
          />
        </g>
      )}

      {/* Cutoff-resilient floors */}
      {showCutoff && (
        <g>
          <path
            d={linePath(
              snaps.map((s) => [
                xOf(s.year),
                yOf(s.actors.US.domains[domain].cutoffFloor)
              ])
            )}
            fill="none"
            stroke="#1f4e79"
            strokeDasharray="1.5 3"
            strokeWidth={1.4}
          />
          <path
            d={linePath(
              snaps.map((s) => [
                xOf(s.year),
                yOf(s.actors.CN.domains[domain].cutoffFloor)
              ])
            )}
            fill="none"
            stroke="#a63a24"
            strokeDasharray="1.5 3"
            strokeWidth={1.4}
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
            fontSize="9"
            textAnchor="middle"
            x={xOf(cross)}
            y={
              run.controls.bisRemoteRuleActive &&
              run.controls.computeLayer === "company_used" &&
              Math.abs(cross - 2027.25) < 2.6
                ? padT + 22
                : padT + 10
            }
          >
            {formatQuarter(cross)}
          </text>
        </g>
      )}

      {/* Inspected year cursor */}
      <line
        stroke="#181715"
        strokeOpacity={0.32}
        strokeWidth={1}
        x1={xOf(inspSnap.year)}
        x2={xOf(inspSnap.year)}
        y1={padT}
        y2={padT + plotH}
      />

      {/* Primary trajectories (solid US, long-dash CN for dual encoding) */}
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
        r={4}
        stroke="#f9f7f2"
        strokeWidth={1.4}
      />
      <circle
        cx={xOf(inspSnap.year)}
        cy={yOf(inspSnap.actors.CN.domains[domain].capacity)}
        fill="#a63a24"
        r={4}
        stroke="#f9f7f2"
        strokeWidth={1.4}
      />

      {/* Direct right-hand endpoint labels */}
      <text
        fill="#1f4e79"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="10.5"
        fontWeight="600"
        x={padL + plotW + 8}
        y={endUsY + 3.5}
      >
        US {fmtNum(endUsVal)}
      </text>
      <text
        fill="#a63a24"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="10.5"
        fontWeight="600"
        x={padL + plotW + 8}
        y={endCnY + 3.5}
      >
        CN {fmtNum(endCnVal)}
      </text>

      {/* Y-axis unit tag */}
      <text
        fill="#59544c"
        fontFamily="var(--font-ibm-plex-mono), monospace"
        fontSize="9"
        x={padL}
        y={13}
      >
        Index · US 2025 Q1 = 100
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
    run.snapshots[40];

  const rows = DOMAINS.map((dId) => {
    const u = snap.actors.US.domains[dId];
    const c = snap.actors.CN.domains[dId];
    return {
      dId,
      name: PARAMS.domains[dId].shortName,
      usBase: u.capacity - u.deltaY,
      usDelta: u.deltaY,
      cnBase: c.capacity - c.deltaY,
      cnDelta: c.deltaY,
      usCut: u.cutoffFloor,
      cnCut: c.cutoffFloor
    };
  });

  const maxDelta = Math.max(
    40,
    ...rows.flatMap((r) => [Math.abs(r.usDelta), Math.abs(r.cnDelta)])
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
      <p style={{ fontSize: "0.82rem", color: "var(--v2-ink-muted)", margin: 0 }}>
        <strong>ΔY attributable to post-2025 AI progress</strong> in {formatQuarter(snap.year)} —
        computed as active scenario minus an identical economy whose AI capability stays frozen at
        2025 Q1 levels. (Separate from ordinary industrial investment growth.)
      </p>
      {rows.map((r) => (
        <div
          key={r.dId}
          style={{
            borderBottom: "1px solid var(--v2-rule)",
            paddingBottom: "0.7rem"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.35rem" }}>
            <strong>{r.name}</strong>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)" }}>
              Cutoff floor · US {fmtNum(r.usCut)} / CN {fmtNum(r.cnCut)}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 82px", gap: "0.45rem", alignItems: "center", marginBottom: "0.25rem" }}>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-us)" }}>US</span>
            <div style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
              <div
                style={{
                  width: `${Math.min(100, (Math.max(0, r.usDelta) / maxDelta) * 100)}%`,
                  height: "100%",
                  background: "var(--v2-us)"
                }}
              />
            </div>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", textAlign: "right" }}>
              {r.usDelta >= 0 ? "+" : ""}{fmtNum(r.usDelta)} pts
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 82px", gap: "0.45rem", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-cn)" }}>CN</span>
            <div style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
              <div
                style={{
                  width: `${Math.min(100, (Math.max(0, r.cnDelta) / maxDelta) * 100)}%`,
                  height: "100%",
                  background: "var(--v2-cn)"
                }}
              />
            </div>
            <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", textAlign: "right" }}>
              {r.cnDelta >= 0 ? "+" : ""}{fmtNum(r.cnDelta)} pts
            </span>
          </div>
        </div>
      ))}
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

  const fmt = (v: number) => (isRatio ? `${v.toFixed(2)}×` : `${v >= 0 ? "+" : ""}${v.toFixed(1)}`);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.85rem", fontSize: "0.8rem", color: "var(--v2-ink-muted)" }}>
        <span>
          One-at-a-time <strong>P10 → P90</strong> sweep on <strong>{metricLabel}</strong> (baseline{" "}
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
    run.snapshots[40];
  const d = snap.actors[actor].domains[domain];
  const maxStage = Math.max(...d.stages.map((s) => Math.max(s.baselineYears, s.years)), 0.5);
  const baseTotal = d.stages.reduce((a, s) => a + s.baselineYears, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.9rem", fontSize: "0.82rem" }}>
        <span style={{ color: "var(--v2-ink-muted)" }}>
          Six-term additive delivery path (<em>{actor}</em> · {formatQuarter(snap.year)}). Baseline{" "}
          <strong>{baseTotal.toFixed(2)} yr</strong> → scenario <strong>{d.totalYears.toFixed(2)} yr</strong>.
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
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", fontSize: "0.8rem", marginBottom: "0.25rem" }}>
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
        Note: &ldquo;Longest serial stage&rdquo; differs from the highest marginal shadow price. Use the{" "}
        <strong>Shadow price</strong> tab to inspect which +10% resource perturbation moves total stock most.
      </p>
    </div>
  );
}

export function ShadowPriceChart({
  items,
  actor,
  domain,
  inspectYear
}: {
  items: ShadowPriceItem[];
  actor: Actor;
  domain: DomainId;
  inspectYear: number;
}) {
  const maxPct = Math.max(1, ...items.map((x) => Math.abs(x.pctGainFrom10Pct)));
  return (
    <div>
      <p style={{ fontSize: "0.82rem", color: "var(--v2-ink-muted)", margin: "0 0 0.9rem" }}>
        Finite-difference marginal elasticity for <strong>{actor} · {PARAMS.domains[domain].shortName}</strong> in{" "}
        {formatQuarter(inspectYear)}: output change from raising each single input by <strong>+10%</strong>.
        Highest bar identifies the binding leverage point (and likely rent-capture layer).
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {items.map((item) => (
          <div key={item.lever} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.25rem", gap: "0.5rem" }}>
              <span>
                <strong>{item.lever}</strong>
                {item.isBinding && (
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.66rem", color: "var(--v2-crimson)", marginLeft: "0.5rem", textTransform: "uppercase" }}>
                    Highest return
                  </span>
                )}
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.78rem", color: item.isBinding ? "var(--v2-crimson)" : "var(--v2-ink)" }}>
                +{item.pctGainFrom10Pct.toFixed(2)}% ({item.deltaUnits >= 0 ? "+" : ""}{item.deltaUnits.toFixed(1)} pts)
              </span>
            </div>
            <div style={{ height: "14px", background: "var(--v2-ivory-deep)" }}>
              <div
                style={{
                  width: `${Math.max(0.8, (Math.max(0, item.pctGainFrom10Pct) / maxPct) * 100)}%`,
                  height: "100%",
                  background: item.isBinding ? "var(--v2-crimson)" : "#413e38"
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MacroBenchmarkStrip({
  usTfpPp,
  cnTfpPp,
  usNetCapexPp
}: {
  usTfpPp: number;
  cnTfpPp: number;
  usNetCapexPp: number;
}) {
  const maxVal = Math.max(1.5, usTfpPp, cnTfpPp, usNetCapexPp);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
      {MACRO_BENCHMARKS.map((m) => (
        <div className="acm2-macro-row" key={m.label}>
          <span style={{ minWidth: 0 }}>
            <SourceLink label={m.label} sourceId={m.sourceId} />
          </span>
          <div className="acm2-macro-bar" style={{ height: "11px", background: "var(--v2-ivory-deep)" }}>
            <div
              style={{
                width: `${(m.annualPp / maxVal) * 100}%`,
                height: "100%",
                background:
                  m.label.includes("Fed")
                    ? "repeating-linear-gradient(135deg, #734c0d 0 3px, #f1ede4 3px 6px)"
                    : m.country === "CN"
                      ? "var(--v2-cn)"
                      : "#59544c"
              }}
            />
          </div>
          <span className="acm2-macro-val">
            +{m.annualPp.toFixed(2)} pp/yr · {m.label.includes("Fed") ? "Net I" : m.country}
          </span>
        </div>
      ))}
      <div className="acm2-macro-row acm2-macro-row-active">
        <strong style={{ color: "var(--v2-us)", minWidth: 0 }}>Active ACM run · US TFP</strong>
        <div className="acm2-macro-bar" style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
          <div style={{ width: `${Math.min(100, (usTfpPp / maxVal) * 100)}%`, height: "100%", background: "var(--v2-us)" }} />
        </div>
        <strong className="acm2-macro-val" style={{ fontSize: "0.76rem", color: "var(--v2-us)" }}>
          +{usTfpPp.toFixed(2)} pp/yr
        </strong>
      </div>
      <div className="acm2-macro-row acm2-macro-row-active">
        <strong style={{ color: "var(--v2-cn)", minWidth: 0 }}>Active ACM run · CN TFP</strong>
        <div className="acm2-macro-bar" style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
          <div style={{ width: `${Math.min(100, (cnTfpPp / maxVal) * 100)}%`, height: "100%", background: "var(--v2-cn)" }} />
        </div>
        <strong className="acm2-macro-val" style={{ fontSize: "0.76rem", color: "var(--v2-cn)" }}>
          +{cnTfpPp.toFixed(2)} pp/yr
        </strong>
      </div>
    </div>
  );
}
