import { ModelNotes } from "@/components/acm/ModelNotes";
import "@/components/acm/acm.css";
export const metadata = { title: "Model equations & methods" };
export default function Methods() {
  return <main id="main-content" className="acm-method-page"><h1>How the conversion model works</h1><p>Five domains, two actors, forty quarterly transitions. Every curve follows explicit scenario assumptions.</p><ModelNotes/></main>;
}
