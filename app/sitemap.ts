import type { MetadataRoute } from "next"
import { getAllProducts } from "@/lib/products"

const SITE_URL = "https://parfum-similaire.com"

// Régénération périodique ; surtout, le build ne dépend plus d'un accès Shopify
// réussi (cf. try/catch ci-dessous) → un build sans env produit un sitemap minimal.
export const revalidate = 600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Entrées statiques toujours présentes (URLs inchangées).
  const base: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/produits`, changeFrequency: "daily", priority: 0.9 },
  ]

  let productEntries: MetadataRoute.Sitemap = []
  try {
    const products = await getAllProducts()
    productEntries = products.map((p) => ({
      url: `${SITE_URL}/produit/${p.handle}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
  } catch (err) {
    // Shopify indisponible (ex. env absente au build staging) → repli sitemap minimal,
    // le build ne casse pas. Aucune URL modifiée.
    console.error("[sitemap] produits indisponibles, repli minimal :", err)
  }

  return [...base, ...productEntries]
}
