import "server-only"

/**
 * Intégration Klaviyo — abonnement newsletter avec consentement explicite.
 *
 * Sécurité : la clé est PRIVÉE (`KLAVIYO_PRIVATE_API_KEY`, sans NEXT_PUBLIC_) et
 * n'est lue que dans ce module `server-only`, appelé via une Server Action. Elle
 * n'apparaît jamais dans le bundle navigateur.
 *
 * RGPD : on envoie `consent: "SUBSCRIBED"`. Si la liste Klaviyo est configurée
 * en DOUBLE OPT-IN (recommandé, à activer dans l'admin Klaviyo), Klaviyo envoie
 * automatiquement l'email de confirmation → conformité + meilleure délivrabilité.
 *
 * Traçabilité : `custom_source = "popup_site"` + propriété `welcome_discount_code`
 * → permet de déclencher le bon scénario de bienvenue et de mesurer le ROI du pop-up.
 */

// Endpoint « bulk subscribe » (déclenche le double opt-in si la liste l'exige).
const KLAVIYO_ENDPOINT = "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/"
const KLAVIYO_REVISION = "2024-10-15"
const SOURCE = "popup_site"

export type SubscribeResult = { ok: true } | { ok: false; error: string }

export async function subscribeToNewsletter(email: string): Promise<SubscribeResult> {
  const apiKey = process.env.KLAVIYO_PRIVATE_API_KEY
  const listId = process.env.KLAVIYO_LIST_ID
  if (!apiKey || !listId) {
    console.error("[Klaviyo] KLAVIYO_PRIVATE_API_KEY / KLAVIYO_LIST_ID manquants dans .env.local")
    return { ok: false, error: "not_configured" }
  }

  const discountCode = process.env.NEXT_PUBLIC_WELCOME_DISCOUNT_CODE ?? ""

  const payload = {
    data: {
      type: "profile-subscription-bulk-create-job",
      attributes: {
        custom_source: SOURCE,
        profiles: {
          data: [
            {
              type: "profile",
              attributes: {
                email,
                subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                properties: { source: SOURCE, welcome_discount_code: discountCode },
              },
            },
          ],
        },
      },
      relationships: { list: { data: { type: "list", id: listId } } },
    },
  }

  try {
    const res = await fetch(KLAVIYO_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Klaviyo-API-Key ${apiKey}`,
        revision: KLAVIYO_REVISION,
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
      // Pas de cache : c'est une écriture.
      cache: "no-store",
    })

    if (!res.ok) {
      const detail = await res.text()
      console.error("[Klaviyo] échec abonnement:", res.status, detail)
      return { ok: false, error: "request_failed" }
    }
    return { ok: true }
  } catch (err) {
    console.error("[Klaviyo] erreur réseau:", err)
    return { ok: false, error: "network_error" }
  }
}
