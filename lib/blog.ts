import { LEGACY_HANDLES } from "@/lib/legacy"
import { publicSlug } from "@/lib/identity"
import { cache } from "react"
import { getArticles, type Article } from "@/lib/shopify"
import { ARTICLE_PATCHES, HIDDEN_ARTICLES } from "@/lib/blog-curation"
import { COVER_OVERRIDES, LOCAL_ARTICLES, TITLE_OVERRIDES } from "@/lib/blog-local"

export type { Article }

/** Tous les articles, du plus récent au plus ancien (une seule lecture par rendu). */
export const getAllArticles = cache(async (): Promise<Article[]> => {
  const fromShopify = await getArticles()
  const local = new Map(LOCAL_ARTICLES.map((a) => [a.handle, a]))
  const cover = (url: string, alt: string) => ({ url, width: 1200, height: 800, altText: alt })

  const merged: Article[] = fromShopify
    .filter((a) => !HIDDEN_ARTICLES.has(a.handle))
    .map((a) => {
      // Article réécrit pour le site : même adresse, même date, nouveau contenu.
      const rewritten = local.get(a.handle)
      if (rewritten) {
        local.delete(a.handle)
        return {
          handle: a.handle,
          title: rewritten.title,
          publishedAt: a.publishedAt,
          excerpt: rewritten.excerpt,
          image: cover(rewritten.cover, rewritten.title),
          contentHtml: rewritten.html,
        }
      }
      const patches = ARTICLE_PATCHES[a.handle] ?? []
      const apply = (text: string) => patches.reduce((out, [from, to]) => out.replace(from, to), text)
      const title = TITLE_OVERRIDES[a.handle] ?? a.title
      const newCover = COVER_OVERRIDES[a.handle]
      return {
        ...a,
        title,
        contentHtml: apply(a.contentHtml),
        excerpt: a.excerpt ? apply(a.excerpt) : a.excerpt,
        image: newCover ? cover(newCover, title) : a.image,
      }
    })

  // Nouveaux articles, absents de Shopify.
  for (const article of local.values()) {
    merged.push({
      handle: article.handle,
      title: article.title,
      publishedAt: article.publishedAt ?? "2026-12-11T09:00:00Z",
      excerpt: article.excerpt,
      image: cover(article.cover, article.title),
      contentHtml: article.html,
    })
  }
  return merged.sort((x, y) => y.publishedAt.localeCompare(x.publishedAt))
})

/** Adresse d'image : les photos Shopify acceptent une largeur, les visuels du site non. */
export function imageSrc(url: string, width: number): string {
  return url.startsWith("/") ? url : `${url}${url.includes("?") ? "&" : "?"}width=${width}`
}

export async function getArticle(handle: string): Promise<Article | null> {
  const all = await getAllArticles()
  return all.find((a) => a.handle === handle) ?? null
}

/** Les titres tout en capitales ou « À La Façon Anglaise » sont affichés en casse de phrase. */
export function displayTitle(title: string): string {
  const clean = title.trim().replace(/\s+([?!:;])/g, "\u00a0$1")
  const words = clean.split(/\s+/).filter((w) => /[A-Za-zÀ-ÿ]/.test(w))
  const letters = clean.replace(/[^A-Za-zÀ-ÿ]/g, "")
  const allUpper = letters.length > 3 && letters === letters.toUpperCase()
  const capitalised = words.filter((w) => /^["«(]?[A-ZÀ-Ý]/.test(w)).length
  const titleCase = words.length >= 4 && capitalised / words.length > 0.6
  if (!allUpper && !titleCase) return clean
  const lower = clean.toLowerCase()
  const sentence = lower
    .replace(/(^|[.?!:]\s+|["«]\s?)([a-zà-ÿ])/g, (_m, pre: string, ch: string) => pre + ch.toUpperCase())
    .replace(/parfum similaire/g, "Parfum Similaire")
  return sentence.charAt(0).toUpperCase() + sentence.slice(1)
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
    .replace(/\s(?:style|class|dir|data-[a-z-]+)="[^"]*"/gi, "")
    .replace(/>([^<]+)</g, (_m, text: string) => `>${text.replace(/([A-Za-zÀ-ÿ0-9»"’'])\s?([?!])/g, "$1\u00a0$2")}<`)
    .replace(new RegExp(`href="(?:${host})?\\/blogs\\/[^\\/"]+\\/([^"#?]+)`, "gi"), 'href="/blog/$1')
    .replace(new RegExp(`href="(?:${host})?\\/(?:collections\\/[^\\/"]+\\/)?products\\/([^"#?]+)`, "gi"), 'href="/produit/$1')
    .replace(/href="\/produit\/([^"#?]+)/gi, (_m, h: string) => {
      const code = LEGACY_HANDLES[h]
      if (code) return `href="/produit/${publicSlug(code)}`
      // Adresse inconnue (fiche disparue) : on renvoie vers la collection.
      return /^[fhm]\d{2,3}-parfum/.test(h) ? `href="/produit/${h}` : 'href="/produits'

    })
    .replace(new RegExp(`href="(?:${host})?\\/collections\\/(?:all|frontpage)?"`, "gi"), 'href="/produits"')
    .replace(new RegExp(`href="${host}\\/?"`, "gi"), 'href="/"')
    .replace(new RegExp(`href="${host}(\\/[^"]*)"`, "gi"), 'href="$1"')
}
