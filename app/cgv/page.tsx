import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"


export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente du site Parfum Similaire.",
  alternates: { canonical: "/cgv" },
}

// Textes validés par le gérant le 11/12/2026 (brouillon de référence : document
// « Parfum Similaire — textes légaux à valider »). Coordonnées du médiateur à ajouter.
const SECTIONS: LegalSection[] = [
  {
    id: "vendeur",
    title: "Article 1 — Vendeur",
    body: (
      <LegalText>
        <p>{"Le site www.parfum-similaire.com est édité par Global Beauty Industrie (G.B.I.), société par actions simplifiée au capital de 50 000 €, immatriculée au RCS de Bobigny sous le numéro 984 838 193, dont le siège est situé 9 rue Joseph et Étienne de Montgolfier, 93110 Rosny-sous-Bois, France. Numéro de TVA intracommunautaire : FR30984838193. Contact : info@parfum-similaire.com."}</p>
      </LegalText>
    ),
  },
  {
    id: "champ",
    title: "Article 2 — Champ d'application",
    body: (
      <LegalText>
        <p>{"Les présentes conditions s'appliquent à toute commande passée sur le site par un consommateur. Elles prévalent sur tout autre document. La validation d'une commande vaut acceptation des conditions en vigueur à la date de cette commande."}</p>
      </LegalText>
    ),
  },
  {
    id: "produits",
    title: "Article 3 — Produits",
    body: (
      <LegalText>
        <p>{"Les produits proposés sont des eaux de parfum fabriquées en France. Chaque fiche précise la contenance, les notes olfactives et le prix. Les photographies sont aussi fidèles que possible, sans constituer un engagement contractuel sur le rendu des couleurs. Les offres sont valables dans la limite des stocks disponibles."}</p>
      </LegalText>
    ),
  },
  {
    id: "prix",
    title: "Article 4 — Prix",
    body: (
      <LegalText>
        <p>{"Les prix sont indiqués en euros, toutes taxes comprises, hors frais de livraison. Les frais de livraison sont affichés avant la validation de la commande. Le vendeur peut modifier ses prix à tout moment ; le prix applicable est celui affiché au moment de la commande."}</p>
      </LegalText>
    ),
  },
  {
    id: "commande",
    title: "Article 5 — Commande",
    body: (
      <LegalText>
        <p>{"Vous choisissez vos produits, vérifiez votre panier, renseignez vos coordonnées puis validez le paiement. Un e-mail de confirmation récapitule votre commande. Le vendeur peut refuser une commande en cas de litige de paiement antérieur ou de demande anormale."}</p>
      </LegalText>
    ),
  },
  {
    id: "paiement",
    title: "Article 6 — Paiement",
    body: (
      <LegalText>
        <p>{"Le paiement s'effectue en ligne, au comptant, par les moyens proposés lors de la validation de la commande. Les transactions sont traitées par Shopify par connexion chiffrée ; le vendeur n'a pas accès aux données de votre carte bancaire. La commande est préparée après encaissement."}</p>
      </LegalText>
    ),
  },
  {
    id: "livraison",
    title: "Article 7 — Livraison",
    body: (
      <LegalText>
        <p>{"Les commandes sont remises à Colissimo (La Poste) et livrées à l'adresse indiquée lors de la commande. Les délais, zones et frais figurent dans la politique de livraison. En cas de dépassement du délai annoncé, vous pouvez demander la livraison dans un délai supplémentaire raisonnable puis, à défaut, l'annulation de la commande et son remboursement."}</p>
      </LegalText>
    ),
  },
  {
    id: "retractation",
    title: "Article 8 — Droit de rétractation",
    body: (
      <LegalText>
        <p>{"Vous disposez de 14 jours à compter de la réception de votre colis pour vous rétracter, sans avoir à motiver votre décision. Ce droit s'applique à tous les articles, y compris ceux achetés en promotion. Les modalités, le modèle de formulaire et l'exception prévue pour les produits descellés figurent dans la politique de retours."}</p>
      </LegalText>
    ),
  },
  {
    id: "garanties",
    title: "Article 9 — Garanties légales",
    body: (
      <LegalText>
        <p>{"Vous bénéficiez de la garantie légale de conformité pendant deux ans à compter de la délivrance du produit (articles L. 217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil). Pour les mettre en œuvre, écrivez à info@parfum-similaire.com en indiquant votre numéro de commande."}</p>
      </LegalText>
    ),
  },
  {
    id: "precautions",
    title: "Article 10 — Précautions d'emploi",
    body: (
      <LegalText>
        <p>{"Nos parfums sont des produits cosmétiques destinés à un usage externe. En cas de peau sensible, effectuez un essai préalable et cessez l'usage en cas de réaction. Tenez le flacon éloigné de la chaleur et des flammes, et hors de portée des enfants."}</p>
      </LegalText>
    ),
  },
  {
    id: "propriete",
    title: "Article 11 — Propriété intellectuelle",
    body: (
      <LegalText>
        <p>{"Les textes, images et éléments graphiques du site appartiennent au vendeur ou à ses partenaires. Toute reproduction sans autorisation est interdite."}</p>
      </LegalText>
    ),
  },
  {
    id: "donnees",
    title: "Article 12 — Données personnelles",
    body: (
      <LegalText>
        <p>{"Les données collectées lors d'une commande sont traitées conformément à la politique de confidentialité du site."}</p>
      </LegalText>
    ),
  },
  {
    id: "mediation",
    title: "Article 13 — Service client et médiation",
    body: (
      <LegalText>
        <p>{"Pour toute réclamation, écrivez à info@parfum-similaire.com. Si aucune solution n'est trouvée, vous pouvez recourir gratuitement à un médiateur de la consommation, conformément au Code de la consommation."}</p>
      </LegalText>
    ),
  },
  {
    id: "droit-applicable",
    title: "Article 14 — Droit applicable",
    body: (
      <LegalText>
        <p>{"Les présentes conditions sont soumises au droit français. En cas de litige, et après tentative de résolution amiable, les tribunaux compétents sont ceux désignés par les règles de droit commun, le consommateur pouvant saisir la juridiction de son lieu de résidence."}</p>
      </LegalText>
    ),
  },
]

export default function CgvPage() {
  return <LegalPageLayout title="Conditions générales de vente" sections={SECTIONS} />
}
