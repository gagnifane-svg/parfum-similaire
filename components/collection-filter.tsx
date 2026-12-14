"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import type { Product } from "@/lib/shopify"
import { getCategory, type Category } from "@/lib/category"
import { ProductGrid } from "@/components/product-grid"
import { codeOf } from "@/lib/identity"
import { searchCodes } from "@/app/actions/search"

type Filter = "all" | Category

// Boutons exposés. « autre » n'a pas de bouton dédié : ces produits restent
// visibles sous « Tous » (jamais masqués), mais on ne crée pas d'onglet pour eux.
const TABS: { value: Filter; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "homme", label: "Homme" },
  { value: "femme", label: "Femme" },
  { value: "mixte", label: "Mixte" },
]

// Nombre de fiches affichées d'emblée, puis par clic sur « Voir plus » :
// évite 146 cartes (36 écrans de défilement) sur mobile.
const PAGE_SIZE = 24

// Familles olfactives : mêmes entrées que sur la page d'accueil.
const FAMILIES: { value: string; label: string; title: string }[] = [
  { value: "floral", label: "Floral", title: "Parfums floraux" },
  { value: "gourmand", label: "Gourmand", title: "Parfums gourmands" },
  { value: "boise", label: "Boisé", title: "Parfums boisés" },
  { value: "ambre", label: "Ambré", title: "Parfums ambrés" },
  { value: "frais", label: "Frais", title: "Parfums frais" },
]

/** Minuscules sans accents, pour une recherche tolérante (« lempicka », « Rouge »…). */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function isFilter(value: string | null): value is Filter {
  return value === "all" || value === "homme" || value === "femme" || value === "mixte"
}

export function CollectionFilter({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")
  const [visible, setVisible] = useState(PAGE_SIZE)
  // Codes trouvés par la recherche côté serveur (le visiteur tape le nom du
  // parfum qu'il connaît ; le site ne lui renvoie que des codes).
  const [matched, setMatched] = useState<string[]>([])

  useEffect(() => {
    const q = query.trim()
    if (q.length < 3) {
      setMatched([])
      return
    }
    let cancelled = false
    const timer = setTimeout(() => {
      searchCodes(q)
        .then((codes) => {
          if (!cancelled) setMatched(codes)
        })
        .catch(() => {
          if (!cancelled) setMatched([])
        })
    }, 250)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query])

  // Les anciennes adresses (/collections/femme…) arrivent ici avec ?genre=femme,
  // et la recherche peut être pré-remplie avec ?q=…
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const genre = params.get("genre")
    if (isFilter(genre)) setFilter(genre)
    const q = params.get("famille") ?? params.get("q")
    if (q) setQuery(q)
  }, [])

  // Catégorie et texte de recherche calculés une seule fois (pas d'appel réseau).
  // Les produits épuisés passent en fin de liste : on ne montre pas une rupture en premier.
  const indexed = useMemo(
    () =>
      products
        .map((p) => ({ product: p, category: getCategory(p.title), text: normalize(p.title), code: codeOf(p.title) }))
        .sort((a, b) => Number(b.product.availableForSale) - Number(a.product.availableForSale)),
    [products]
  )

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return indexed
      // Une recherche porte sur toute la collection, quel que soit l'onglet actif :
      // « rouge » doit trouver un parfum homme même depuis l'onglet Femme.
      .filter((x) =>
        q ? x.text.includes(q) || (x.code !== null && matched.includes(x.code)) : filter === "all" || x.category === filter
      )
      .map((x) => x.product)
  }, [indexed, filter, query, matched])

  // Tout changement de filtre ou de recherche repart du début de la liste.
  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [filter, query])

  const count = filtered.length
  const shown = filtered.slice(0, visible)
  const remaining = count - shown.length

  const activeFamily = FAMILIES.find((f) => f.value === normalize(query.trim()))

  return (
    <div id="parfums" className="flex scroll-mt-28 flex-col gap-5">
      {activeFamily && (
        <h2 className="text-2xl font-extrabold text-[#3A2230] sm:text-3xl">
          {activeFamily.title} : {count} parfum{count > 1 ? "s" : ""}
        </h2>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-[#3A2230]">Famille :</span>
        {FAMILIES.map((f) => {
          const on = activeFamily?.value === f.value
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={on}
              onClick={() => setQuery(on ? "" : f.value)}
              className={[
                "rounded-lg border px-3.5 py-2 text-sm font-semibold transition",
                on
                  ? "border-[#B3204B] bg-[#B3204B] text-white"
                  : "border-[#3A2230]/25 bg-white/70 text-[#3A2230] hover:border-[#B3204B]",
              ].join(" ")}
            >
              {f.label}
            </button>
          )
        })}
      </div>
      <label className="glass flex items-center gap-3 rounded-full px-4 py-2.5">
        <Search className="h-4 w-4 shrink-0 text-[#3A2230]/50" aria-hidden="true" />
        <span className="sr-only">Rechercher un parfum</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Le parfum que vous aimez, une note ou un code (H14)"
          className="w-full bg-transparent text-[15px] text-[#3A2230] placeholder:text-[#3A2230]/45 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          enterKeyHint="search"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Effacer la recherche"
            className="rounded-full p-1 text-[#3A2230]/50 transition hover:text-[#3A2230]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Barre de filtres — verre, pills rosées, cohérente avec .fam-btn des maquettes.
            flex-wrap garantit la lisibilité dès 390px sans scroll horizontal. */}
        <div
          role="tablist"
          aria-label="Filtrer par catégorie"
          className="glass inline-flex max-w-full flex-wrap gap-1.5 self-start rounded-full p-1.5"
        >
          {TABS.map((tab) => {
            const active = !query.trim() && filter === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setQuery("")
                  setFilter(tab.value)
                }}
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

      {count === 0 ? (
        <p className="rounded-3xl border border-[#3A2230]/10 bg-white/50 px-5 py-8 text-center text-sm text-[#3A2230]/70">
          Aucun parfum ne correspond à cette recherche. Essayez un autre nom ou un code (H14, F05…).
        </p>
      ) : (
        <ProductGrid products={shown} />
      )}

      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setVisible((v) => v + PAGE_SIZE)}
          className="mx-auto rounded-full border border-[#3A2230]/20 bg-white/60 px-6 py-3 text-sm font-semibold text-[#3A2230] transition hover:bg-white"
        >
          Voir plus de parfums ({remaining} restant{remaining > 1 ? "s" : ""})
        </button>
      )}
    </div>
  )
}
