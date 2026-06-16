import { COMPLIANCE_CONFIRMED, COMPLIANCE_REGULATION } from "@/lib/compliance"

// Contenu FAQ — voix de marque : factuelle, franche, vouvoiement, zéro promo.
// RÈGLES VERROUILLÉES : aucun nom de maison/parfum de luxe, aucun « dupe / réplique /
// clone / équivalent de [marque] », aucune comparaison nominale, aucun nom de fabricant,
// aucune norme non confirmée. Le texte ci-dessous EST la source du schema FAQPage
// (rendu visible == JSON-LD, exigence Google).

export type FaqItem = { q: string; a: string }
export type FaqSection = { id: string; title: string; items: FaqItem[] }

// Section conformité — pilotée par le flag (cf. lib/compliance.ts).
// OFF (défaut) : AUCUNE claim réglementaire déduite (ni norme, ni « conforme à »).
// ON (confirmé par écrit) : affirmation complète + documents sur demande.
const CONFORMITE_ITEMS: FaqItem[] = COMPLIANCE_CONFIRMED
  ? [
      {
        q: "Vos parfums sont-ils conformes à la réglementation ?",
        a: `Oui. Nos eaux de parfum sont conformes à la réglementation européenne des cosmétiques (${COMPLIANCE_REGULATION}), qui encadre leur composition et leur mise sur le marché. Chaque produit fait l'objet d'une déclaration au portail européen CPNP et d'un rapport de sécurité (CPSR) avant commercialisation. Les documents de conformité sont disponibles sur demande.`,
      },
      {
        q: "Vos parfums sont-ils sûrs pour la peau ?",
        a: "Comme tout cosmétique mis sur le marché européen, nos parfums font l'objet d'une évaluation de la sécurité avant commercialisation. Un parfum se vaporise sur la peau ou les vêtements ; en cas de peau sensible, faites un essai au creux du coude et cessez l'usage en cas de réaction. Nous ne formulons aucune promesse de nature médicale.",
      },
    ]
  : [
      {
        q: "Vos parfums sont-ils conformes à la réglementation ?",
        a: "Nos parfums sont fabriqués en France. Nous finalisons la documentation réglementaire correspondante et préciserons nos références exactes dès qu'elle sera validée. Pour toute question de conformité d'ici là, écrivez-nous.",
      },
      {
        q: "Vos parfums sont-ils sûrs pour la peau ?",
        a: "Un parfum se vaporise sur la peau ou les vêtements. En cas de peau sensible, faites un essai au creux du coude et cessez l'usage en cas de réaction. Nous ne formulons aucune promesse de nature médicale.",
      },
    ]

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "fabrication",
    title: "Fabrication française",
    items: [
      {
        q: "Où sont fabriqués vos parfums ?",
        a: "Nos parfums sont fabriqués en France, avec un savoir-faire de parfumerie français. Par respect de la confidentialité de nos partenaires, nous ne communiquons ni le nom du façonnier ni le détail du site de production. Ce qui compte est le résultat : une eau de parfum composée et assemblée en France.",
      },
      {
        q: "Qu'est-ce que ça change que ce soit fabriqué en France ?",
        a: "Fabriquer en France implique de respecter le cadre réglementaire européen des cosmétiques, parmi les plus exigeants au monde. Cela permet aussi un contrôle de la composition à chaque étape, en circuit court. Vous payez le parfum et sa fabrication, pas une marque ni une campagne publicitaire.",
      },
    ],
  },
  {
    id: "conformite",
    title: "Conformité & sécurité",
    items: CONFORMITE_ITEMS,
  },
  {
    id: "inspiration",
    title: "Parfums d'inspiration",
    items: [
      {
        q: "Vendez-vous des copies ou des contrefaçons ?",
        a: "Non. Nous créons des compositions originales, fabriquées en France, inspirées de grandes familles olfactives — orientale, boisée, florale, fraîche. Elles ne reproduisent aucune formule protégée et ne portent le nom d'aucune marque. C'est une démarche d'inspiration, parfaitement légale, et non une imitation.",
      },
      {
        q: "C'est quoi un parfum d'inspiration ?",
        a: "Un parfum d'inspiration s'inscrit dans une famille olfactive — par exemple un accord boisé ambré — sans copier une fragrance existante. Le parfumeur compose une création originale qui évoque un univers, pas un produit précis. Vous retrouvez une ambiance olfactive, interprétée à notre façon.",
      },
    ],
  },
  {
    id: "produit",
    title: "Produit & usage",
    items: [
      {
        q: "Combien de temps le parfum tient-il ?",
        a: "Nos eaux de parfum sont fortement concentrées, pour une tenue qui se compte en heures sur la peau, et davantage sur les vêtements. La tenue varie selon le type de peau, la météo et la zone d'application. Vaporisez sur les points de pulsation, cou et poignets, pour une meilleure diffusion.",
      },
      {
        q: "Comment conserver et appliquer mon parfum pour maximiser la tenue ?",
        a: "Conservez le flacon fermé, à l'abri de la lumière directe et des fortes chaleurs. Appliquez sur une peau propre et hydratée, idéalement après la douche : une peau hydratée retient mieux les molécules odorantes. Ne frottez pas les poignets l'un contre l'autre, cela casse le sillage.",
      },
      {
        q: "Quels formats proposez-vous ?",
        a: "Nos parfums sont proposés en flacon, dans les formats indiqués sur chaque fiche produit. Le format disponible et le prix exact figurent sur la page du parfum concerné.",
      },
    ],
  },
  {
    id: "commande",
    title: "Commande & livraison",
    items: [
      {
        q: "Quels sont les délais de livraison ?",
        a: "Les commandes sont expédiées rapidement, généralement sous 48 heures. La livraison est ensuite assurée par Colissimo, sous 1 à 3 jours ouvrés en France métropolitaine (jusqu'à 5 jours en période exceptionnelle, comme les fêtes de fin d'année). Vous recevez votre numéro de suivi par email dès l'expédition.",
      },
      {
        q: "Puis-je retourner un parfum ?",
        a: "Pour un achat à distance, vous disposez d'un droit de rétractation de 14 jours à compter de la réception, dans les conditions prévues par la loi. Un produit ouvert ou utilisé peut toutefois être exclu du retour pour des raisons d'hygiène. Contactez-nous avant tout retour pour la marche à suivre.",
      },
      {
        q: "Le paiement est-il sécurisé ?",
        a: "Oui. Les paiements sont traités par Shopify via une connexion chiffrée, et nous n'avons jamais accès aux données de votre carte bancaire. Vous réglez avec les moyens de paiement proposés au moment du paiement.",
      },
    ],
  },
]

/** Toutes les Q/R à plat — source unique pour le schema FAQPage. */
export const FAQ_ITEMS: FaqItem[] = FAQ_SECTIONS.flatMap((s) => s.items)
