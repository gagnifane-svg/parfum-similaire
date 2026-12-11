import { cache } from "react"
import { getArticles, type Article } from "@/lib/shopify"
import { ARTICLE_PATCHES, HIDDEN_ARTICLES } from "@/lib/blog-curation"

export type { Article }

/** Tous les articles, du plus récent au plus ancien (une seule lecture par rendu). */
export const getAllArticles = cache(async (): Promise<Article[]> => {
  const articles = await getArticles()
  return articles
    .filter((a) => !HIDDEN_ARTICLES.has(a.handle))
    .map((a) => {
      const patches = ARTICLE_PATCHES[a.handle]
      if (!patches) return a
      const apply = (text: string) => patches.reduce((out, [from, to]) => out.replace(from, to), text)
      return { ...a, contentHtml: apply(a.contentHtml), excerpt: a.excerpt ? apply(a.excerpt) : a.excerpt }
    })
})

export async function getArticle(handle: string): Promise<Article | null> {
  const all = await getAllArticles()
  return all.find((a) => a.handle === handle) ?? null
}

/** Les titres saisis tout en capitales sont affichés en casse de phrase. */
export function displayTitle(title: string): string {
  const letters = title.replace(/[^A-Za-zÀ-ÿ]/g, "")
  const isUpper = letters.length > 3 && letters === letters.toUpperCase()
  if (!isUpper) return title.trim()
  const lower = title.trim().toLowerCase()
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso))
}

export function plainExcerpt(article: Article, max = 150): string {
  const source = article.excerpt?.trim() || article.contentHtml
  const text = source
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&quot;/g, "\"")
    .replace(/\s+/g, " ")
    .trim()
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text
}

/**
 * Prépare le HTML d'un article pour le site : les liens internes de l'ancienne
 * boutique pointent vers les pages du site, les scripts sont retirés.
 */
export function prepareArticleHtml(html: string): string {
  const host = String.raw`https?:\/\/(?:www\.|boutique\.)?parfum-similaire\.com`
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(new RegExp(`href="(?:${host})?\\/blogs\\/[^\\/"]+\\/([^"#?]+)`, "gi"), 'href="/blog/$1')
    .replace(new RegExp(`href="(?:${host})?\\/(?:collections\\/[^\\/"]+\\/)?products\\/([^"#?]+)`, "gi"), 'href="/produit/$1')
    .replace(new RegExp(`href="(?:${host})?\\/collections\\/(?:all|frontpage)?"`, "gi"), 'href="/produits"')
    .replace(new RegExp(`href="${host}\\/?"`, "gi"), 'href="/"')
    .replace(new RegExp(`href="${host}(\\/[^"]*)"`, "gi"), 'href="$1"')
}
