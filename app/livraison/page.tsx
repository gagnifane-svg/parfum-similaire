import type { Metadata } from "next"
import { LegalPageLayout, type LegalSection } from "@/components/legal-page"
import { LEGAL_FACTS } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Livraison",
  description: "Politique de livraison du site Parfum Similaire.",
  alternates: { canonical: "/livraison" },
}

// Structure livraison (brief §4.5). Contenu = juriste.
const SECTIONS: LegalSection[] = [
  { id: "transporteur", title: "Transporteur et délais", prepNote: `${LEGAL_FACTS.carrier} — ${LEGAL_FACTS.deliveryDelay}.` },
  { id: "zones", title: "Zones desservies et frais" },
  { id: "suivi", title: "Suivi de commande, retards et pertes" },
]

export default function LivraisonPage() {
  return <LegalPageLayout title="Livraison" sections={SECTIONS} />
}
