"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import type { SearchResult, SearchResponse } from "@/lib/search"

/**
 * Hook partagé de recherche produit — Option A.
 *
 * Factorise la mécanique commune à la recherche de nav (components/search-box.tsx)
 * et à la page pleine page (components/search-page.tsx) : debounce, une seule
 * requête en vol (AbortController), navigation clavier ↑↓/Entrée/Échap.
 *
 * Aucune logique de matching ici : la requête part vers /api/recherche, qui
 * renvoie des résultats DÉJÀ résolus (code, prix, image). Le titre Shopify (qui
 * contient la marque) ne transite jamais jusqu'au client.
 */

export const DEBOUNCE_MS = 250
export const MIN_QUERY_LENGTH = 2

// Amorces « tendances » = familles olfactives (matchent les search_keywords du
// dataset). Sûres : jamais une marque. On évite les codes car l'algorithme porté
// ne score pas le champ `code` → une amorce code ne renverrait rien.
export const TRENDING_TERMS = ["Boisé", "Floral", "Oriental", "Gourmand", "Frais"] as const

export function resultLabel(code: string | null): string {
  return code ? `Parfum ${code}` : "Parfum"
}

type UseProductSearchOptions = {
  initialQuery?: string
  /** Paramètres de requête additionnels (ex. "gender=homme") ajoutés à l'URL serveur. */
  extraQuery?: string
  onSelect: (result: SearchResult) => void
  onEscape?: () => void
}

export function useProductSearch({
  initialQuery = "",
  extraQuery = "",
  onSelect,
  onEscape,
}: UseProductSearchOptions) {
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const abortRef = useRef<AbortController | null>(null)
  const listboxId = useId()

  const trimmed = query.trim()
  const showResults = trimmed.length >= MIN_QUERY_LENGTH

  const reset = useCallback(() => {
    setQuery("")
    setResults([])
    setActiveIndex(-1)
    abortRef.current?.abort()
  }, [])

  // Recherche debouncée côté serveur. Une seule requête en vol (AbortController).
  useEffect(() => {
    if (!showResults) {
      setResults([])
      setLoading(false)
      setActiveIndex(-1)
      return
    }
    setLoading(true)
    const timer = setTimeout(async () => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      try {
        const suffix = extraQuery ? `&${extraQuery}` : ""
        const res = await fetch(`/api/recherche?q=${encodeURIComponent(trimmed)}${suffix}`, {
          signal: controller.signal,
        })
        const data: SearchResponse = await res.json()
        setResults(data.results)
        setActiveIndex(-1)
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setResults([])
        }
      } finally {
        setLoading(false)
      }
    }, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [trimmed, showResults, extraQuery])

  const onInputKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onEscape?.()
        return
      }
      if (!results.length) return
      if (event.key === "ArrowDown") {
        event.preventDefault()
        setActiveIndex((i) => (i + 1) % results.length)
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1))
      } else if (event.key === "Enter") {
        const target = activeIndex >= 0 ? results[activeIndex] : results[0]
        if (target) {
          event.preventDefault()
          onSelect(target)
        }
      }
    },
    [results, activeIndex, onSelect, onEscape]
  )

  return {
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
  }
}
