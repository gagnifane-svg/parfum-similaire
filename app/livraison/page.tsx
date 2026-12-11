import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"


export const metadata: Metadata = {
  title: "Livraison",
  description: "Politique de livraison du site Parfum Similaire.",
  alternates: { canonical: "/livraison" },
}

// Textes validés par le gérant le 11/12/2026 (brouillon de référence : document
// « Parfum Similaire — textes légaux à valider »). Coordonnées du médiateur à ajouter.
const SECTIONS: LegalSection[] = [
  {
    id: "transporteur",
    title: "Préparation et transporteur",
    body: (
      <LegalText>
        <p>{"Les commandes sont préparées généralement sous 48 heures, puis remises à Colissimo (La Poste). Un e-mail contenant le numéro de suivi vous est adressé à l'expédition."}</p>
      </LegalText>
    ),
  },
  {
    id: "delais",
    title: "Délais",
    body: (
      <LegalText>
        <p>{"La livraison intervient sous 1 à 3 jours ouvrés après l'expédition en France métropolitaine, et jusqu'à 5 jours ouvrés en période exceptionnelle (fêtes de fin d'année, opérations commerciales)."}</p>
      </LegalText>
    ),
  },
  {
    id: "zones",
    title: "Zones desservies et frais",
    body: (
      <LegalText>
        <p>{"En France métropolitaine, la livraison coûte 4,90 € ; elle est offerte à partir de 39 € d'achat. Pour les autres destinations proposées, le montant est affiché avant la validation de votre commande."}</p>
      </LegalText>
    ),
  },
  {
    id: "suivi",
    title: "Suivi, retard et colis perdu",
    body: (
      <LegalText>
        <p>{"Vous suivez votre colis à l'aide du numéro transmis par e-mail. Si le délai annoncé est dépassé ou si le colis est indiqué comme livré sans que vous l'ayez reçu, écrivez à info@parfum-similaire.com : nous ouvrons une enquête auprès du transporteur et, si le colis est déclaré perdu, nous vous le renvoyons ou vous remboursons, selon votre choix."}</p>
      </LegalText>
    ),
  },
  {
    id: "reception",
    title: "À la réception",
    body: (
      <LegalText>
        <p>{"Si le colis est abîmé, signalez-le au livreur lorsque c'est possible et écrivez-nous dans les meilleurs délais, photographie à l'appui. Vos droits au titre des garanties légales restent entiers."}</p>
      </LegalText>
    ),
  },
]

export default function LivraisonPage() {
  return <LegalPageLayout title="Livraison" sections={SECTIONS} />
}
