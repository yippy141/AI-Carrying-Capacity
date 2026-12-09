import type { Metadata } from "next";
import Link from "next/link";
import { DOMAINS, PARAMS } from "@/lib/acm-v2/engine";

export const metadata: Metadata = {
  title: "Strategic Domain Dossiers"
};

export default function DomainsIndexPage() {
  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "2.75rem", paddingBottom: "4rem" }}>
      <p className="acm2-kicker">Domain Dossiers · Empirical Anchors &amp; Delivery Paths</p>
      <h1 className="acm2-h1" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)", maxWidth: "28ch" }}>
        Five strategic sectors and their delivery constraints
      </h1>
      <p className="acm2-lead" style={{ fontSize: "1.12rem", marginTop: "0.85rem" }}>
        Each dossier documents the primary empirical sources, six-stage delivery parameterization,
        US–China structural context, and explicit missing measurements behind ACM v2.1. Quantum
        computing is deliberately excluded from the quantitative engine because software benchmark
        progress shows no demonstrated transfer to fault-tolerant logical qubits.
      </p>

      <div style={{ marginTop: "2.5rem", borderTop: "2px solid var(--v2-rule-strong)" }}>
        {DOMAINS.map((dId, i) => {
          const d = PARAMS.domains[dId];
          const baseYears = d.stages.reduce((acc, s) => acc + s.years, 0);
          const floorYears = d.stages.reduce((acc, s) => acc + s.floor, 0);
          return (
            <article className="acm2-domain-row" key={dId}>
              <div>
                <span className="acm2-kicker" style={{ marginBottom: "0.25rem" }}>
                  0{i + 1} · {d.slug}
                </span>
                <h2 className="acm2-h2" style={{ fontSize: "1.65rem", marginBottom: "0.45rem" }}>
                  <Link href={`/domains/${d.slug}`} style={{ textDecoration: "none" }}>
                    {d.name} →
                  </Link>
                </h2>
                <p style={{ margin: "0 0 0.85rem", fontSize: "0.94rem", lineHeight: 1.6, color: "var(--v2-ink-mid)" }}>
                  {d.realWorldAnchor}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Link className="acm2-btn acm2-btn-primary" href={`/domains/${d.slug}`}>
                    Open dossier
                  </Link>
                  <Link className="acm2-btn" href={`/model?v=2.1&preset=baseline-dec-2026&view=delivery&domain=${dId}`}>
                    Simulate delivery path ↗
                  </Link>
                </div>
              </div>
              <dl
                style={{
                  margin: 0,
                  background: "var(--v2-ivory)",
                  border: "1px solid var(--v2-rule)",
                  padding: "0.85rem 1rem",
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  fontSize: "0.74rem",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.55rem 0.9rem"
                }}
              >
                <div>
                  <dt style={{ color: "var(--v2-ink-muted)", fontSize: "0.66rem" }}>Baseline σ</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{d.sigma.toFixed(2)}</dd>
                </div>
                <div>
                  <dt style={{ color: "var(--v2-ink-muted)", fontSize: "0.66rem" }}>Cognitive α</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{d.alpha.toFixed(2)}</dd>
                </div>
                <div>
                  <dt style={{ color: "var(--v2-ink-muted)", fontSize: "0.66rem" }}>Base path</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{baseYears.toFixed(1)} yr</dd>
                </div>
                <div>
                  <dt style={{ color: "var(--v2-ink-muted)", fontSize: "0.66rem" }}>2026 floor</dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{floorYears.toFixed(1)} yr</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </main>
  );
}
