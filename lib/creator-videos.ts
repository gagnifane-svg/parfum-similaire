// Données « Elles en parlent » — créatrices réelles rémunérées (collaboration).
//
// Règles verrouillées (cf. brief intégration) :
// - Présentation = COLLABORATION, jamais « avis client » / « achat vérifié ».
// - Option A : aucun nom de maison/parfum de luxe (src, poster, alt, caption, schema).
// - Vidéos en anglais → sous-titres FR (incrustés dans le MP4 ; .vtt facultatif via `subtitles`).
// - Fond IA = ambiance uniquement, aucune fausse coulisse de fabrication.

export const OLFACTORY_FAMILIES = [
  "Orientale",
  "Boisée",
  "Florale",
  "Fraîche",
  "Gourmande",
  "Hespéridée",
] as const

export type OlfactoryFamily = (typeof OLFACTORY_FAMILIES)[number]

export type CreatorVideo = {
  /** Identifiant stable (anchor, key, schema). */
  id: string
  /** Prénom de la créatrice — mention « En collaboration · [prénom] ». */
  creator: string
  /** URL CDN Shopify du MP4 (sous-titres FR incrustés). */
  src: string
  /**
   * Image POSTER affichée par la façade (préférer le CDN Shopify, déjà autorisé
   * dans next.config). Si absente, la carte affiche un repli dégradé sans réseau.
   * TODO: renseigner les posters dès export depuis le CDN (1 frame par vidéo, 9:16).
   */
  poster?: string
  /** Piste de sous-titres .vtt (facultatif — sinon incrustés dans le MP4). */
  subtitles?: string
  /** Famille olfactive associée (filtrage page dédiée + ciblage PDP). */
  family: OlfactoryFamily
  /** Légende courte FR — profil olfactif, zéro nom de luxe. */
  caption: string
  /** Texte alternatif du poster — descriptif, zéro nom de luxe. */
  alt: string
  /** Durée affichée à titre indicatif (mm:ss). */
  duration?: string
}

export const CREATOR_VIDEOS: CreatorVideo[] = [
  {
    id: "jeanne-boisee",
    creator: "Jeanne",
    src: "https://cdn.shopify.com/videos/c/o/v/d11be910f1554d8bb5eeff720688b3a5.mp4",
    family: "Boisée",
    caption: "Jeanne sur notre profil boisé — sec, élégant, tenue marquée.",
    alt: "Jeanne présente un flacon Parfum Similaire, ambiance boisée et douce.",
    duration: "0:26",
  },
  {
    id: "joe-orientale",
    creator: "Joe",
    src: "https://cdn.shopify.com/videos/c/o/v/3015b7d59a4c4b108ed92d55f3fc82b0.mp4",
    family: "Orientale",
    caption: "Joe porte notre profil oriental — ambré, chaud, longue tenue.",
    alt: "Joe présente un flacon Parfum Similaire, ambiance feutrée aux tons chauds.",
    duration: "0:28",
  },
  {
    id: "lina-florale",
    creator: "Lina",
    src: "https://cdn.shopify.com/videos/c/o/v/49ababeab03b4f6f952acc80d86ad82c.mp4",
    family: "Florale",
    caption: "Lina décrit un sillage floral lumineux, frais en ouverture.",
    alt: "Lina présente un flacon Parfum Similaire, ambiance claire et florale.",
    duration: "0:31",
  },
]
