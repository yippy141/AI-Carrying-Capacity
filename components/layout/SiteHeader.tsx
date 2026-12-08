"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Study", match: (p: string) => p === "/" },
  { href: "/model", label: "Model", match: (p: string) => p.startsWith("/model") },
  { href: "/domains", label: "Domains", match: (p: string) => p.startsWith("/domains") },
  { href: "/evidence", label: "Evidence", match: (p: string) => p.startsWith("/evidence") }
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="acm2-header">
      <div className="acm2-header-inner">
        <Link className="acm2-brand" href="/">
          <span className="acm2-brand-title">AI Conversion Model</span>
          <span className="acm2-brand-tag">v2.0 · Dec 2026</span>
        </Link>
        <nav aria-label="Primary navigation" className="acm2-nav">
          {NAV_ITEMS.map((item) => (
            <Link
              aria-current={item.match(pathname) ? "page" : undefined}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
