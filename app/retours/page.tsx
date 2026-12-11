import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"


export const metadata: Metadata = {
  title: "Retours et remboursements",
  description: "Politique de retour et de remboursement du site Parfum Similaire.",
  alternates: { canonical: "/retours" },
}

// Textes validés par le gérant le 11/12/2026 (brouillon de référence : document
// « Parfum Similaire — textes légaux à valider »). Coordonnées du médiateur à ajouter.
const SECTIONS: LegalSection[] = [
  {
    id: "retractation",
    title: "Droit de rétractation",
    body: (
      <LegalText>
        <p>{"Vous disposez de 14 jours à compter de la réception de votre colis pour changer d'avis, sans avoir à vous justifier. Ce droit s'applique à tous les articles, y compris ceux achetés en promotion."}</p>
        <p>{"Pour l'exercer, écrivez à info@parfum-similaire.com en indiquant votre nom, votre numéro de commande et les articles concernés. Vous pouvez reprendre le modèle ci-dessous. Nous accusons réception de votre demande par e-mail."}</p>
        <p>{"« À l'attention de Global Beauty Industrie, 9 rue Joseph et Étienne de Montgolfier, 93110 Rosny-sous-Bois. Je vous notifie par la présente ma rétractation du contrat portant sur la vente des articles suivants : (articles). Commande n° (numéro), reçue le (date). Nom et adresse. Date. »"}</p>
      </LegalText>
    ),
  },
  {
    id: "etat",
    title: "État des articles retournés",
    body: (
      <LegalText>
        <p>{"Pour des raisons d'hygiène et de protection de la santé, un flacon dont le scellé ou le film de protection a été retiré après la livraison ne peut pas être repris, comme le prévoit l'article L. 221-28 du Code de la consommation. Les articles doivent être renvoyés complets, dans leur emballage d'origine."}</p>
      </LegalText>
    ),
  },
  {
    id: "renvoi",
    title: "Renvoi du colis",
    body: (
      <LegalText>
        <p>{"Vous renvoyez les articles dans les 14 jours qui suivent votre demande, à l'adresse qui vous est confirmée par e-mail. Les frais de renvoi sont à votre charge, sauf erreur de notre part ou produit défectueux. Nous vous recommandons un envoi suivi."}</p>
      </LegalText>
    ),
  },
  {
    id: "remboursement",
    title: "Remboursement",
    body: (
      <LegalText>
        <p>{"Nous vous remboursons la totalité des sommes versées, frais de livraison standard compris, au plus tard 14 jours après avoir été informés de votre rétractation. Le remboursement peut être différé jusqu'à la réception des articles ou la preuve de leur expédition. Il est effectué par le moyen de paiement utilisé lors de la commande."}</p>
      </LegalText>
    ),
  },
  {
    id: "defectueux",
    title: "Colis endommagé, produit défectueux ou erreur de préparation",
    body: (
      <LegalText>
        <p>{"Écrivez-nous à info@parfum-similaire.com avec votre numéro de commande et, si possible, une photographie. Nous vous proposons, selon votre choix et dans le cadre de la garantie légale de conformité, le remplacement du produit ou son remboursement, sans frais pour vous."}</p>
      </LegalText>
    ),
  },
]

export default function RetoursPage() {
  return <LegalPageLayout title="Retours et remboursements" sections={SECTIONS} />
}
