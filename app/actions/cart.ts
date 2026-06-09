"use server"

import {
  cartCreate,
  cartLinesAdd,
  cartLinesUpdate,
  cartLinesRemove,
  getCart,
  type Cart,
} from "@/lib/shopify"

/**
 * Frontière client → serveur pour le panier.
 *
 * Le CartProvider (client) appelle ces Server Actions ; le token Storefront
 * n'est jamais sérialisé dans le bundle navigateur. Chaque action renvoie le
 * panier à jour (ou `null` en cas d'échec) pour resynchroniser le state client.
 */

export async function createCartAction(): Promise<Cart | null> {
  return cartCreate()
}

export async function addLineAction(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<Cart | null> {
  return cartLinesAdd(cartId, variantId, quantity)
}

export async function updateLineAction(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<Cart | null> {
  return cartLinesUpdate(cartId, lineId, quantity)
}

export async function removeLineAction(cartId: string, lineId: string): Promise<Cart | null> {
  return cartLinesRemove(cartId, lineId)
}

export async function getCartAction(cartId: string): Promise<Cart | null> {
  return getCart(cartId)
}
