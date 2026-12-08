"use client";

import { useMemo, useState } from "react";
import {
  MISSINGNESS_MATRIX,
  SOURCES_V2,
  type EvidenceClass
} from "@/lib/acm-v2/sources";
import { EvidenceTag } from "./EvidenceBadge";

const BIBTEX = `@misc{yip2026acm,
  title  = {AI Conversion Model (ACM v2.0): From Compute Stock to National Capability},
  author = {Yip, Jinhua},
  year   = {2026},
  month  = dec,
  note   = {Edition v2.0.0, evidence cutoff 2026-12-08},
  url    = {https://github.com/yippy141/AI-Carrying-Capacity}
}`;

export function EvidenceExplorer() {
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<string>("all");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");
  const [bibCopied, setBibCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOURCES_V2.filter((s) => {
      if (domainFilter !== "all" && s.domain !== domainFilter) return false;
      if (classFilter !== "all" && s.evidenceClass !== classFilter) return false;
      if (langFilter !== "all" && s.language !== langFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.publisher.toLowerCase().includes(q) ||
        s.keyMetric.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
      );
    });
  }, [query, domainFilter, classFilter, langFilter]);

  const copyBib = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
    } catch {
      // Ignore restricted clipboard environments
    }
    setBibCopied(true);
    setTimeout(() => setBibCopied(false), 2000);
  };

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <p className="acm2-kicker">Evidence Atlas, Methods &amp; Audit · Cutoff 8 Dec 2026</p>
      <h1 className="acm2-h1" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)", maxWidth: "26ch" }}>
        Sources, missing data, and equations
      </h1>
      <p className="acm2-lead" style={{ fontSize: "1.12rem", marginTop: "0.85rem" }}>
        Every empirical anchor and scenario prior in ACM v2 links to a primary English, Chinese, or
        Japanese record. Unmeasurable quantities are flagged explicitly rather than imputed.
      </p>

      {/* Quick Anchor Nav */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.76rem" }}>
        <a href="#register">01 · Primary source register ({SOURCES_V2.length})</a>
        <a href="#missingness">02 · Coverage &amp; missingness matrix</a>
        <a href="#equations">03 · Model equations &amp; v1 bug fixes</a>
        <a href="#about">04 · Citation &amp; AI disclosure</a>
      </div>

      {/* 1. Primary Source Register */}
      <section id="register" style={{ marginTop: "2.5rem" }}>
        <h2 className="acm2-h2">Primary source register</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginBottom: "1.25rem" }}>
          <input
            aria-label="Filter sources by keyword"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, metric, publisher…"
            style={{
              flex: "1 1 220px",
              padding: "0.48rem 0.65rem",
              background: "var(--v2-paper)",
              border: "1px solid var(--v2-rule-strong)",
              fontSize: "0.84rem"
            }}
            type="search"
            value={query}
          />
          <select
            aria-label="Filter by domain"
            onChange={(e) => setDomainFilter(e.target.value)}
            style={{ maxWidth: "100%", padding: "0.48rem 0.6rem", background: "var(--v2-paper)", border: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem" }}
            value={domainFilter}
          >
            <option value="all">All domains</option>
            <option value="compute">Compute</option>
            <option value="energy">Energy</option>
            <option value="industry">Industry / Defense</option>
            <option value="cyber">Software / Cyber</option>
            <option value="science">Science / Materials</option>
            <option value="biomed">Biomed</option>
            <option value="macro">Macro</option>
            <option value="governance">Governance / IR</option>
          </select>
          <select
            aria-label="Filter by evidence class"
            onChange={(e) => setClassFilter(e.target.value)}
            style={{ maxWidth: "100%", padding: "0.48rem 0.6rem", background: "var(--v2-paper)", border: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem" }}
            value={classFilter}
          >
            <option value="all">All evidence classes</option>
            <option value="observed">Observed</option>
            <option value="estimated">Estimated</option>
            <option value="official_claim">Official claim</option>
            <option value="prior">Prior</option>
          </select>
          <select
            aria-label="Filter by language"
            onChange={(e) => setLangFilter(e.target.value)}
            style={{ maxWidth: "100%", padding: "0.48rem 0.6rem", background: "var(--v2-paper)", border: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem" }}
            value={langFilter}
          >
            <option value="all">EN / ZH / JP</option>
            <option value="EN">English (EN)</option>
            <option value="ZH">Chinese (ZH)</option>
            <option value="JP">Japanese (JP)</option>
          </select>
        </div>

        <p style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)", marginBottom: "0.75rem" }}>
          Showing {filtered.length} of {SOURCES_V2.length} curated records (plus ~100 legacy rows in <code>data/sources/source_register.csv</code>).
        </p>

        {/* Desktop table */}
        <div className="acm2-desktop-only">
          <table className="acm2-table" style={{ fontSize: "0.8rem" }}>
            <thead>
              <tr>
                <th style={{ width: "26%" }}>Source &amp; date</th>
                <th style={{ width: "11%" }}>Class</th>
                <th style={{ width: "31%" }}>Key reported anchor</th>
                <th style={{ width: "24%" }}>Limitation / caveat</th>
                <th style={{ width: "8%" }}>Link</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong style={{ display: "block", color: "var(--v2-ink)" }}>{s.title}</strong>
                    <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.69rem", color: "var(--v2-ink-muted)" }}>
                      {s.publisher} · {s.date} · {s.language}
                    </span>
                  </td>
                  <td><EvidenceTag cls={s.evidenceClass} /></td>
                  <td>
                    {s.keyMetric}
                    <div style={{ fontSize: "0.71rem", color: "var(--v2-ink-muted)", marginTop: "0.2rem" }}>
                      Denom: {s.denominator}
                    </div>
                  </td>
                  <td style={{ color: "var(--v2-ink-mid)", fontSize: "0.76rem" }}>{s.caveat}</td>
                  <td>
                    <a
                      href={s.url}
                      rel="noopener noreferrer"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-crimson)" }}
                      target="_blank"
                    >
                      Open ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile single-record stacked view (no horizontal overflow!) */}
        <div className="acm2-mobile-only">
          {filtered.map((s) => (
            <article key={s.id} style={{ borderTop: "1px solid var(--v2-rule-strong)", padding: "0.95rem 0", overflowWrap: "anywhere" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
                  {s.language} · {s.date} · {s.domain}
                </span>
                <EvidenceTag cls={s.evidenceClass} />
              </div>
              <h3 className="acm2-h3" style={{ fontSize: "1.02rem" }}>{s.title}</h3>
              <p style={{ fontSize: "0.78rem", color: "var(--v2-ink-muted)", margin: "0 0 0.45rem" }}>{s.publisher}</p>
              <p style={{ fontSize: "0.84rem", margin: "0 0 0.35rem" }}>{s.keyMetric}</p>
              <p style={{ fontSize: "0.76rem", color: "var(--v2-ink-mid)", margin: "0 0 0.45rem" }}>
                <strong>Caveat:</strong> {s.caveat}
              </p>
              <a
                href={s.url}
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.74rem", color: "var(--v2-crimson)" }}
                target="_blank"
              >
                Open original source ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 2. OECD-style Missingness Matrix */}
      <section className="acm2-section" id="missingness">
        <p className="acm2-kicker">Data transparency (inspired by OECD.AI Index Annex B)</p>
        <h2 className="acm2-h2">Coverage &amp; missingness matrix</h2>
        <p className="acm2-prose" style={{ fontSize: "0.96rem", marginBottom: "1.25rem" }}>
          Where the public record stops, cells stay marked <strong>Missing</strong> rather than
          filled by k-means imputation or residual guesses. Compare with the OECD.AI Index (2026),
          which covers 38 OECD members (no China score) and normalizes per working-age inhabitant.
        </p>
        <div className="acm2-desktop-only">
          <table className="acm2-table" style={{ fontSize: "0.8rem" }}>
            <thead>
              <tr>
                <th>Quantity</th>
                <th>US</th>
                <th>China</th>
                <th>Allies / EU</th>
                <th>Diagnostic note</th>
              </tr>
            </thead>
            <tbody>
              {MISSINGNESS_MATRIX.map((row) => (
                <tr key={row.variable}>
                  <td><strong>{row.variable}</strong></td>
                  <td><EvidenceTag cls={row.us as EvidenceClass} /></td>
                  <td><EvidenceTag cls={row.cn as EvidenceClass} /></td>
                  <td><EvidenceTag cls={row.allies as EvidenceClass} /></td>
                  <td style={{ color: "var(--v2-ink-muted)", fontSize: "0.76rem" }}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="acm2-mobile-only">
          {MISSINGNESS_MATRIX.map((row) => (
            <div key={row.variable} style={{ borderBottom: "1px solid var(--v2-rule)", padding: "0.7rem 0" }}>
              <strong style={{ fontSize: "0.86rem", display: "block", marginBottom: "0.35rem" }}>{row.variable}</strong>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", fontSize: "0.72rem" }}>
                <span>US: <EvidenceTag cls={row.us as EvidenceClass} /></span>
                <span>CN: <EvidenceTag cls={row.cn as EvidenceClass} /></span>
                <span>Allies: <EvidenceTag cls={row.allies as EvidenceClass} /></span>
              </div>
              <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--v2-ink-muted)" }}>{row.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Equations & Transparent v1 Bug Audit */}
      <section className="acm2-section" id="equations">
        <p className="acm2-kicker">Model specification &amp; audit trail</p>
        <h2 className="acm2-h2">Equations &amp; what we fixed from October v1</h2>
        <div className="acm2-grid-2" style={{ marginTop: "1rem" }}>
          <div className="acm2-figure-bay" style={{ margin: 0 }}>
            <h3 className="acm2-h3">Core v2 equations (quarterly, dt = 0.25 yr)</h3>
            <pre style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", lineHeight: 1.65, whiteSpace: "pre-wrap", color: "var(--v2-ink)", margin: "0.75rem 0 0" }}>
{`1. Power-chip envelope (no free electricity, no zero-return clamp):
   E = C                       if C <= P
   E = P * (C / P)^0.16        if C > P  (FLOPS/W silicon swaps)
   usable = E * util(t) * stack * (1 + 0.12 * ln(1 + softGain))

2. Endogenous frontier R&D (Larsen & Dean Cobb-Douglas):
   effort = (rdCompute / 4.2)^alpha_rd * L_eff^(1 - alpha_rd)
   d(ln A_own) = baseAlgo * effort^(1 - phi) * dt

3. Cross-actor spillover + dual-use disruption:
   A_acc = max(A_own, 1 + (A_other(t - lag) - 1) * spillover)
           * (1 - dualUsePenalty(safety_idle))

4. CES velocity + parallel domain inference:
   cog = A_acc^beta * (domCompute / 3.5)^0.22 * (integ / integRef)
   vel = (alpha * cog^rho + (1 - alpha) * phys^rho)^(1 / rho)
   [smooth Cobb-Douglas fallback when |sigma - 1| < 0.02]

5. Six-term additive delivery path:
   T_delivery = T_cog + T_tool + T_mat + T_verif + T_reg + T_deploy

6. Counterfactual marginal return (ΔY):
   ΔY(t) = Stock_active(t) - Stock_frozen_2025_AI(t)`}
            </pre>
          </div>

          <div className="acm2-figure-bay" style={{ margin: 0 }}>
            <h3 className="acm2-h3">Errors audited &amp; retired from v1 (Oct 2026)</h3>
            <ul style={{ paddingLeft: "1.15rem", fontSize: "0.84rem", lineHeight: 1.62, color: "var(--v2-ink-mid)", margin: "0.75rem 0 0" }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Silent <code>min(1)</code> compute clamp removed:</strong> v1 discarded surplus US compute in 33 of 41 quarters (100× starting US compute added only +0.06% to 2035 software).
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Opening compute ratio fixed:</strong> replaced illustrative 1.0 vs 0.55 (1.82×) with CTS&apos;s Dec 2026 hierarchy (73× / 11× / 8.1×) and 4-factor State Command layer.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Copy-pasted sector parameters eliminated:</strong> v1 assigned identical α=0.25, σ=0.32 to both grid and fusion (infinite AI ceiling 1.145×). All five domains now use distinct priors plus three rival structures.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Empty initial pipeline fixed:</strong> v2 initializes steady-state work-in-progress and adds an exact age-bucketed <code>cohort_queue</code> rival preventing quarter-1 commissioning.
              </li>
              <li>
                <strong>Parity verified:</strong> <code>lib/acm-v2/engine.ts</code> matches <code>scripts/acm_v2_engine.py</code> to &lt;10⁻⁹ across all 18 preset × rival combinations.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Citation & Honest Disclosure */}
      <section className="acm2-section" id="about">
        <div className="acm2-grid-2">
          <div>
            <p className="acm2-kicker">Citation</p>
            <h2 className="acm2-h2">Cite this edition</h2>
            <pre style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.73rem", background: "var(--v2-ivory)", border: "1px solid var(--v2-rule)", padding: "0.9rem", overflowX: "auto" }}>
              {BIBTEX}
            </pre>
            <button className="acm2-btn" onClick={copyBib} style={{ marginTop: "0.5rem" }} type="button">
              {bibCopied ? "BibTeX copied ✓" : "Copy BibTeX"}
            </button>
          </div>
          <div>
            <p className="acm2-kicker">Authorship &amp; transparency</p>
            <h2 className="acm2-h2">Role of AI &amp; review boundaries</h2>
            <div className="acm2-prose" style={{ fontSize: "0.94rem" }}>
              <p>
                <strong>Project author:</strong> Jinhua Yip. This project originated as an inquiry
                into whether frontier AI leadership translates mechanically into economic power,
                scientific outcomes, and national security.
              </p>
              <p>
                <strong>AI assistance disclosure:</strong> Frontier AI systems assisted with
                bilingual literature search, simulation coding, automated parity testing, and
                interface engineering. Simulated multi-persona reviews and independent model checks
                do <strong>not</strong> constitute peer review or named subject-matter expert endorsement.
                Spot an error? Open an issue on{" "}
                <a href="https://github.com/yippy141/AI-Carrying-Capacity" rel="noopener noreferrer" target="_blank">
                  GitHub
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
