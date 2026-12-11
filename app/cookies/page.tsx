import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"

export const metadata: Metadata = {
  title: "Politique cookies",
  description: "Politique de gestion des cookies du site Parfum Similaire.",
  alternates: { canonical: "/cookies" },
}

// Textes validés par le gérant le 11/12/2026 (brouillon de référence : document
// « Parfum Similaire — textes légaux à valider »). Coordonnées du médiateur à ajouter.
const SECTIONS: LegalSection[] = [
  {
    id: "definition",
    title: "Ce qu'est un cookie",
    body: (
      <LegalText>
        <p>{"Un cookie est un petit fichier déposé sur votre appareil lors de la visite d'un site. Il permet, par exemple, de conserver votre panier ou de mesurer la fréquentation."}</p>
      </LegalText>
    ),
  },
  {
    id: "liste",
    title: "Cookies utilisés",
    body: (
      <LegalText>
        <ul>
          <li>{"Nécessaires : panier, sécurité du paiement, mémorisation de votre choix. Ils ne requièrent pas de consentement."}</li>
          <li>{"Mesure d'audience : fréquentation des pages, pour améliorer le site. Soumis à votre consentement."}</li>
          <li>{"Marketing : lettre d'information et personnalisation des offres. Soumis à votre consentement."}</li>
        </ul>
      </LegalText>
    ),
  },
  {
    id: "consentement",
    title: "Votre choix",
    body: (
      <LegalText>
        <p>{"Lors de votre première visite, un bandeau vous permet d'accepter ou de refuser les cookies non nécessaires, avec la même facilité. Vous pouvez revenir sur votre choix à tout moment :"}</p>
        <CookiePreferencesButton />
      </LegalText>
    ),
  },
  {
    id: "durees",
    title: "Durée",
    body: (
      <LegalText>
        <p>{"Les cookies soumis à consentement ont une durée de vie maximale de 13 mois."}</p>
      </LegalText>
    ),
  },
]

export default function CookiesPage() {
  return <LegalPageLayout title="Politique cookies" sections={SECTIONS} />
}
