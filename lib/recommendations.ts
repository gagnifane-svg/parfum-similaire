import type { Product } from "@/lib/shopify"
import { getCategory } from "@/lib/category"

/**
 * Recommandations cross-sell — pertinentes, jamais aléatoires.
 *
 * Données olfactives par produit ABSENTES (en attente GBI) → on utilise la
 * catégorie (homme/femme/mixte, dérivée du code titre) comme meilleur proxy de
 * « même famille / usage ». Quand ce n'est pas suffisant, on retombe sur les
 * best-sellers (H14, H11, M03) qui convertissent déjà : ils tirent le cross-sell.
 *
 * Sélection 100 % déterministe (ordre catalogue) → compatible SSG/cache, pas de
 * Math.random qui casserait le rendu statique.
 */

// Codes des 3 meilleures ventes (fallback). À ajuster si le top évolue.
const BEST_SELLER_CODES = ["H14", "H11", "M03"]

const CODE_RE = /parfum\s*-\s*([hfm]\s*\d+)/i

/** Extrait le code interne du produit ("H14", "M03"…) depuis son titre Shopify. */
export function getCode(title: string): string | null {
  const m = CODE_RE.exec(title)
  return m?.[1] ? m[1].replace(/\s+/g, "").toUpperCase() : null
}

export function getRecommendations(current: Product, all: Product[], limit = 3): Product[] {
  // On ne recommande que des produits achetables et différents du produit courant.
  const pool = all.filter((p) => p.handle !== current.handle && p.availableForSale)
  const currentCat = getCategory(current.title)

  const seen = new Set<string>()
  const result: Product[] = []
  const push = (p: Product) => {
    if (result.length >= limit || seen.has(p.handle)) return
    seen.add(p.handle)
    result.push(p)
  }

  // 1) Priorité : même catégorie (proxy famille olfactive).
  if (currentCat !== "autre") {
    for (const p of pool) {
      if (getCategory(p.title) === currentCat) push(p)
    }
  }

  // 2) Fallback : best-sellers (convertissent déjà).
  for (const code of BEST_SELLER_CODES) {
    const bs = pool.find((p) => getCode(p.title) === code)
    if (bs) push(bs)
  }

  // 3) Filet de sécurité : compléter avec le reste du catalogue si besoin.
  for (const p of pool) push(p)

  return result.slice(0, limit)
}
