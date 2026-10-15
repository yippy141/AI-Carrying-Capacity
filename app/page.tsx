import { requireAcmReview } from "@/lib/acmReview";
import { AdoptionPreview } from "@/components/acm/AdoptionPreview";
import { Workspace } from "@/components/acm/Workspace";
import { AdoptionDepthFigure } from "@/components/visuals/AdoptionDepthFigure";
import { loadReaderEdition, editionMode } from "@/lib/readerEdition";
export default function FlagshipPage() {
  const mode = editionMode();
  const edition = loadReaderEdition(mode);
  if (mode === "publication") requireAcmReview();
  return <Workspace mode={mode} adoptionPreview={<AdoptionPreview observations={edition.observations}/>} adoption={<AdoptionDepthFigure observations={edition.observations}/>}/>;
}
