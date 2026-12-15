/**
 * Données structurées schema.org (JSON-LD) — 15/12/2026.
 *
 * Elles permettent à Google d'afficher prix, disponibilité et fil d'Ariane dans
 * les résultats, et aux IA de comprendre la marque. Règle maison : aucune
 * donnée ici ne doit contenir de nom de parfum tiers ni de maison.
 */
import { SITE_URL } from "@/lib/site"
import type { Product } from "@/lib/shopify"

export const BRAND = "Parfum Similaire"

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: "info@parfum-similaire.com",
    description: "Eaux de parfum composées et fabriquées en France, en flacons de 30, 50 et 100 ml.",
    address: { "@type": "PostalAddress", addressCountry: "FR" },
  }
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND,
    url: SITE_URL,
    inLanguage: "fr-FR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  }
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function productLd(product: Product) {
  const url = `${SITE_URL}/produit/${product.handle}`
  const images = (product.images.length > 0 ? product.images : product.featuredImage ? [product.featuredImage] : [])
    .map((img) => (img.url.startsWith("/") ? `${SITE_URL}${img.url}` : img.url))
    .slice(0, 5)
  const offers = product.variants.map((v) => ({
    "@type": "Offer",
    name: v.title === "Default Title" ? product.title : `${product.title} — ${v.title}`,
    price: Number(v.price.amount).toFixed(2),
    priceCurrency: v.price.currencyCode,
    availability: v.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller: { "@id": `${SITE_URL}/#organization` },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "FR",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 14,
    },
  }))
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.title,
    description: product.description.slice(0, 500),
    image: images,
    url,
    brand: { "@type": "Brand", name: BRAND },
    countryOfOrigin: "FR",
    category: "Parfums > Eau de parfum",
    offers,
  }
}

/** Sérialise un objet JSON-LD sans risque d'injection HTML. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
