/**
 * Origine des visites — 15/12/2026.
 *
 * Le panier et le paiement sont chez Shopify, sur un autre domaine que ce site :
 * sans ce module, Shopify voit chaque commande arriver « depuis le site vitrine »
 * et ne sait pas si le client venait de Google, d'un e-mail, de ChatGPT, etc.
 *
 * Au premier affichage d'une page, on note d'où vient le visiteur (paramètres utm,
 * identifiant de clic publicitaire, ou site d'où il arrive) et la page d'arrivée.
 * Au passage au paiement, on ajoute ces informations à l'adresse du paiement
 * Shopify sous forme de paramètres utm : Shopify les enregistre sur la commande.
 *
 * Aucune donnée personnelle ni identifiant : seulement la source du trafic, gardée
 * le temps de l'onglet (sessionStorage), jamais envoyée ailleurs que chez Shopify.
 * Module client uniquement.
 */

const CLE = "origine-visite"
const PROPRES = /(^|\.)(parfum-similaire\.com|parfum-similaires\.com|myshopify\.com|shopify\.com)$/
const MOTEURS = /(^|\.)(bing|duckduckgo|qwant|ecosia|yahoo|brave|yandex|lilo|startpage)\./

type Origine = { source: string; medium: string; campaign?: string; term?: string; content: string }

function lire(): Origine | null {
  try {
    const v = sessionStorage.getItem(CLE)
    return v ? (JSON.parse(v) as Origine) : null
  } catch {
    return null
  }
}

/** À appeler une fois au chargement du site (composant OrigineVisite). */
export function capterOrigine(): void {
  if (typeof window === "undefined") return
  try {
    const url = new URL(window.location.href)
    const q = url.searchParams
    const page = (url.pathname || "/").slice(0, 90)
    let hote = ""
    try {
      hote = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "") : ""
    } catch {
      hote = ""
    }
    const externe = hote !== "" && !PROPRES.test(hote)
    let o: Origine | null = null

    if (q.get("utm_source")) {
      o = {
        source: q.get("utm_source") as string,
        medium: q.get("utm_medium") ?? "",
        campaign: q.get("utm_campaign") ?? undefined,
        term: q.get("utm_term") ?? undefined,
        content: q.get("utm_content") ?? page,
      }
    } else if (q.get("gclid") || q.get("gbraid") || q.get("wbraid") || q.get("gad_source")) {
      o = { source: "google", medium: "cpc", content: page }
    } else if (q.get("fbclid")) {
      o = { source: /instagram/.test(hote) ? "instagram" : "facebook", medium: "social", content: page }
    } else if (q.get("ttclid")) {
      o = { source: "tiktok", medium: "cpc", content: page }
    } else if (externe) {
      if (/(^|\.)google\./.test(hote)) o = { source: "google", medium: "organic", content: page }
      else if (MOTEURS.test("." + hote)) o = { source: hote.split(".")[0] ?? hote, medium: "organic", content: page }
      else if (/(^|\.)(chatgpt\.com|openai\.com)$/.test(hote)) o = { source: "chatgpt.com", medium: "referral", content: page }
      else if (/(^|\.)(facebook\.com|instagram\.com|fb\.me|messenger\.com)$/.test(hote))
        o = { source: /instagram/.test(hote) ? "instagram" : "facebook", medium: "social", content: page }
      else if (/(^|\.)tiktok\.com$/.test(hote)) o = { source: "tiktok", medium: "social", content: page }
      else if (/(^|\.)(gmail\.com|outlook\.|live\.com|yahoo\.fr|orange\.fr|free\.fr)/.test(hote))
        o = { source: hote, medium: "email", content: page }
      else o = { source: hote, medium: "referral", content: page }
    } else if (q.get("srsltid")) {
      o = { source: "google", medium: "organic", content: page }
    }

    // Une vraie source remplace la précédente ; une navigation interne ne l'efface pas.
    if (o) sessionStorage.setItem(CLE, JSON.stringify(o))
    else if (!lire()) sessionStorage.setItem(CLE, JSON.stringify({ source: "direct", medium: "none", content: page }))
  } catch {
    /* stockage indisponible (navigation privée stricte) : on ne fait rien */
  }
}

/** Ajoute l'origine de la visite à l'adresse du paiement Shopify. */
export function avecOrigine(checkoutUrl: string): string {
  try {
    const o = lire()
    if (!o) return checkoutUrl
    const u = new URL(checkoutUrl)
    if (u.searchParams.get("utm_source")) return checkoutUrl
    u.searchParams.set("utm_source", o.source)
    if (o.medium) u.searchParams.set("utm_medium", o.medium)
    if (o.campaign) u.searchParams.set("utm_campaign", o.campaign)
    if (o.term) u.searchParams.set("utm_term", o.term)
    u.searchParams.set("utm_content", o.content)
    return u.toString()
  } catch {
    return checkoutUrl
  }
}
