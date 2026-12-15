/**
 * Mesure marketing (Google Analytics 4 + pixel Meta) — 15/12/2026.
 *
 * Règles :
 * - Rien n'est chargé tant que le visiteur n'a pas cliqué « Accepter » sur le
 *   bandeau cookies (CNIL). « Refuser » = aucun script tiers, aucun cookie.
 * - Les identifiants viennent des variables d'environnement Vercel
 *   NEXT_PUBLIC_GA4_ID (ex. G-XXXXXXXXXX) et NEXT_PUBLIC_META_PIXEL_ID.
 *   Sans elles, ce module ne fait rien : aucun risque de casser le site.
 * - Le panier et le paiement sont sur boutique.parfum-similaire.com : GA4 est
 *   configuré pour suivre le visiteur d'un domaine à l'autre (linker).
 *
 * Module client uniquement.
 */

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID ?? ""
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ""

export const CONSENT_KEY = "ps-cookie-consent" // "accepted" | "refused"
/** Déclenché par le bandeau quand le visiteur fait son choix. */
export const CONSENT_CHANGE_EVENT = "ps-consent-change"

export const CROSS_DOMAINS = ["www.parfum-similaire.com", "boutique.parfum-similaire.com"]

type Gtag = (...args: unknown[]) => void
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    fbq?: Fbq
    _fbq?: Fbq
  }
}

export function hasConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted"
  } catch {
    return false
  }
}

export type TrackItem = {
  id: string
  name: string
  price: number
  quantity?: number
  variant?: string
}

function currency(): string {
  return "EUR"
}

/** Vue d'une fiche produit. */
export function trackViewItem(item: TrackItem): void {
  if (typeof window === "undefined" || !hasConsent()) return
  window.gtag?.("event", "view_item", {
    currency: currency(),
    value: item.price,
    items: [{ item_id: item.id, item_name: item.name, price: item.price, item_variant: item.variant }],
  })
  window.fbq?.("track", "ViewContent", {
    content_ids: [item.id],
    content_name: item.name,
    content_type: "product",
    value: item.price,
    currency: currency(),
  })
}

/** Ajout au panier. */
export function trackAddToCart(item: TrackItem): void {
  if (typeof window === "undefined" || !hasConsent()) return
  const quantity = item.quantity ?? 1
  const value = item.price * quantity
  window.gtag?.("event", "add_to_cart", {
    currency: currency(),
    value,
    items: [
      { item_id: item.id, item_name: item.name, price: item.price, quantity, item_variant: item.variant },
    ],
  })
  window.fbq?.("track", "AddToCart", {
    content_ids: [item.id],
    content_name: item.name,
    content_type: "product",
    value,
    currency: currency(),
  })
}

/** Passage au paiement Shopify. */
export function trackBeginCheckout(value: number, items: TrackItem[]): void {
  if (typeof window === "undefined" || !hasConsent()) return
  window.gtag?.("event", "begin_checkout", {
    currency: currency(),
    value,
    items: items.map((i) => ({
      item_id: i.id,
      item_name: i.name,
      price: i.price,
      quantity: i.quantity ?? 1,
      item_variant: i.variant,
    })),
  })
  window.fbq?.("track", "InitiateCheckout", {
    content_ids: items.map((i) => i.id),
    num_items: items.reduce((n, i) => n + (i.quantity ?? 1), 0),
    value,
    currency: currency(),
  })
}
