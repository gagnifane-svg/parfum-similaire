import type { Metadata } from "next"
import Link from "next/link"
import { displayTitle, imageSrc, formatDate, getAllArticles, plainExcerpt } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Le journal : dupes de parfum, idées cadeaux et conseils",
  description:
    "Dupe parfum, parfum équivalent, idées cadeaux, tenue : le journal de Parfum Similaire pour trouver le dupe de votre parfum préféré et bien le choisir.",
  alternates: { canonical: "/blog" },
}

const FEATURED_HANDLE = "idee-cadeau-parfum-noel"
// Guides mis en tête de liste, juste après l'article à la une.
const GUIDE_HANDLES = ["quel-parfum-offrir", "dupe-parfum"]

export default async function BlogPage() {
  const articles = await getAllArticles()
  // À la une : l'article de Noël tant que la saison dure, sinon le plus récent.
  const pinned = articles.find((a) => a.handle === FEATURED_HANDLE) ?? articles[0]
  const first = pinned
  const guides = GUIDE_HANDLES.map((h) => articles.find((a) => a.handle === h)).filter((a) => a !== undefined)
  const rest = [...guides, ...articles.filter((a) => a !== pinned && !guides.includes(a))].filter((a) => a !== pinned)

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#C76B86]">Le journal</p>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">
          Mieux choisir, mieux porter son parfum
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">
          Dupes de parfum, parfums équivalents, familles olfactives, tenue, idées de cadeaux : nos conseils pour
          trouver la signature qui vous ressemble, à petit prix.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/produits" className="rounded-full bg-[#3A2230] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3A2230]/90">
            Voir la collection
          </Link>
          <Link href="/quiz" className="rounded-full border border-[#3A2230] px-5 py-2.5 text-sm font-semibold text-[#3A2230] transition hover:bg-white/60">
            Trouver mon parfum
          </Link>
        </div>
      </header>

      {first ? (
        <Link
          href={`/blog/${first.handle}`}
          className="group grid overflow-hidden rounded-3xl border border-[#3A2230]/10 bg-white/70 transition hover:shadow-lg sm:grid-cols-2"
        >
          {first.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc(first.image.url, 900)}
              alt={first.image.altText ?? ""}
              className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          ) : null}
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#C76B86]">À la une · {formatDate(first.publishedAt)}</p>
            <h2 className="font-serif text-2xl font-medium text-[#3A2230] sm:text-3xl">{displayTitle(first.title)}</h2>
            <p className="text-sm leading-relaxed text-[#3A2230]/75">{plainExcerpt(first, 220)}</p>
            <span className="mt-2 text-sm font-semibold text-[#C76B86]">Lire l&apos;article</span>
          </div>
        </Link>
      ) : null}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((article) => (
          <li key={article.handle}>
            <Link
              href={`/blog/${article.handle}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#3A2230]/10 bg-white/70 transition hover:shadow-lg"
            >
              {article.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageSrc(article.image.url, 600)}
                  alt={article.image.altText ?? ""}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              ) : null}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#3A2230]/50">{formatDate(article.publishedAt)}</p>
                <h2 className="font-serif text-lg font-medium leading-snug text-[#3A2230]">{displayTitle(article.title)}</h2>
                <p className="text-sm leading-relaxed text-[#3A2230]/70">{plainExcerpt(article, 120)}</p>
                <span className="mt-auto pt-2 text-sm font-semibold text-[#C76B86]">Lire l&apos;article</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
