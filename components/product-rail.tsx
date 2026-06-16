import Link from "next/link"
import { getAllProducts } from "@/lib/products"
import { getCode } from "@/lib/recommendations"
import { RailCard } from "@/components/rail-card"
import { RailScroller } from "@/components/rail-scroller"

/**
 * Rail « Nos best-sellers » de la page d'accueil (sous le hero).
 *
 * Composant SERVEUR : récupère les produits via la source existante (Shopify,
 * `getAllProducts` est `cache()` → dédoublonné avec le reste de la page, 0 fetch en plus).
 * Ne garde que les produits ayant un code interne valide ET achetables (exclut de fait
 * les fiches « option étiquette » sans code). Sélection 100 % déterministe → ISR/cache OK.
 */

// Codes best-sellers — même source de vérité que lib/recommendations.ts.
const BEST_SELLER_CODES = ["H14", "H11", "M03"]
const RAIL_SIZE = 12

export async function ProductRail() {
  const all = await getAllProducts()
  const withCode = all.filter((p) => getCode(p.title) && p.availableForSale)

  const seen = new Set<string>()
  const ordered: typeof withCode = []
  const push = (p?: (typeof withCode)[number]) => {
    if (!p || seen.has(p.handle)) return
    seen.add(p.handle)
    ordered.push(p)
  }
  // 1) best-sellers en tête, 2) on complète avec le reste du catalogue.
  for (const code of BEST_SELLER_CODES) push(withCode.find((p) => getCode(p.title) === code))
  for (const p of withCode) push(p)

  const rail = ordered.slice(0, RAIL_SIZE)
  if (rail.length === 0) return null

  return (
    <section aria-labelledby="rail-best-sellers-title">
      <div className="mb-6 flex items-end justify-between">
        <h2 id="rail-best-sellers-title" className="font-serif text-2xl font-medium text-[#3A2230]">
          Nos best-sellers
        </h2>
        <Link href="/produits" className="text-sm text-[#C76B86] hover:underline">
          Tout voir →
        </Link>
      </div>
      <RailScroller>
        {rail.map((product, i) => (
          <RailCard key={product.handle} product={product} priority={i < 2} />
        ))}
      </RailScroller>
    </section>
  )
}
