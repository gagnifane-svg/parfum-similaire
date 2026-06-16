import type { Metadata } from "next"
import { CreatorVideosWall } from "@/components/creator-videos-wall"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"

export const metadata: Metadata = {
  title: "Elles en parlent — créatrices & profils olfactifs",
  description:
    "Des créatrices partagent leur expérience de nos parfums d'inspiration, par famille olfactive. Fragrances composées et fabriquées en France, à concentration élevée.",
  alternates: { canonical: "/elles-en-parlent" },
  openGraph: {
    title: "Elles en parlent · Parfum Similaire",
    description:
      "Des créatrices partagent leur expérience de nos parfums d'inspiration, par famille olfactive. Fabriqué en France.",
  },
}

// Schema VideoObject — actif owned + SEO. Option A : aucun nom de luxe.
// uploadDate : date littérale stable (collaboration publiée), pas de date dynamique.
const VIDEO_JSONLD = {
  "@context": "https://schema.org",
  "@graph": CREATOR_VIDEOS.map((v) => ({
    "@type": "VideoObject",
    name: `En collaboration avec ${v.creator} — profil ${v.family.toLowerCase()}`,
    description: v.caption,
    contentUrl: v.src,
    ...(v.poster ? { thumbnailUrl: v.poster } : {}),
    uploadDate: "2026-01-15",
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "Parfum Similaire",
    },
  })),
}

export default function EllesEnParlentPage() {
  return (
    <div className="flex flex-col gap-12">
      <script
        type="application/ld+json"
        // JSON-LD maîtrisé (données internes), aucune entrée utilisateur.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(VIDEO_JSONLD) }}
      />

      {/* Intro rédigée (≈ 170 mots) — profil de marque, made in France, zéro nom de luxe :
          donne à la page de quoi ranker (actif owned + SEO). */}
      <header className="max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#C76B86]">
          Elles en parlent
        </p>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">
          Nos parfums, racontés par des créatrices
        </h1>
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">
          <p>
            Parfum Similaire compose des fragrances d&apos;inspiration, fidèles aux grandes
            familles olfactives — orientale, boisée, florale, fraîche, gourmande ou hespéridée.
            Chaque jus est élaboré et <strong>fabriqué en France</strong>, à concentration
            élevée, pour une tenue et un sillage qui durent. Ce que vous ne payez pas, c&apos;est
            la marque, le flacon de luxe et la publicité&nbsp;: le prix va au parfum.
          </p>
          <p>
            Sur cette page, des créatrices avec qui nous collaborons partagent leur expérience,
            famille par famille. Ce sont des collaborations rémunérées, présentées comme telles —
            pas des témoignages spontanés. Les vidéos sont tournées en anglais et sous-titrées en
            français&nbsp;; le son reste coupé tant que vous ne l&apos;activez pas. Filtrez par
            famille olfactive pour retrouver le profil qui vous ressemble, puis explorez la
            collection correspondante.
          </p>
        </div>
      </header>

      <CreatorVideosWall />

      <p className="max-w-2xl text-xs leading-relaxed text-[#3A2230]/50">
        Vidéos réalisées en collaboration avec des créatrices rémunérées. Décors d&apos;arrière-plan
        composés avec des outils de génération d&apos;image, à titre d&apos;ambiance uniquement.
      </p>
    </div>
  )
}
