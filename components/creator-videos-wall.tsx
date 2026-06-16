"use client"

import { useMemo, useState } from "react"
import { CreatorVideoCard } from "@/components/creator-video-card"
import {
  CREATOR_VIDEOS,
  OLFACTORY_FAMILIES,
  type OlfactoryFamily,
} from "@/lib/creator-videos"

type Filter = "all" | OlfactoryFamily

// Mur « Elles en parlent » filtrable par famille olfactive (page dédiée).
// Filtrage 100 % client (pas d'appel réseau) — chaque carte garde la façade vidéo.
export function CreatorVideosWall() {
  const [filter, setFilter] = useState<Filter>("all")

  // N'affiche que les onglets de familles réellement présentes.
  const availableFamilies = useMemo(
    () => OLFACTORY_FAMILIES.filter((f) => CREATOR_VIDEOS.some((v) => v.family === f)),
    [],
  )

  const filtered = useMemo(
    () => (filter === "all" ? CREATOR_VIDEOS : CREATOR_VIDEOS.filter((v) => v.family === filter)),
    [filter],
  )

  const tabs: Filter[] = ["all", ...availableFamilies]

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filtrer par famille olfactive"
        className="mb-7 flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const active = filter === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={
                active
                  ? "rounded-full bg-[#C76B86] px-4 py-1.5 text-sm font-medium text-white transition"
                  : "rounded-full border border-[#C76B86]/30 bg-white/60 px-4 py-1.5 text-sm font-medium text-[#3A2230] transition hover:bg-white"
              }
            >
              {tab === "all" ? "Toutes" : tab}
            </button>
          )
        })}
      </div>

      <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((video) => (
          <li key={video.id}>
            <CreatorVideoCard video={video} />
          </li>
        ))}
      </ul>
    </div>
  )
}
