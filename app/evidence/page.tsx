import type { Metadata } from "next";
import { EvidenceExplorer } from "@/components/v2/EvidenceExplorer";

export const metadata: Metadata = {
  title: "Evidence, Missingness & Equations"
};

export default function EvidencePage() {
  return <EvidenceExplorer />;
}
