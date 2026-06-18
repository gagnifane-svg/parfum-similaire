"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { formatPriceClient } from "@/lib/format"
import { useProductSearch, resultLabel, TRENDING_TERMS } from "@/lib/use-product-search"
import type { SearchResult } from "@/lib/search"

/**
 * Barre de recherche de la nav — Option A.
 *
 * Présentation : champ TOUJOURS VISIBLE, grand et pleine largeur, dont les
 * résultats s'affichent dans un dropdown au focus / à la saisie. La logique
 * (useProductSearch → /api/recherche, debounce, AbortController, clavier) est
 * inchangée : aucun index ni aucune marque livré au client, chaque résultat
 * pointe vers la fiche existante /produit/[handle].
 */
export function SearchBox() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSelect = useCallback(
    (result: SearchResult) => {
      setOpen(false)
      inputRef.current?.blur()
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
    reset,
    onInputKeyDown,
  } = useProductSearch({
    onSelect: handleSelect,
    onEscape: () => {
      setOpen(false)
      inputRef.current?.blur()
    },
  })

  // Ferme le dropdown au clic hors de la barre (le champ, lui, reste visible).
  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  return (
    <div ref={rootRef} className="relative w-full">
      {/* Champ proéminent, pleine largeur, toujours visible. */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex w-full items-center gap-3 rounded-full border border-[#3A2230]/10 bg-white/60 px-5 py-3 transition focus-within:border-[var(--accent)] focus-within:bg-white/80"
      >
        <Search className="h-5 w-5 flex-none text-[#3A2230]/50" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open && (results.length > 0 || !showResults)}
          aria-controls={listboxId}
          aria-activedescendant={activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={onInputKeyDown}
          placeholder="Trouve ton parfum similaire"
          className="w-full bg-transparent font-sans text-base text-[#3A2230] placeholder:text-[#3A2230]/45 focus:outline-none sm:text-lg"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              reset()
              inputRef.current?.focus()
            }}
            aria-label="Effacer la recherche"
            className="grid h-7 w-7 flex-none place-items-center rounded-full text-[#3A2230]/60 transition hover:bg-white/70 hover:text-[#3A2230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </form>

      {/* Dropdown de résultats / suggestions — pas d'animation forcée (reduced-motion). */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2">
          <div className="glass flex flex-col gap-3 rounded-3xl p-4 shadow-[0_16px_55px_rgba(150,80,110,.20)]">
            {/* Suggestions tendances (références internes) quand le champ est vide. */}
            {!showResults && (
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium uppercase tracking-wide text-[#3A2230]/45">
                  Tendances
                </p>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(term)
                        inputRef.current?.focus()
                      }}
                      className="rounded-full border border-[#3A2230]/15 bg-white/40 px-3 py-1.5 text-sm text-[#3A2230]/80 transition hover:border-[var(--accent)] hover:text-[#3A2230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Résultats live. */}
            {showResults && (
              <div
                id={listboxId}
                role="listbox"
                aria-label="Résultats de recherche"
                className="flex max-h-[60vh] flex-col gap-1 overflow-y-auto"
              >
                {loading && results.length === 0 && (
                  <p className="px-2 py-6 text-center text-sm text-[#3A2230]/50">Recherche…</p>
                )}
                {!loading && results.length === 0 && (
                  <p className="px-2 py-6 text-center text-sm text-[#3A2230]/50">
                    Aucun résultat pour « {trimmed} ».
                  </p>
                )}
                {results.map((r, i) => {
                  const label = resultLabel(r.code)
                  return (
                    <Link
                      key={r.handle}
                      id={`${listboxId}-opt-${i}`}
                      role="option"
                      aria-selected={i === activeIndex}
                      href={`/produit/${r.handle}`}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={[
                        "flex items-center gap-3 rounded-2xl p-2 transition",
                        i === activeIndex ? "bg-white/70" : "hover:bg-white/50",
                      ].join(" ")}
                    >
                      <span className="relative grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-xl bg-[#FDEFF4]">
                        {r.image ? (
                          <Image
                            src={r.image}
                            alt={label}
                            width={48}
                            height={48}
                            className="h-full w-full object-contain p-1.5"
                          />
                        ) : (
                          <span className="text-[10px] text-[#3A2230]/30">—</span>
                        )}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-serif text-sm font-medium text-[#3A2230]">
                          {label}
                        </span>
                        <span className="truncate text-xs text-[#3A2230]/70">
                          Similaire à {r.inspiration.name}
                        </span>
                        {r.notes && (
                          <span className="truncate text-xs text-[#3A2230]/45">{r.notes}</span>
                        )}
                        <span className="text-sm text-[#3A2230]/70">
                          <span className="font-semibold text-[#3A2230]">
                            {formatPriceClient(String(r.price), r.currencyCode)}
                          </span>
                          {r.priceRef && (
                            <span className="ml-1.5 text-xs text-[#3A2230]/40 line-through">
                              {formatPriceClient(String(r.priceRef), r.currencyCode)}
                            </span>
                          )}
                        </span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
