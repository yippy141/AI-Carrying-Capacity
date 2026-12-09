"use client";

import { useEffect, useRef, useState } from "react";
import { SOURCE_MAP, type EvidenceClass, type SourceRecord } from "@/lib/acm-v2/sources";

const CLASS_LABEL: Record<EvidenceClass, string> = {
  observed: "Observed",
  estimated: "Estimated",
  official_claim: "Official claim",
  prior: "Prior",
  missing: "Missing"
};

export function EvidenceTag({ cls }: { cls: EvidenceClass }) {
  return (
    <span className="acm2-tag" data-cls={cls}>
      {CLASS_LABEL[cls]}
    </span>
  );
}

export function SourceLink({
  sourceId,
  label
}: {
  sourceId: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const record: SourceRecord | undefined = SOURCE_MAP[sourceId];

  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    // Move initial focus inside dialog
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // Restore focus to opener cleanly on close
      opener?.focus();
    };
  }, [open]);

  if (!record) return null;

  return (
    <>
      <button
        className="acm2-src-btn"
        onClick={() => setOpen(true)}
        ref={openerRef}
        type="button"
      >
        {label ?? record.publisher.split("(")[0].trim()}
      </button>
      {open && (
        <div
          aria-label={`Source record: ${record.title}`}
          aria-modal="true"
          className="acm2-modal-backdrop"
          onClick={() => setOpen(false)}
          role="dialog"
        >
          <div
            className="acm2-drawer"
            onClick={(e) => e.stopPropagation()}
            ref={drawerRef}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <EvidenceTag cls={record.evidenceClass} />
              <button
                className="acm2-btn"
                onClick={() => setOpen(false)}
                ref={closeBtnRef}
                type="button"
              >
                Close
              </button>
            </div>
            <p className="acm2-kicker" style={{ marginBottom: "0.35rem" }}>
              {record.language} · {record.date} · {record.domain}
              {record.isInternalSynthesis ? " · internal synthesis" : ""}
            </p>
            <h3 className="acm2-h3" style={{ fontSize: "1.45rem", marginBottom: "0.35rem" }}>
              {record.title}
            </h3>
            <p style={{ fontSize: "0.88rem", color: "var(--v2-ink-muted)", marginBottom: "1.25rem" }}>
              {record.publisher}
            </p>

            <dl style={{ borderTop: "1px solid var(--v2-rule)", fontSize: "0.88rem" }}>
              <div style={{ padding: "0.85rem 0", borderBottom: "1px solid var(--v2-rule)" }}>
                <dt style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", textTransform: "uppercase", color: "var(--v2-ink-muted)", marginBottom: "0.25rem" }}>
                  Reported anchor
                </dt>
                <dd style={{ margin: 0, color: "var(--v2-ink)" }}>{record.keyMetric}</dd>
              </div>
              <div style={{ padding: "0.85rem 0", borderBottom: "1px solid var(--v2-rule)" }}>
                <dt style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", textTransform: "uppercase", color: "var(--v2-ink-muted)", marginBottom: "0.25rem" }}>
                  Unit &amp; denominator
                </dt>
                <dd style={{ margin: 0, color: "var(--v2-ink-mid)" }}>{record.denominator}</dd>
              </div>
              <div style={{ padding: "0.85rem 0", borderBottom: "1px solid var(--v2-rule)" }}>
                <dt style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.7rem", textTransform: "uppercase", color: "var(--v2-ink-muted)", marginBottom: "0.25rem" }}>
                  Key limitation
                </dt>
                <dd style={{ margin: 0, color: "var(--v2-ink-mid)" }}>{record.caveat}</dd>
              </div>
            </dl>

            <div style={{ marginTop: "1.35rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a
                className="acm2-btn acm2-btn-primary"
                href={record.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Open original source ↗
              </a>
              <span style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-ink-muted)", alignSelf: "center" }}>
                id: {record.id}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
