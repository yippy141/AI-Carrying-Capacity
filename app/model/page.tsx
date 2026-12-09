import type { Metadata } from "next";
import { Suspense } from "react";
import { ModelWorkbench } from "@/components/v2/ModelWorkbench";

export const metadata: Metadata = {
  title: "Model Workbench"
};

export default function ModelPage() {
  return (
    <main id="main-content">
      <Suspense
        fallback={
          <div className="acm2-page" style={{ padding: "4rem 2rem", fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.85rem", color: "var(--v2-ink-muted)" }}>
            Loading AI Conversion Model v2.0…
          </div>
        }
      >
        <ModelWorkbench />
      </Suspense>
    </main>
  );
}
