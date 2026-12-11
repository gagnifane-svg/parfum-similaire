import type { Metadata } from "next"
import Link from "next/link"
import { displayTitle, imageSrc, formatDate, getAllArticles, plainExcerpt } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Le journal",
  description:
    "Conseils, matières premières et savoir-faire : le journal de Parfum Similaire pour mieux choisir, porter et faire durer votre parfum.",
  alternates: { canonical: "/blog" },
}

export default async function BlogPage() {
  const articles = await getAllArticles()
  const [first, ...rest] = articles

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#C76B86]">Le journal</p>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">
          Mieux choisir, mieux porter son parfum
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">
          Familles olfactives, matières premières, tenue, idées de cadeaux : nos conseils pour trouver la
          signature qui vous ressemble.
        </p>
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
