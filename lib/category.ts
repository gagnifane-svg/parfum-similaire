/**
 * Catégorie d'un parfum, dérivée du code présent dans son titre (H06, F21, M13).
 * H → homme · F → femme · M → mixte, sauf exception déclarée dans lib/identity.
 * Un titre sans code tombe dans "autre" : le produit reste visible sous « Tous ».
 *
 * Helper partagé client + serveur (aucune dépendance server-only).
 */
import { codeOf, genreOf } from "@/lib/identity"

export type Category = "homme" | "femme" | "mixte" | "autre"

export function getCategory(title: string): Category {
  const code = codeOf(title)
  return code ? genreOf(code) : "autre"
}
