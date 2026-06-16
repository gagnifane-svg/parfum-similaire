import type { Metadata } from "next"
import { LegalPageLayout, type LegalSection } from "@/components/legal-page"
import { LEGAL_FACTS } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Retours et remboursements",
  description: "Politique de retour et de remboursement du site Parfum Similaire.",
  alternates: { canonical: "/retours" },
}

// Structure retours (brief §4.4). Contenu = juriste.
const SECTIONS: LegalSection[] = [
  { id: "retractation", title: "Droit de rétractation", prepNote: `${LEGAL_FACTS.withdrawalDays} sur TOUS les articles (l'exclusion des articles soldés, illégale, est supprimée).` },
  { id: "modalites", title: "État de retour exigé, modalités d'expédition et prise en charge des frais" },
  { id: "remboursement", title: "Délai et moyen de remboursement", prepNote: "Remboursement dans les 14 jours suivant la rétractation." },
  { id: "defectueux", title: "Produits endommagés ou défectueux", prepNote: "Relève de la garantie légale de conformité." },
]

export default function RetoursPage() {
  return <LegalPageLayout title="Retours et remboursements" sections={SECTIONS} />
}
