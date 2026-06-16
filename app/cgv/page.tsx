import type { Metadata } from "next"
import { LegalPageLayout, type LegalSection } from "@/components/legal-page"
import { LEGAL_FACTS } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente du site Parfum Similaire.",
  alternates: { canonical: "/cgv" },
}

// Structure CGV (brief §4.2), droit français exclusivement. Contenu = juriste.
const SECTIONS: LegalSection[] = [
  { id: "droit-applicable", title: "Droit applicable", prepNote: "Droit français exclusivement (toute référence au droit espagnol / loi 34/2002 supprimée)." },
  { id: "produits", title: "Description des produits", prepNote: "Cosmétiques / parfums fabriqués en France ; formulation « modèle inspirations » — sans nom de marque de luxe, sans « réplique / copie »." },
  { id: "prix", title: "Prix", prepNote: `Prix unique TTC en ${LEGAL_FACTS.currency}, mention TVA (à aligner avec la décision prix en cours).` },
  { id: "commande", title: "Commande, paiement et disponibilité" },
  { id: "livraison", title: "Livraison", prepNote: `${LEGAL_FACTS.carrier} — ${LEGAL_FACTS.deliveryDelay} ; zones desservies à préciser.` },
  { id: "retractation", title: "Droit de rétractation", prepNote: `${LEGAL_FACTS.withdrawalDays}, sans exclusion des articles soldés ; inclure les modalités et le formulaire type de rétractation.` },
  { id: "retours", title: "Retours et remboursements", prepNote: "Remboursement dans les délais légaux (14 jours après rétractation)." },
  { id: "garanties", title: "Garanties légales", prepNote: "Garantie de conformité et garantie des vices cachés (obligatoire en France)." },
  { id: "mediation", title: "Médiation de la consommation", prepNote: "Coordonnées du médiateur (médiateur à désigner)." },
  { id: "service-client", title: "Service client" },
]

export default function CgvPage() {
  return <LegalPageLayout title="Conditions générales de vente" sections={SECTIONS} />
}
