"use client";

import { EvidenceTag, SourceLink } from "./EvidenceBadge";

export function DefenseTimelinesChart() {
  const rows = [
    {
      label: "DIU PRIME unmanned vessel (solicitation → production transition)",
      lo: 0,
      hi: 15,
      display: "< 15 mo",
      cls: "official_claim" as const,
      note: "Jan 2024–May 2025 (>200 ordered; 66 fielded in 2025; contractual due count undisclosed)",
      src: "diu-prime-2025"
    },
    {
      label: "US Army 155mm artillery production capacity (14k → 40k/mo)",
      lo: 34,
      hi: 34,
      display: "34 mo",
      cls: "observed" as const,
      note: "Early 2022–Dec 2024 monthly production capacity ($4.6B modernization; separate 75–90% cuts on selected acquisition steps)",
      src: "army-155mm-2025"
    },
    {
      label: "Shipyard new-hire skilled trade proficiency (GAO)",
      lo: 36,
      hi: 60,
      display: "36–60 mo (3–5 yr)",
      cls: "observed" as const,
      note: "Reported range for new hires reaching critical trade proficiency (distinct from reassigning experienced crews)",
      src: "gao-shipbuilding-2025"
    },
    {
      label: "Civil large-aircraft new type certification (FAA)",
      lo: 60,
      hi: 108,
      display: "60–108 mo (5–9 yr)",
      cls: "observed" as const,
      note: "Historical FAA range from application to type approval (EASA typical 5 yr; amended type 3–5 yr)",
      src: "faa-cert-guidance"
    }
  ];
  const maxM = 112;
  return (
    <figure className="acm2-figure">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Empirical anchor · Reported intervals &amp; milestones (distinct denominators)</span>
          <h2 className="acm2-fig-title">
            Acquisition transition, capacity ramp, workforce proficiency, and safety certification follow different clocks.
          </h2>
          <p className="acm2-fig-sub">
            Bars preserve source inequalities and ranges rather than collapsing ranges into point midpoints.
            Separate official claim: Ukraine MoD reported &gt;1.5M FPV drones produced/assembled in 2024 using commercial components (annual output volume, not an elapsed design-to-acceptance clock).
          </p>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        {rows.map((r) => {
          const isRange = r.hi > r.lo && r.lo > 0;
          return (
            <div key={r.label} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.6rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", fontSize: "0.84rem", marginBottom: "0.28rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                  <strong>{r.label}</strong>
                  <EvidenceTag cls={r.cls} />
                </span>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.78rem" }}>
                  {r.display} · <SourceLink label="source" sourceId={r.src} />
                </span>
              </div>
              <div style={{ position: "relative", height: "14px", background: "var(--v2-ivory-deep)" }}>
                {isRange ? (
                  <>
                    <div style={{ position: "absolute", left: 0, width: `${(r.lo / maxM) * 100}%`, height: "100%", background: "rgba(124,29,29,0.22)" }} />
                    <div style={{ position: "absolute", left: `${(r.lo / maxM) * 100}%`, width: `${((r.hi - r.lo) / maxM) * 100}%`, height: "100%", background: "#7c1d1d" }} />
                  </>
                ) : (
                  <div style={{ width: `${(r.hi / maxM) * 100}%`, height: "100%", background: r.hi <= 20 ? "#2e5a4c" : "#734c0d" }} />
                )}
              </div>
              <p style={{ margin: "0.22rem 0 0", fontSize: "0.75rem", color: "var(--v2-ink-muted)" }}>{r.note}</p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export function GridPipelineChart() {
  const groups = [
    {
      heading: "National US data-center load inventory (NERC / Aterio, June 2026)",
      src: "nerc-2026-largeload",
      maxGw: 110,
      bars: [
        { label: "Active US data-center load (estimated inventory)", gw: 41.8, color: "#1f4e79", cls: "estimated" as const },
        { label: "Under construction for end-2027", gw: 37.7, color: "#4e78a0", cls: "estimated" as const }
      ]
    },
    {
      heading: "US behind-the-meter natural gas (BPC Dec 2026 synthesis of two inventories)",
      src: "bpc-btm-2026",
      maxGw: 110,
      bars: [
        { label: "Operating BTM gas (Cleanview mid-2026; nearly doubled by Oct 2026)", gw: 2.0, color: "#1b4d3e", cls: "observed" as const },
        { label: "Announced BTM gas nameplate (RBC, May 2026 — requires 30–70% redundancy for firm load)", gw: 101.0, color: "#8c6239", cls: "official_claim" as const }
      ]
    },
    {
      heading: "Single-ISO preliminary interconnection requests (ERCOT RFI, Nov 5, 2026)",
      src: "ercot-rfi-2026",
      maxGw: 185,
      bars: [
        { label: "ERCOT requested peak large-load interconnection queue (non-binding requests)", gw: 177.0, color: "#a63a24", cls: "official_claim" as const }
      ]
    }
  ];

  return (
    <figure className="acm2-figure">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Empirical anchor · Separate power populations (never pooled into one denominator)</span>
          <h2 className="acm2-fig-title">
            Active load, behind-the-meter announcements, and ISO request queues measure different stages of firm power.
          </h2>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {groups.map((g) => (
          <div key={g.heading} style={{ borderTop: "1px solid var(--v2-rule)", paddingTop: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.5rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", color: "var(--v2-ink-muted)" }}>
              <span>{g.heading}</span>
              <SourceLink label="source" sourceId={g.src} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {g.bars.map((b) => (
                <div key={b.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", fontSize: "0.82rem", marginBottom: "0.2rem" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                      <strong>{b.label}</strong>
                      <EvidenceTag cls={b.cls} />
                    </span>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.8rem" }}>
                      {b.gw.toFixed(1)} GW
                    </span>
                  </div>
                  <div style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
                    <div style={{ width: `${Math.max(1.5, (b.gw / g.maxGw) * 100)}%`, height: "100%", background: b.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="acm2-fig-foot">
        <span>
          China context: <SourceLink label="NEA (May 2026)" sourceId="nea-china-power-2026" /> (~170 TWh DC use in 2025; 800 TWh 2030 official forecast; 705.3 TWh across 20 UHVDC lines in 2024).
        </span>
        <span>Each sub-panel uses its own geography, date, and scope.</span>
      </figcaption>
    </figure>
  );
}

export function CyberBenchmarkChart() {
  const steps = [
    { label: "GPT-4o (Aug 2024 · 10M tokens)", val: 1.7, max: 32, note: "Corporate cyber range avg" },
    { label: "Claude Opus 4.6 (Feb 2026 · 10M tokens)", val: 9.8, max: 32, note: "5.8× average step gain" },
    { label: "Opus 4.5 (100M token budget)", val: 11.0, max: 32, note: "10× inference budget" },
    { label: "Opus 4.6 (100M token budget)", val: 15.6, max: 32, note: "Direct test-time compute uplift" },
    { label: "Best observed single run (of 32 steps)", val: 22.0, max: 32, note: "~6 hr of 14-hr human path" }
  ];
  return (
    <figure className="acm2-figure">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Empirical anchor · UK AISI controlled cyber-range scaling</span>
          <h2 className="acm2-fig-title">
            Larger inference token budgets raise completed range steps, while long chains remain brittle.
          </h2>
        </div>
        <EvidenceTag cls="observed" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {steps.map((s) => (
          <div key={s.label} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "0.22rem", gap: "0.5rem", flexWrap: "wrap" }}>
              <strong>{s.label}</strong>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.78rem" }}>
                {s.val.toFixed(1)} / {s.max} steps · <span style={{ color: "var(--v2-ink-muted)" }}>{s.note}</span>
              </span>
            </div>
            <div style={{ height: "13px", background: "var(--v2-ivory-deep)" }}>
              <div style={{ width: `${(s.val / s.max) * 100}%`, height: "100%", background: "var(--v2-us)" }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="acm2-fig-foot">
        <span>
          Source: <SourceLink label="UK AISI Cyber-Range Study (Feb 2026)" sourceId="aisi-cyber-2026" /> ·{" "}
          Defense pair: <SourceLink label="DARPA AIxCC (Aug 2025)" sourceId="darpa-aixcc-2025" /> (aggregate 54/63 found, 43/63 patched, 45 min mean patch submission).
        </span>
      </figcaption>
    </figure>
  );
}
