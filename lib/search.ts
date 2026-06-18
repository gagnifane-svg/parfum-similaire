/**
 * Type partagé du résultat de recherche.
 *
 * DÉCISION JURIDIQUE (validée) : l'inspiration est AFFICHÉE — « Similaire à <name> »
 * (NOM du parfum uniquement, sans la marque). Le matching reste server-only
 * (lib/search-index.ts) ; seul ce DTO déjà résolu sort vers le navigateur. La
 * marque n'est plus exposée au client. Aucun terme toxique (réplique/copie/dupe).
 */
export type SearchResult = {
  /** Slug de la fiche existante → /produit/[handle] (résolu par code interne). */
  handle: string
  /** Code interne, ex. « H14 ». */
  code: string
  /** Parfum d'inspiration affiché : « Similaire à {name} ». Marque non exposée. */
  inspiration: { name: string }
  /** Notes olfactives (dataset, nettoyées) ou `null` si vide/inexploitable. */
  notes: string | null
  /** Prix de vente (EUR). */
  price: number
  /** Prix de référence (barré), ou `null`. */
  priceRef: number | null
  currencyCode: string
  /** URL du visuel produit (CDN Shopify) ou `null`. */
  image: string | null
}

export type SearchResponse = { results: SearchResult[] }
