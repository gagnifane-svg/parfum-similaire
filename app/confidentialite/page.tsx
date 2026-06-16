import type { Metadata } from "next"
import { LegalPageLayout, type LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données (RGPD) du site Parfum Similaire.",
  alternates: { canonical: "/confidentialite" },
}

// Structure RGPD (brief §4.3). Contenu = juriste.
const SECTIONS: LegalSection[] = [
  { id: "responsable", title: "Responsable de traitement", prepNote: "L'éditeur du site (voir mentions légales)." },
  { id: "donnees", title: "Données collectées, finalités et bases légales" },
  { id: "conservation", title: "Durées de conservation" },
  { id: "droits", title: "Vos droits (accès, rectification, effacement, opposition, portabilité)" },
  { id: "sous-traitants", title: "Sous-traitants", prepNote: "Shopify (hébergement / paiement), Klaviyo (email marketing — capture pop-up), outil analytics (à préciser)." },
  { id: "transferts", title: "Transferts hors UE et garanties" },
  { id: "contact-dpo", title: "Contact (DPO / référent)" },
]

export default function ConfidentialitePage() {
  return <LegalPageLayout title="Politique de confidentialité" sections={SECTIONS} />
}
