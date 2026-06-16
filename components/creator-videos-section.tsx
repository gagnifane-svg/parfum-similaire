import Link from "next/link"
import { CreatorVideoCard } from "@/components/creator-video-card"
import type { CreatorVideo } from "@/lib/creator-videos"

type Props = {
  videos: CreatorVideo[]
  /** Titre de section (h2). */
  title?: string
  /** Sous-titre / intro courte sous le titre. */
  subtitle?: string
  /** Lien « tout voir » (page dédiée). */
  viewAllHref?: string
  viewAllLabel?: string
  /** Niveau de titre sémantique selon le contexte (PDP h2, sous un h1). */
  headingId?: string
}

// Bande « Elles en parlent » : défilement horizontal avec accroche (snap),
// 3-4 cartes max (la retenue fait le premium). Cartes en lazy-load + façade vidéo.
export function CreatorVideosSection({
  videos,
  title = "Elles en parlent",
  subtitle,
  viewAllHref,
  viewAllLabel = "Voir toutes les vidéos →",
  headingId = "creator-videos",
}: Props) {
  if (videos.length === 0) return null

  return (
    <section aria-labelledby={headingId}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2
            id={headingId}
            className="font-serif text-2xl font-medium text-[#3A2230] sm:text-3xl"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 max-w-xl text-sm text-[#3A2230]/70">{subtitle}</p>
          ) : null}
        </div>
        {viewAllHref ? (
          <Link
            href={viewAllHref}
            className="shrink-0 text-sm text-[#C76B86] hover:underline"
          >
            {viewAllLabel}
          </Link>
        ) : null}
      </div>

      {/* Défilement horizontal accroché — pas de mur d'embeds, cadrage homogène 9:16. */}
      <ul className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
        {videos.map((video) => (
          <li
            key={video.id}
            className="w-[68vw] max-w-[240px] shrink-0 snap-start sm:w-[220px]"
          >
            <CreatorVideoCard video={video} />
          </li>
        ))}
      </ul>
    </section>
  )
}
