import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { getAllProducts } from "@/lib/products"


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts()
  const productEntries: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/produit/${p.handle}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/produits`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "monthly", priority: 0.6 },
    ...productEntries,
  ]
}
