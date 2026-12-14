import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { SITE_URL } from "@/lib/site"
import { getAllProducts } from "@/lib/products"
import { codeOf } from "@/lib/identity"
import { SEARCH_ALIASES } from "@/lib/legacy"
import { displayTitle, imageSrc, formatDate, getAllArticles, getArticle, plainExcerpt, prepareArticleHtml } from "@/lib/blog"

const HOUSE_NAMES = /\b(dior|chanel|guerlain|herm[eè]s|ysl|saint laurent|lanc[oô]me|givenchy|armani|creed|tom ford|lattafa|mfk|kurkdjian|versace|prada|gucci|boss|paco rabanne|rabanne|cavalli|mugler|kenzo|azzaro|cartier|bulgari|bvlgari|burberry|valentino|diesel|narciso|lempicka|rochas|issey)\b/i

// Références dont le nom d'origine a fait l'objet d'une plainte de marque (Shopify, 2025).
const NOTICED = new Set(["F01", "F03", "F04", "F16", "F17", "F21", "F29", "F36", "F37", "F38", "H02", "H03", "H07", "H21", "H22", "H41", "H42", "M14"])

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

  // Guide des dupes : la liste est tirée du catalogue, donc toujours à jour.
  // Les parfums dont le nom d'usage contient une maison n'y figurent pas.
  const dupeGroups =
    article.handle === "dupe-parfum"
      ? (() => {
          const items = [] as { handle: string; code: string; name: string }[]
          return getAllProducts().then((products) => {
            for (const p of products) {
              const code = codeOf(p.title)
              // Le journal est le seul endroit du site où le nom du parfum d'origine
              // apparaît (décision du 14/12/2026). Jamais de nom de maison, et aucun des
              // parfums ayant fait l'objet d'une plainte de marque auprès de Shopify.
              const alias = code ? SEARCH_ALIASES[code] : undefined
              if (code && alias && p.availableForSale && !HOUSE_NAMES.test(alias) && !NOTICED.has(code)) {
                items.push({ handle: p.handle, code, name: alias })
              }
            }
            items.sort((a, b) => a.code.localeCompare(b.code, "fr", { numeric: true }))
            return [
              { label: "Dupes de parfum pour femme", genre: "femme", items: items.filter((i) => i.code.startsWith("F")) },
              { label: "Dupes de parfum pour homme", genre: "homme", items: items.filter((i) => i.code.startsWith("H")) },
              { label: "Dupes de parfum mixtes et de niche", genre: "mixte", items: items.filter((i) => i.code.startsWith("M")) },
            ]
          })
        })()
      : null
  const groups = dupeGroups ? await dupeGroups : []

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

      {groups.map((group) => (
        <section key={group.genre} className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl font-medium text-[#3A2230]">{group.label}</h2>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.handle}>
                <Link href={`/produit/${item.handle}`} className="text-[#3A2230]/80 underline-offset-2 hover:text-[#C76B86] hover:underline">
                  Dupe de {item.name} <span className="text-[#3A2230]/50">· réf. {item.code}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/produits?genre=${group.genre}`} className="self-start text-sm font-semibold text-[#C76B86] hover:underline">
            Voir tous les parfums {group.genre === "mixte" ? "mixtes" : `pour ${group.genre}`} →
          </Link>
        </section>
      ))}

      <aside className="glass flex flex-col items-center gap-4 rounded-3xl px-6 py-8 text-center">
        <p className="font-serif text-2xl font-medium text-[#3A2230]">Trouvez le dupe de votre parfum préféré</p>
        <p className="max-w-md text-sm leading-relaxed text-[#3A2230]/75">
          Plus de 140 dupes de parfum fabriqués en France, en eau de parfum, à partir de 11&nbsp;€. Livraison offerte dès 39&nbsp;€
          et −10&nbsp;% sur votre première commande en vous inscrivant à nos e-mails.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/produits" className="rounded-full bg-[#3A2230] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A2230]/90">
            Voir la collection
          </Link>
          <Link href="/quiz" className="rounded-full border border-[#3A2230] px-6 py-3 text-sm font-semibold text-[#3A2230] transition hover:bg-white/60">
            Trouver mon parfum en 3 questions
          </Link>
        </div>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#3A2230]/70">
          <Link href="/produits?genre=femme" className="underline-offset-2 hover:underline">Dupes parfum femme</Link>
          <Link href="/produits?genre=homme" className="underline-offset-2 hover:underline">Dupes parfum homme</Link>
          <Link href="/produits?genre=mixte" className="underline-offset-2 hover:underline">Dupes parfum mixtes</Link>
          {article.handle !== "dupe-parfum" ? (
            <Link href="/blog/dupe-parfum" className="underline-offset-2 hover:underline">Le guide des dupes</Link>
          ) : null}
        </p>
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
