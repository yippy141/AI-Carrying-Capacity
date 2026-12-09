"use client";

import { useMemo, useState } from "react";
import { formatCoreEquationsText } from "@/lib/acm-v2/engine";
import {
  EXTERNAL_SOURCES_COUNT,
  INTERNAL_SYNTHESIS_COUNT,
  MISSINGNESS_MATRIX,
  SOURCES_V2,
  VALUE_CAPTURE_STACK,
  type EvidenceClass
} from "@/lib/acm-v2/sources";
import { EvidenceTag, SourceLink } from "./EvidenceBadge";
import { MacroBenchmarkTable } from "./TrajectoryCharts";

const BIBTEX = `@misc{yip2026acm,
  title  = {AI Conversion Model (ACM v2.2): From Compute Stock to Sectoral Capability},
  author = {Yip, Jinhua},
  year   = {2026},
  month  = dec,
  note   = {Edition v2.2.0, evidence cutoff 2026-12-08},
  url    = {https://github.com/yippy141/AI-Carrying-Capacity}
}`;

export function EvidenceExplorer() {
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<string>("all");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");
  const [bibStatus, setBibStatus] = useState<"idle" | "copied" | "error">("idle");

  const coreEquations = useMemo(() => formatCoreEquationsText(), []);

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
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(BIBTEX);
      setBibStatus("copied");
      setTimeout(() => setBibStatus("idle"), 2200);
    } catch {
      setBibStatus("error");
    }
  };

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <p className="acm2-kicker">Evidence Atlas, Methods &amp; Audit · Edition v2.2 · Cutoff 8 Dec 2026</p>
      <h1 className="acm2-h1" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)", maxWidth: "26ch" }}>
        Sources, missing data, and equations
      </h1>
      <p className="acm2-lead" style={{ fontSize: "1.12rem", marginTop: "0.85rem" }}>
        Every empirical anchor links to a dated English, Chinese, or Japanese external record.
        Unmeasured quantities remain flagged as <code>missing</code> in the register; where the
        simulator requires a numerical input, it uses an explicit scenario <code>prior</code>.
      </p>

      {/* Quick Anchor Nav */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--v2-rule)", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.76rem" }}>
        <a href="#register">Sources ({EXTERNAL_SOURCES_COUNT} external + {INTERNAL_SYNTHESIS_COUNT} internal)</a>
        <a href="#missingness">Coverage &amp; missingness</a>
        <a href="#macro">Macro accounts &amp; stack margins</a>
        <a href="#equations">Generated equations &amp; audit trail</a>
        <a href="#about">Citation &amp; AI disclosure</a>
      </div>

      {/* 1. Source Register */}
      <section id="register" style={{ marginTop: "2.5rem" }}>
        <h2 className="acm2-h2">Source &amp; prior register</h2>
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
          Showing {filtered.length} of {SOURCES_V2.length} entries ({EXTERNAL_SOURCES_COUNT} curated external sources +{" "}
          {INTERNAL_SYNTHESIS_COUNT} internal synthesis files; ~100 legacy rows also reside in{" "}
          <code>data/sources/source_register.csv</code>).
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
                      {s.isInternalSynthesis ? " · INTERNAL" : ""}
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

        {/* Mobile single-record stacked view — preserves Denominator alongside every anchor */}
        <div className="acm2-mobile-only">
          {filtered.map((s) => (
            <article key={s.id} style={{ borderTop: "1px solid var(--v2-rule-strong)", padding: "0.95rem 0", overflowWrap: "anywhere" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.68rem", color: "var(--v2-ink-muted)" }}>
                  {s.language} · {s.date} · {s.domain}
                  {s.isInternalSynthesis ? " · INTERNAL" : ""}
                </span>
                <EvidenceTag cls={s.evidenceClass} />
              </div>
              <h3 className="acm2-h3" style={{ fontSize: "1.02rem" }}>{s.title}</h3>
              <p style={{ fontSize: "0.78rem", color: "var(--v2-ink-muted)", margin: "0 0 0.45rem" }}>{s.publisher}</p>
              <p style={{ fontSize: "0.84rem", margin: "0 0 0.3rem" }}>{s.keyMetric}</p>
              <p style={{ fontSize: "0.74rem", color: "var(--v2-ink-muted)", margin: "0 0 0.35rem" }}>
                <strong>Denom:</strong> {s.denominator}
              </p>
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
          filled by silent imputation. Compare with the OECD.AI Index (2026), which covers 38 OECD
          members (no comparable China score) and normalizes per working-age inhabitant.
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

      {/* 3. External Macroeconomic Accounts & Contestable Value-Capture Stack */}
      <section className="acm2-section" id="macro">
        <div className="acm2-grid-2" style={{ gap: "2.5rem" }}>
          <div>
            <p className="acm2-kicker">National accounts reference</p>
            <h2 className="acm2-h2">Why published macro estimates measure different objects</h2>
            <div className="acm2-prose" style={{ fontSize: "0.96rem", marginBottom: "1.1rem" }}>
              <p>
                Headline comparisons often place incompatible quantities on the same scale.{" "}
                <SourceLink label="Acemoglu (2024)" sourceId="acemoglu-2024" /> estimates a 10-year{" "}
                <strong>TFP level</strong> gain below 0.53%, whereas the{" "}
                <SourceLink label="OECD G7 study" sourceId="oecd-g7-2025" /> reports annual{" "}
                <strong>labor-productivity growth</strong> (0.41–1.28 pp/yr, including capital
                deepening). Meanwhile, the{" "}
                <SourceLink label="Federal Reserve (July 2026)" sourceId="fed-buildout-2026" />{" "}
                measures selected <strong>2026 Q1 SAAR</strong> expenditure contributions (+1.18 pp
                gross minus 0.45 pp adjusted net exports of computers, peripherals &amp; parts =
                +0.73 pp) — a one-quarter capex pace, not persistent annual TFP.
              </p>
            </div>
            <MacroBenchmarkTable />
          </div>

          <div>
            <p className="acm2-kicker">Contestable rent-capture hypothesis</p>
            <h2 className="acm2-h2">Where margins and bottlenecks currently sit</h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--v2-ink-mid)", marginBottom: "1rem" }}>
              Whether open-weight model commoditization pushes durable economic rents toward
              foundries, hyperscalers, lithography tools, or power equipment remains an empirical
              question. Below are FY2025–26 audited segment operating margins (broad business units,
              not AI-only rents) alongside erosion pressures such as custom ASICs and vendor
              capacity backstops.
            </p>
            <div className="acm2-desktop-only">
              <table className="acm2-table" style={{ fontSize: "0.78rem" }}>
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>FY2025–26 filed anchor</th>
                    <th>Erosion pressure</th>
                  </tr>
                </thead>
                <tbody>
                  {VALUE_CAPTURE_STACK.map((row) => (
                    <tr key={row.layer}>
                      <td><strong>{row.layer}</strong></td>
                      <td style={{ color: "var(--v2-ink-mid)" }}>{row.anchor}</td>
                      <td style={{ color: "var(--v2-ink-muted)" }}>{row.erosion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="acm2-mobile-only">
              {VALUE_CAPTURE_STACK.map((row) => (
                <div key={row.layer} style={{ borderBottom: "1px solid var(--v2-rule)", padding: "0.65rem 0", fontSize: "0.82rem" }}>
                  <strong>{row.layer}</strong>
                  <p style={{ margin: "0.2rem 0", color: "var(--v2-ink-mid)" }}>{row.anchor}</p>
                  <p style={{ margin: 0, fontSize: "0.74rem", color: "var(--v2-ink-muted)" }}>Erosion: {row.erosion}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Generated Equations & Transparent Audit Trail */}
      <section className="acm2-section" id="equations">
        <p className="acm2-kicker">Model specification &amp; audit trail</p>
        <h2 className="acm2-h2">Core v2.2 equations (auto-generated from parameters)</h2>
        <p className="acm2-prose" style={{ fontSize: "0.94rem", marginBottom: "1rem" }}>
          The specification below is rendered directly from <code>lib/acm-v2/parameters.json</code>{" "}
          via <code>formatCoreEquationsText()</code> and checked by automated tests so published
          exponents cannot drift from the running engine. Theoretical IR motivation for relative
          shift rates draws on <SourceLink label="Powell (2006)" sourceId="powell-2006" />, though
          ACM reports descriptive sectoral shift rates rather than a formal bargaining or conflict
          indicator.
        </p>
        <div className="acm2-grid-2" style={{ marginTop: "1rem" }}>
          <div className="acm2-figure-bay" style={{ margin: 0 }}>
            <h3 className="acm2-h3">Core v2.2 equations (quarterly, 2026 Q4–2040 Q4, dt = 0.25 yr)</h3>
            <pre
              aria-label="Core ACM v2.2 simulation equations"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", lineHeight: 1.65, whiteSpace: "pre-wrap", color: "var(--v2-ink)", margin: "0.75rem 0 0" }}
              tabIndex={0}
            >
              {coreEquations}
            </pre>
          </div>

          <div className="acm2-figure-bay" style={{ margin: 0 }}>
            <h3 className="acm2-h3">Errors caught &amp; fixed across v1 → v2.0 → v2.1 → v2.2</h3>
            <ul style={{ paddingLeft: "1.15rem", fontSize: "0.84rem", lineHeight: 1.62, color: "var(--v2-ink-mid)", margin: "0.75rem 0 0" }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>v2.2 UI/engine sigma reconciliation &amp; genuine σ &gt; 1 rival:</strong> Unified elasticity computation in <code>effectiveSigma()</code> (fixing a v2.1 mismatch where the workbench showed σ &gt; 1 while the engine kept all five sectors below 1 under broad automation) and lifted all five sectors strictly above 1.0 under Broad Automation.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>v2.2 opening-stock neutrality &amp; zero-drift equations:</strong> Made <code>Own 2026 Q4 = 100</code> the default for both US and China (moving stylized relative opening stocks behind an explicit experimental toggle), switched grid power scaling to linear (<code>powerGridExponent = 1.00</code>), generated the equations block above directly from <code>parameters.json</code>, removed the synthetic velocity aggregate from macro benchmarks, and added direct IFMIF-DONES &amp; ORNL irradiation sources.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>v2.1 conservation, 2026 Q4 anchor &amp; State Command:</strong> Fixed domain compute overspending (159–161% → strict 100%), anchored starts to <code>2026 Q4</code>, reconciled Layer 04 State Command (`4.91M` vs `0.45M` = `10.8×`) with zero double-haircut, adopted strict `min(C,P)` + default `cohort_queue`, froze opening inference in null runs, and removed legacy `/api/conversion`.
              </li>
              <li>
                <strong>Parity verified:</strong> <code>lib/acm-v2/engine.ts</code> matches <code>scripts/acm_v2_engine.py</code> recursively to &lt;10⁻⁹ across 29 verification runs (15 automated acceptance suites including equation-consistency and hostile-URL fuzz tests).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Citation & Honest Disclosure */}
      <section className="acm2-section" id="about">
        <div className="acm2-grid-2">
          <div>
            <p className="acm2-kicker">Citation</p>
            <h2 className="acm2-h2">Cite this edition</h2>
            <pre
              aria-label="BibTeX citation for ACM v2.2"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.73rem", background: "var(--v2-ivory)", border: "1px solid var(--v2-rule)", padding: "0.9rem", overflowX: "auto" }}
              tabIndex={0}
            >
              {BIBTEX}
            </pre>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
              <button className="acm2-btn" onClick={copyBib} type="button">
                {bibStatus === "copied" ? "BibTeX copied ✓" : "Copy BibTeX"}
              </button>
              {bibStatus === "error" && (
                <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-crimson)" }}>
                  Clipboard blocked — highlight and copy the BibTeX block above manually.
                </span>
              )}
            </div>
          </div>
          <div>
            <p className="acm2-kicker">Authorship &amp; transparency</p>
            <h2 className="acm2-h2">Role of AI &amp; review boundaries</h2>
            <div className="acm2-prose" style={{ fontSize: "0.94rem" }}>
              <p>
                <strong>Project author:</strong> Jinhua Yip. This project examines how and why
                frontier AI compute leads diverge from realized industrial, scientific, and
                strategic outcomes across distinct physical sectors.
              </p>
              <p>
                <strong>AI assistance &amp; audit disclosure:</strong> Frontier AI models assisted
                with bilingual literature search, simulation engineering, independent code/equation
                audits (including the v2.0 → v2.1 → v2.2 fixes logged above), automated parity
                testing, and interface engineering. Independent model audits and AI-assisted reviews
                archived under <code>reports/</code> and <code>research/</code> are{" "}
                <strong>not</strong> human peer review or named subject-matter expert endorsement.
                Note also that shareable workbench URLs store scenario controls in query parameters
                (which may appear in ordinary web-host access logs). Spot an error? Open an issue on{" "}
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
