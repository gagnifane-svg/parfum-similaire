import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { SITE_URL } from "@/lib/site"
import { displayTitle, imageSrc, formatDate, getAllArticles, getArticle, plainExcerpt, prepareArticleHtml } from "@/lib/blog"

type Props = { params: Promise<{ handle: string }> }

export async function generateStaticParams() {
  const articles = await getAllArticles()
  return articles.map((a) => ({ handle: a.handle }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const article = await getArticle(handle)
  if (!article) return {}
  const title = displayTitle(article.title)
  const description = plainExcerpt(article, 155)
  return {
    title,
    description,
    alternates: { canonical: `/blog/${article.handle}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: article.publishedAt,
      images: article.image ? [{ url: article.image.url }] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { handle } = await params
  const article = await getArticle(handle)
  if (!article) redirect("/blog")

  const all = await getAllArticles()
  const others = all.filter((a) => a.handle !== article.handle).slice(0, 3)
  const title = displayTitle(article.title)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    datePublished: article.publishedAt,
    image: article.image ? [article.image.url] : undefined,
    mainEntityOfPage: `${SITE_URL}/blog/${article.handle}`,
    publisher: { "@type": "Organization", name: "Parfum Similaire" },
  }

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="flex flex-col gap-4">
        <Link href="/blog" className="text-xs uppercase tracking-[0.3em] text-[#C76B86] hover:underline">
          Le journal
        </Link>
        <h1 className="font-serif text-3xl font-medium leading-tight text-[#3A2230] sm:text-4xl">{title}</h1>
        <p className="text-xs uppercase tracking-[0.2em] text-[#3A2230]/50">{formatDate(article.publishedAt)}</p>
      </header>

      {article.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc(article.image.url, 1200)}
          alt={article.image.altText ?? ""}
          className="aspect-[16/9] w-full rounded-3xl object-cover"
        />
      ) : null}

      <div className="article-body" dangerouslySetInnerHTML={{ __html: prepareArticleHtml(article.contentHtml) }} />

      <aside className="glass flex flex-col items-center gap-4 rounded-3xl px-6 py-8 text-center">
        <p className="font-serif text-2xl font-medium text-[#3A2230]">Trouvez votre signature</p>
        <p className="max-w-md text-sm leading-relaxed text-[#3A2230]/75">
          Trois questions suffisent pour découvrir le parfum qui vous ressemble, parmi nos créations fabriquées en France.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/quiz" className="rounded-full bg-[#3A2230] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A2230]/90">
            Trouver mon parfum
          </Link>
          <Link href="/produits" className="rounded-full border border-[#3A2230] px-6 py-3 text-sm font-semibold text-[#3A2230] transition hover:bg-white/60">
            Découvrir la collection
          </Link>
        </div>
      </aside>

      {others.length > 0 ? (
        <section aria-labelledby="a-lire" className="flex flex-col gap-4">
          <h2 id="a-lire" className="font-serif text-xl font-medium text-[#3A2230]">À lire aussi</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {others.map((a) => (
              <li key={a.handle}>
                <Link href={`/blog/${a.handle}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#3A2230]/10 bg-white/70 transition hover:shadow-md">
                  {a.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageSrc(a.image.url, 400)} alt={a.image.altText ?? ""} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  ) : null}
                  <span className="p-4 font-serif text-base leading-snug text-[#3A2230]">{displayTitle(a.title)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
