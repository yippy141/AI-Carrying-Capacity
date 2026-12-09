import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="acm2-footer">
      <div className="acm2-footer-inner">
        <div>
          <strong style={{ fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1rem", color: "var(--v2-ink)" }}>
            AI Conversion Model (ACM v2.2)
          </strong>
          <p style={{ margin: "0.35rem 0 0" }}>
            Jinhua Yip · Released 9 December 2026 · Evidence cutoff 8 December 2026. Conditional
            scenario simulator and source atlas; no single composite country score. All
            calculations run strictly client-side.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="acm2-footer-links">
          <Link href="/">Study</Link>
          <Link href="/model">Workbench</Link>
          <Link href="/domains">Domains</Link>
          <Link href="/evidence">Sources &amp; Equations</Link>
          <Link href="/evidence#missingness">Missingness</Link>
          <Link href="/evidence#about">Citation &amp; Disclosure</Link>
          <a
            href="https://github.com/yippy141/AI-Carrying-Capacity"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
