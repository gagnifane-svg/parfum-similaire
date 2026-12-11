"use server"

import { subscribeToNewsletter, type NewsletterResult as SubscribeResult } from "@/lib/shopify"

/**
 * Frontière client → serveur pour la capture email (pop-up -10 %).
 *
 * Le `consent` est REQUIS : pas d'inscription sans opt-in explicite côté UI
 * (case à cocher non pré-cochée). On revalide ici, jamais de confiance aveugle
 * dans le client. La validation d'email évite d'envoyer du bruit à Shopify.
 */
export async function subscribeEmailAction(
  email: string,
  consent: boolean
): Promise<SubscribeResult> {
  if (!consent) return { ok: false, error: "consent_required" }

  const trimmed = email.trim().toLowerCase()
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  if (!valid) return { ok: false, error: "invalid_email" }

  return subscribeToNewsletter(trimmed)
}
