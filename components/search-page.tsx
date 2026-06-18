"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { formatPriceClient } from "@/lib/format"
import { useProductSearch, resultLabel, TRENDING_TERMS } from "@/lib/use-product-search"
import type { SearchResult } from "@/lib/search"

/**
 * Page de recherche pleine page — Option A.
 *
 * Réutilise STRICTEMENT useProductSearch (→ /api/recherche EXISTANTE) : aucune
 * logique de matching ni d'alias ici, aucune marque livrée au client. Les
 * résultats n'exposent que code / prix / image et lient vers /produit/[handle].
 *
 * `initialQuery` provient de searchParams.q (Server Component) : il amorce le
 * champ pour les accès partagés/rechargés. Le composant resynchronise ensuite
 * l'URL (?q=) pour que l'état requêté reste cohérent — c'est aussi cette
 * présence de `q` qui déclenche le noindex côté serveur (cf. page.tsx).
 */
const URL_SYNC_DEBOUNCE_MS = 350

// Filtres genre (optionnels) — valeurs alignées sur le dataset (mixte couvre unisexe).
const GENDERS = [
  { value: "", label: "Tous" },
  { value: "homme", label: "Homme" },
  { value: "femme", label: "Femme" },
  { value: "mixte", label: "Mixte" },
] as const

export function SearchPage({ initialQuery }: { initialQuery: string }) {
  const router = useRouter()
  const [gender, setGender] = useState("")

  const handleSelect = useCallback(
    (result: SearchResult) => {
      router.push(`/produit/${result.handle}`)
    },
    [router]
  )

  const {
    query,
    setQuery,
    trimmed,
    showResults,
    results,
    loading,
    activeIndex,
    setActiveIndex,
    listboxId,
    onInputKeyDown,
  } = useProductSearch({
    initialQuery,
    extraQuery: gender ? `gender=${gender}` : "",
    onSelect: handleSelect,
  })

  // Synchronise l'URL avec la requête (debounce) : partage/reload cohérents et
  // noindex serveur appliqué à l'état requêté. `replace` → pas d'entrée d'historique.
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = trimmed ? `/recherche?q=${encodeURIComponent(trimmed)}` : "/recherche"
      router.replace(next, { scroll: false })
    }, URL_SYNC_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [trimmed, router])

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">Rechercher</h1>
        <p className="text-sm text-[#3A2230]/60">
          Trouvez une référence par code, famille ou senteur.
        </p>
      </header>

      {/* Grand champ central proéminent. */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="glass glass--refract flex items-center gap-3 rounded-full px-5 py-4 shadow-[0_16px_55px_rgba(150,80,110,.15)]"
      >
        <Search className="h-6 w-6 flex-none text-[#3A2230]/50" aria-hidden="true" />
        <input
          // autoFocus volontaire : la page n'existe que pour rechercher.
          autoFocus
          type="search"
          role="combobox"
          aria-label="Rechercher un parfum"
          aria-expanded={showResults && results.length > 0}
          aria-controls={listboxId}
          aria-activedescendant={activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKeyDown}
          placeholder="Rechercher par référence, famille ou senteur"
          className="w-full bg-transparent font-sans text-lg text-[#3A2230] placeholder:text-[#3A2230]/40 focus:outline-none"
        />
      </form>

      {/* Filtre genre optionnel (filtrage serveur). */}
      <div
        role="group"
        aria-label="Filtrer par genre"
        className="flex flex-wrap justify-center gap-2"
      >
        {GENDERS.map((g) => {
          const active = gender === g.value
          return (
            <button
              key={g.value || "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setGender(g.value)}
              className={[
                "rounded-full px-4 py-1.5 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86]",
                active
                  ? "border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] text-[#3A2230]"
                  : "border border-[#3A2230]/15 bg-white/40 text-[#3A2230]/70 hover:text-[#3A2230]",
              ].join(" ")}
            >
              {g.label}
            </button>
          )
        })}
      </div>

      {/* État initial : suggestions tendances (références internes, sans marque). */}
      {!showResults && (
        <section aria-label="Suggestions" className="flex flex-col items-center gap-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[#3A2230]/45">Tendances</p>
          <div className="flex flex-wrap justify-center gap-2">
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-[#3A2230]/15 bg-white/40 px-4 py-2 text-sm text-[#3A2230]/80 transition hover:border-[var(--accent)] hover:text-[#3A2230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86]"
              >
                {term}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Résultats live en grille. */}
      {showResults && (
        <section aria-live="polite">
          {loading && results.length === 0 && (
            <p className="py-12 text-center text-sm text-[#3A2230]/50">Recherche…</p>
          )}

          {!loading && results.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <p className="font-serif text-lg text-[#3A2230]">Aucun résultat</p>
              <p className="text-sm text-[#3A2230]/60">Essaie un autre mot-clé.</p>
            </div>
          )}

          {results.length > 0 && (
            <ul
              id={listboxId}
              role="listbox"
              aria-label="Résultats de recherche"
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            >
              {results.map((r, i) => {
                const label = resultLabel(r.code)
                return (
                  <li key={r.handle} role="presentation">
                    <Link
                      id={`${listboxId}-opt-${i}`}
                      role="option"
                      aria-selected={i === activeIndex}
                      href={`/produit/${r.handle}`}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={[
                        "glass glass--refract group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_55px_rgba(150,80,110,.20)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86]",
                        i === activeIndex ? "ring-2 ring-[var(--accent)]" : "",
                      ].join(" ")}
                    >
                      <div className="relative aspect-square bg-[#FDEFF4]">
                        {r.image ? (
                          <Image
                            src={r.image}
                            alt={label}
                            fill
                            className="object-contain p-6 transition duration-300 group-hover:scale-105"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          />
                        ) : (
                          <div className="grid h-full place-items-center text-[#3A2230]/30">
                            Sans visuel
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-1 p-5">
                        <h2 className="font-serif text-base font-medium leading-tight text-[#3A2230]">
                          {label}
                        </h2>
                        <p className="text-xs text-[#3A2230]/70">
                          Similaire à {r.inspiration.name}
                        </p>
                        {r.notes && (
                          <p className="line-clamp-2 text-xs text-[#3A2230]/45">{r.notes}</p>
                        )}
                        <p className="mt-auto flex items-baseline gap-1.5 pt-2 text-sm text-[#3A2230]/70">
                          <span className="font-semibold text-[#3A2230]">
                            {formatPriceClient(String(r.price), r.currencyCode)}
                          </span>
                          {r.priceRef && (
                            <span className="text-xs text-[#3A2230]/40 line-through">
                              {formatPriceClient(String(r.priceRef), r.currencyCode)}
                            </span>
                          )}
                        </p>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
