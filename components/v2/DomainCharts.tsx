"use client";

import { EvidenceTag, SourceLink } from "./EvidenceBadge";

export function DefenseTimelinesChart() {
  const rows = [
    { label: "DIU PRIME unmanned vessel (prototype → production)", months: 15, cls: "official_claim" as const, note: "<15 mo vs >6 yr legacy", src: "diu-prime-2025" },
    { label: "Ukraine FPV drone scale (thousands → 1.5M/yr)", months: 18, cls: "official_claim" as const, note: "Modular commercial components", src: "acm-dr-domains-2026" },
    { label: "US 155mm artillery ramp (14k → 40k/mo)", months: 34, cls: "observed" as const, note: "2.9× despite $4.6B & 75–90% faster paperwork", src: "army-155mm-2025" },
    { label: "Shipyard skilled trade proficiency (GAO)", months: 48, cls: "observed" as const, note: "3–5 yr per critical trade", src: "gao-shipbuilding-2025" },
    { label: "Civil large-aircraft new type certification (FAA)", months: 84, cls: "observed" as const, note: "5–9 yr safety verification floor", src: "faa-cert-guidance" }
  ];
  const maxM = 96;
  return (
    <figure className="acm2-figure">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Empirical anchor · Physical scaling clocks</span>
          <h3 className="acm2-fig-title">
            Modular electronics scale in months; heavy capital and safety verification take years.
          </h3>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        {rows.map((r) => (
          <div key={r.label} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.6rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", fontSize: "0.84rem", marginBottom: "0.28rem" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                <strong>{r.label}</strong>
                <EvidenceTag cls={r.cls} />
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.78rem" }}>
                ~{r.months} mo ({(r.months / 12).toFixed(1)} yr) · <SourceLink label="source" sourceId={r.src} />
              </span>
            </div>
            <div style={{ height: "14px", background: "var(--v2-ivory-deep)" }}>
              <div style={{ width: `${(r.months / maxM) * 100}%`, height: "100%", background: r.months <= 20 ? "#2e5a4c" : r.months <= 40 ? "#734c0d" : "#7c1d1d" }} />
            </div>
            <p style={{ margin: "0.22rem 0 0", fontSize: "0.75rem", color: "var(--v2-ink-muted)" }}>{r.note}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function GridPipelineChart() {
  const bars = [
    { label: "US operating behind-the-meter gas (BPC, Dec 2026)", gw: 2.0, color: "#1b4d3e", cls: "observed" as const },
    { label: "US active data-center load (NERC, Jun 2026)", gw: 41.8, color: "#1f4e79", cls: "estimated" as const },
    { label: "US under construction for end-2027 (NERC)", gw: 37.7, color: "#4e78a0", cls: "estimated" as const },
    { label: "US announced BTM gas pipeline (BPC, Dec 2026)", gw: 101.0, color: "#8c6239", cls: "official_claim" as const },
    { label: "ERCOT requested load queue (Nov 2026 survey)", gw: 177.0, color: "#a63a24", cls: "official_claim" as const }
  ];
  const maxGw = 185;
  return (
    <figure className="acm2-figure">
      <div className="acm2-fig-head">
        <div>
          <span className="acm2-fig-num">Empirical anchor · Announced vs. energized gigawatts</span>
          <h3 className="acm2-fig-title">
            Pipeline requests outrun operating behind-the-meter power by roughly 50 to 1.
          </h3>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
        {bars.map((b) => (
          <div key={b.label} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.55rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", fontSize: "0.83rem", marginBottom: "0.25rem" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", flexWrap: "wrap" }}>
                <strong>{b.label}</strong>
                <EvidenceTag cls={b.cls} />
              </span>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.8rem" }}>
                {b.gw.toFixed(1)} GW
              </span>
            </div>
            <div style={{ height: "14px", background: "var(--v2-ivory-deep)" }}>
              <div style={{ width: `${Math.max(1.2, (b.gw / maxGw) * 100)}%`, height: "100%", background: b.color }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="acm2-fig-foot">
        <span>Source: <SourceLink label="NERC Jun 2026 / ERCOT / BPC synthesis" sourceId="nerc-2026-largeload" /></span>
        <span>China comparator: ~170 TWh in 2025 (~1.6% of total electricity); 800 TWh by 2030 is an official forecast.</span>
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
          <span className="acm2-fig-num">Empirical anchor · UK AISI cyber-range scaling</span>
          <h3 className="acm2-fig-title">
            More inference tokens directly raise completed cyber-range steps — yet long chains still stall.
          </h3>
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
          Defense pair: <SourceLink label="DARPA AIxCC (Aug 2025)" sourceId="darpa-aixcc-2025" /> (54/63 found, 43/63 patched, 45 min mean).
        </span>
      </figcaption>
    </figure>
  );
}
