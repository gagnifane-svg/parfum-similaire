import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { getAllProducts } from "@/lib/products"
import { getAllArticles } from "@/lib/blog"
import { LANDING_PAGES } from "@/lib/landing"


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts()
  const productEntries: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/produit/${p.handle}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  const articles = await getAllArticles()
  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/blog/${a.handle}`,
    lastModified: a.publishedAt,
    changeFrequency: "monthly",
    priority: 0.5,
  }))

  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/produits`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.6 },
    ...LANDING_PAGES.map((page) => ({
      url: `${SITE_URL}/parfums/${page.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    { url: `${SITE_URL}/faq`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/elles-en-parlent`, changeFrequency: "monthly", priority: 0.5 },
    ...["livraison", "retours", "cgv", "mentions-legales", "confidentialite", "cookies"].map((path) => ({
      url: `${SITE_URL}/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
    ...productEntries,
    ...articleEntries,
  ]
}
