/**
 * Catégorie d'un parfum dérivée du code dans son titre Shopify.
 *
 * Format attendu : "Parfum - H06 | SIMILAIRE À ..."
 * La lettre juste après "Parfum - " donne la catégorie :
 *   H → homme · F → femme · M → mixte
 * Tout titre au format inattendu tombe dans "autre" : le produit reste
 * visible sous « Tous » et n'est JAMAIS masqué par accident.
 *
 * Helper partagé client + serveur (aucune dépendance server-only).
 */

export type Category = "homme" | "femme" | "mixte" | "autre"

const CODE_RE = /parfum\s*-\s*([hfm])\s*\d+/i

export function getCategory(title: string): Category {
  const match = CODE_RE.exec(title)
  const code = match?.[1]
  if (!code) return "autre"
  switch (code.toLowerCase()) {
    case "h":
      return "homme"
    case "f":
      return "femme"
    case "m":
      return "mixte"
    default:
      return "autre"
  }
}
