// Données ÉDITEUR vérifiées — source : Brief juridique Parfum Similaire (back-office
// Shopify), 2026. Décision actée : l'éditeur publié est GBI (entité dédiée).
//
// ⚠️ PÉRIMÈTRE STRICT : ces données n'apparaissent QUE dans les mentions légales
// (obligation LCEN art. 6-III). JAMAIS ailleurs (marketing, fiches produit, FAQ,
// schema, SEO) → on s'en tient à « fabriqué en France » sans nommer le fabricant.
//
// Les valeurs entre crochets restent des PLACEHOLDERS à confirmer/fournir : ne rien
// inventer. Aucun texte légal ici — uniquement des données factuelles vérifiées.

// Source : Annuaire des Entreprises de l'État + BODACC (valeurs ACTIVES 2026).
// ⚠️ L'ancienne entité (SIREN 882 818 453 / TVA FR60882818453) est PÉRIMÉE :
// ne jamais la réutiliser.
export const LEGAL_ENTITY = {
  name: "Global Beauty Industrie",
  acronym: "G.B.I.",
  legalForm: "SAS",
  siren: "984 838 193",
  rcs: "984 838 193 R.C.S. Bobigny",
  // Clé TVA recalculée depuis le SIREN (algorithme officiel FR) — à confirmer.
  vat: "FR30984838193",
  capital: "50 000 €",
  address: "9 Rue Joseph et Étienne de Montgolfier, 93110 Rosny-sous-Bois, France",
  phone: "06 01 29 44 25", // D6 : à confirmer si une ligne pro existe.
  site: "https://parfum-similaire.com",
  publicationDirector: "Gagni Fane",
  email: "info@parfum-similaire.com", // Email officiel (C1 confirmé 2026-06-15).
} as const

export const LEGAL_HOST = {
  // Entité UE de Shopify (pertinente pour un site FR/UE), pas l'entité canadienne.
  name: "Shopify International Limited",
  // Adresse publique de l'entité UE — à confirmer par le juriste.
  details: "Victoria Buildings, 2ᵉ étage, 1-2 Haddington Road, Dublin 4, D04 XN32, Irlande",
} as const

// Faits opérationnels vérifiés (section 1 du brief), fournis comme NOTES DE
// PRÉPARATION au juriste — pas comme texte de politique publié.
export const LEGAL_FACTS = {
  carrier: "Colissimo (La Poste)",
  deliveryDelay: "1 à 3 jours ouvrés (jusqu'à 5 en période exceptionnelle)",
  withdrawalDays: "14 jours",
  currency: "EUR",
} as const
