import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"


export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données (RGPD) du site Parfum Similaire.",
  alternates: { canonical: "/confidentialite" },
}

// Textes validés par le gérant le 11/12/2026 (brouillon de référence : document
// « Parfum Similaire — textes légaux à valider »). Coordonnées du médiateur à ajouter.
const SECTIONS: LegalSection[] = [
  {
    id: "responsable",
    title: "Responsable du traitement",
    body: (
      <LegalText>
        <p>{"Le responsable du traitement de vos données est l'éditeur du site, identifié dans les mentions légales. Contact : info@parfum-similaire.com."}</p>
      </LegalText>
    ),
  },
  {
    id: "donnees",
    title: "Données collectées, finalités et bases légales",
    body: (
      <LegalText>
        <ul>
          <li>{"Identité, adresse, e-mail, téléphone et contenu de la commande : traitement, livraison et suivi de la commande, service client (exécution du contrat)."}</li>
          <li>{"Factures et pièces comptables : obligations comptables et fiscales (obligation légale)."}</li>
          <li>{"Adresse e-mail : envoi de la lettre d'information et d'offres (consentement, retirable à tout moment par le lien de désinscription)."}</li>
          <li>{"Données de navigation : mesure d'audience et amélioration du site (consentement, pour les traceurs non essentiels)."}</li>
        </ul>
        <p>{"Les données de paiement sont traitées par le prestataire de paiement ; nous n'y avons pas accès."}</p>
      </LegalText>
    ),
  },
  {
    id: "sous-traitants",
    title: "Destinataires et sous-traitants",
    body: (
      <LegalText>
        <p>{"Vos données ne sont ni vendues ni cédées. Elles sont accessibles à nos équipes et aux prestataires qui interviennent pour notre compte : Shopify (boutique et paiement), Vercel (hébergement du site), Klaviyo (envoi des e-mails), Colissimo (livraison)."}</p>
      </LegalText>
    ),
  },
  {
    id: "transferts",
    title: "Transferts hors Union européenne",
    body: (
      <LegalText>
        <p>{"Certains prestataires sont établis ou hébergent des données hors de l'Union européenne. Ces transferts sont encadrés par les garanties prévues par le RGPD, notamment les clauses contractuelles types de la Commission européenne."}</p>
      </LegalText>
    ),
  },
  {
    id: "conservation",
    title: "Durées de conservation",
    body: (
      <LegalText>
        <ul>
          <li>{"Compte client et historique de commandes : 3 ans après le dernier achat ou le dernier contact."}</li>
          <li>{"Factures et pièces comptables : 10 ans."}</li>
          <li>{"Inscription à la lettre d'information : jusqu'à la désinscription, ou 3 ans sans interaction."}</li>
          <li>{"Traceurs : 13 mois au plus ; choix de consentement : 6 mois."}</li>
        </ul>
      </LegalText>
    ),
  },
  {
    id: "droits",
    title: "Vos droits",
    body: (
      <LegalText>
        <p>{"Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité, ainsi que du droit de définir le sort de vos données après votre décès. Pour les exercer, écrivez à info@parfum-similaire.com ; nous répondons dans un délai d'un mois. Vous pouvez également saisir la CNIL (www.cnil.fr)."}</p>
      </LegalText>
    ),
  },
]

export default function ConfidentialitePage() {
  return <LegalPageLayout title="Politique de confidentialité" sections={SECTIONS} />
}
