"use client"

import { useMemo, useState } from "react"
import type { Product } from "@/lib/shopify"
import { getCategory, type Category } from "@/lib/category"
import { ProductGrid } from "@/components/product-grid"

type Filter = "all" | Category

// Boutons exposés. « autre » n'a pas de bouton dédié : ces produits restent
// visibles sous « Tous » (jamais masqués), mais on ne crée pas d'onglet pour eux.
const TABS: { value: Filter; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "homme", label: "Homme" },
  { value: "femme", label: "Femme" },
  { value: "mixte", label: "Mixte" },
]

export function CollectionFilter({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("all")

  // Catégorie calculée une seule fois pour toute la liste (pas d'appel réseau).
  const withCategory = useMemo(
    () => products.map((p) => ({ product: p, category: getCategory(p.title) })),
    [products]
  )

  const filtered = useMemo(
    () =>
      filter === "all"
        ? withCategory.map((x) => x.product)
        : withCategory.filter((x) => x.category === filter).map((x) => x.product),
    [withCategory, filter]
  )

  const count = filtered.length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Barre de filtres — verre, pills rosées, cohérente avec .fam-btn des maquettes.
            flex-wrap garantit la lisibilité dès 390px sans scroll horizontal. */}
        <div
          role="tablist"
          aria-label="Filtrer par catégorie"
          className="glass inline-flex max-w-full flex-wrap gap-1.5 self-start rounded-full p-1.5"
        >
          {TABS.map((tab) => {
            const active = filter === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.value)}
                className={[
                  "rounded-full px-4 py-2 text-[13px] font-medium transition",
                  active
                    ? "border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] text-[#3A2230]"
                    : "border border-transparent text-[#3A2230]/60 hover:text-[#3A2230]",
                ].join(" ")}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <p className="text-sm text-[#3A2230]/70" aria-live="polite">
          {count} référence{count > 1 ? "s" : ""}
        </p>
      </div>

      <ProductGrid products={filtered} />
    </div>
  )
}
