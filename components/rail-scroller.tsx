"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/**
 * Conteneur scroll-snap horizontal du rail produits.
 *
 * - Swipe natif au doigt (overflow-x-auto + snap), scrollbar masquée.
 * - Flèches précédent/suivant (scrollBy) UNIQUEMENT desktop (cachées < sm).
 * - prefers-reduced-motion : pas de défilement « smooth » si l'utilisateur le réduit.
 * - Les cartes (children) sont rendues côté serveur et injectées ici : aucun mapping
 *   marque→référence n'est exposé au client.
 */
export function RailScroller({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({ left: Math.round(el.clientWidth * 0.8) * dir, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-label="Sélection de parfums"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 motion-reduce:scroll-auto"
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scrollByPage(-1)}
        aria-label="Parfums précédents"
        className="absolute left-1 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/80 text-[#3A2230] shadow-md backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86] sm:grid"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => scrollByPage(1)}
        aria-label="Parfums suivants"
        className="absolute right-1 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/80 text-[#3A2230] shadow-md backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86] sm:grid"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  )
}
