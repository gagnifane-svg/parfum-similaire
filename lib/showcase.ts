import type { Product } from "@/lib/shopify"
import { getCategory, type Category } from "@/lib/category"
import { getAmbiance, parseTitle, type Ambiance } from "@/lib/ambiance"

/**
 * Version allégée d'un produit, transmise aux composants navigateur (carrousel, quiz).
 * On n'envoie que le strict nécessaire : ni description, ni table de correspondance.
 */
export type ShowcaseItem = {
  handle: string
  title: string
  code: string | null
  name: string | null
  category: Category
  ambiance: Ambiance
  price: { amount: string; currencyCode: string }
  image: { url: string; alt: string } | null
  available: boolean
  /** Première variante achetable (ajout au panier direct), sinon null. */
  variantId: string | null
}

export function toShowcaseItem(product: Product): ShowcaseItem {
  const { code, name } = parseTitle(product.title)
  const variant = product.variants.find((v) => v.availableForSale) ?? null
  return {
    handle: product.handle,
    title: product.title,
    code,
    name,
    category: getCategory(product.title),
    ambiance: getAmbiance(product.title, product.description),
    price: product.priceRange.minVariantPrice,
    image: product.featuredImage
      ? { url: product.featuredImage.url, alt: product.featuredImage.altText ?? product.title }
      : null,
    available: product.availableForSale && variant !== null,
    variantId: variant?.id ?? null,
  }
}
