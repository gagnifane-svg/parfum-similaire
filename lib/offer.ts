/**
 * Offre de Noël « 2 achetés = 1 offert ».
 *
 * La remise elle-même est une réduction automatique Shopify (le moins cher des
 * trois est offert, non cumulable avec un code). Ce fichier ne pilote que
 * l'affichage : passé la date de fin, le site n'en parle plus.
 */
export const OFFER_LABEL = "2 achetés = le 3ᵉ offert"
export const OFFER_END_LABEL = "jusqu’au 24 décembre"
/** Fin de l'offre : 24 décembre 2026, 23 h 59, heure de Paris. */
export const OFFER_END = Date.parse("2026-12-24T23:59:59+01:00")

export function isOfferActive(now: number = Date.now()): boolean {
  return now < OFFER_END
}

/** Temps restant avant la fin de l'offre, découpé pour l'affichage. */
export function offerTimeLeft(now: number = Date.now()) {
  const ms = Math.max(0, OFFER_END - now)
  const s = Math.floor(ms / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}
