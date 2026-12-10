import "server-only"
import { cache } from "react"
import { getProducts, getProductByHandle, getBestSellers, type Product } from "@/lib/shopify"

/**
 * Source produits du site.
 *
 * AVANT : un tableau statique vivait ici (PRODUCTS = [...]).
 * MAINTENANT : les données proviennent de Shopify via la Storefront API.
 * Ces helpers sont appelés depuis des Server Components ; `cache()` dédoublonne
 * les appels pendant un même rendu (ex. page + generateMetadata).
 */

export type { Product } from "@/lib/shopify"
export { formatPriceClient as formatPrice } from "@/lib/format"

export const getAllProducts = cache(async (): Promise<Product[]> => {
  return getProducts()
})

export const getProduct = cache(async (handle: string): Promise<Product | null> => {
  return getProductByHandle(handle)
})

export const getTopProducts = cache(async (limit = 12): Promise<Product[]> => {
  return getBestSellers(limit)
})
