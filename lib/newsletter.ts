import "server-only"
import { canSubscribeToNewsletter } from "@/lib/shopify"

/** Vrai quand l'inscription e-mail (clients Shopify) est possible sur cet environnement. */
export function isNewsletterEnabled(): boolean {
  return canSubscribeToNewsletter()
}
