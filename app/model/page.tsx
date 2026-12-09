import type { Metadata } from "next";
import { Suspense } from "react";
import { ModelWorkbench } from "@/components/v2/ModelWorkbench";

export const metadata: Metadata = {
  title: "Scenario Simulator"
};

export default function ModelPage() {
  return (
    <main id="main-content">
      <Suspense
        fallback={
          <div className="acm2-sim-page" style={{ padding: "4rem 2rem", fontFamily: "var(--font-inter), sans-serif", fontSize: "0.9rem", color: "var(--v2-ink-muted)" }}>
            Loading AI Conversion Model simulator…
          </div>
        }
      >
        <ModelWorkbench />
      </Suspense>
    </main>
  );
}
