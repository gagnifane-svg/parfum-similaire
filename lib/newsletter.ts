import "server-only"

/** Vrai quand l'inscription e-mail (Klaviyo) est réellement branchée sur cet environnement. */
export function isNewsletterEnabled(): boolean {
  return Boolean(process.env.KLAVIYO_PRIVATE_API_KEY && process.env.KLAVIYO_LIST_ID)
}
