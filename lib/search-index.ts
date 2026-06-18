import "server-only"
import { getCodeToHandleMap } from "@/lib/shopify"
import type { SearchResult } from "@/lib/search"
import rawData from "@/lib/data/parfums-data.server.json"

/**
 * Index de recherche — SERVER-ONLY.
 *
 * Le dataset curé (parfums-data.server.json, 134 produits) contient la table
 * marque→référence (champ `inspiration`). Ce module est marqué `server-only` :
 * il ne peut jamais entrer dans un bundle client. Le matching tourne ici ; seul
 * un DTO sans marque (SearchResult) sort vers le navigateur.
 *
 * L'algorithme reproduit À L'IDENTIQUE celui du prototype :
 *   - norm() : minuscule + sans accents + apostrophes→espaces + non-alphanum→espaces
 *   - search() : tokens (>1 car.) ; score/token = +8 inspiration.name, +7 brand,
 *     +2 notes, +1 search_keywords ; garder score>0, tri décroissant.
 *   - filtres optionnels genre + famille olfactive.
 */

type RawProduct = {
  code: string
  inspiration: { name: string; brand: string }
  image: string
  notes: string
  search_keywords: string
  gender: string
  price: number
  price_ref: number
  handle_url: string
  season: string
  advice: string[]
}

const DATA = rawData as RawProduct[]

// ── norm() du proto ───────────────────────────────────────────────────────────
function norm(input: string): string {
  return (input ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // accents (diacritiques combinants)
    .replace(/['’ʼ]/g, " ") // apostrophes droites/typographiques → espaces
    .replace(/[^a-z0-9]+/g, " ") // tout non alphanumérique → espaces
    .trim()
}

// ── Familles olfactives affichables (dérivées des search_keywords, propres) ────
// `notes` brut est de qualité inégale (fragments HTML, vide) → on n'affiche pas
// `notes` ; la famille vient des keywords curés. (notes reste utilisé au scoring.)
const FAMILY_LABELS: Record<string, string> = {
  oriental: "Oriental",
  floral: "Floral",
  boise: "Boisé",
  frais: "Frais",
  musque: "Musqué",
  gourmand: "Gourmand",
  aromatique: "Aromatique",
  fruite: "Fruité",
}

function deriveFamilies(keywords: string): string[] {
  const n = norm(keywords)
  return Object.entries(FAMILY_LABELS)
    .filter(([key]) => n.includes(key))
    .map(([, label]) => label)
}

// `notes` est de qualité inégale (fragments HTML résiduels du scraping, vides).
// On nettoie pour l'affichage : on écarte les valeurs qui portent des artefacts
// (style inline, balises) plutôt que de montrer du bruit au visiteur.
function sanitizeNotes(raw: string): string | null {
  const value = (raw ?? "").trim()
  if (!value) return null
  if (/[<>{}]|inherit|rem;|;\s*">|style=/.test(value)) return null
  return value.replace(/\s+/g, " ")
}

// ── Pré-indexation : champs normalisés calculés une fois ───────────────────────
type Indexed = {
  product: RawProduct
  code: string
  name: string
  brand: string
  notes: string
  keywords: string
  gender: string
  families: string[]
}

const INDEX: Indexed[] = DATA.map((product) => ({
  product,
  code: norm(product.code),
  name: norm(product.inspiration.name),
  brand: norm(product.inspiration.brand),
  notes: norm(product.notes),
  keywords: norm(product.search_keywords),
  gender: norm(product.gender),
  families: deriveFamilies(product.search_keywords),
}))

function scoreToken(token: string, x: Indexed): number {
  let score = 0
  // Référence interne (ex. « H14 ») : identifiant canonique affiché → priorité max.
  // Ajout au scoring du proto (qui ne couvrait que name/brand/notes/keywords) pour
  // que taper un code retrouve sa fiche.
  if (x.code === token) score += 12
  if (x.name.includes(token)) score += 8
  if (x.brand.includes(token)) score += 7
  if (x.notes.includes(token)) score += 2
  if (x.keywords.includes(token)) score += 1
  return score
}

function genderMatches(filter: string, productGender: string): boolean {
  const f = norm(filter)
  const g = norm(productGender) // homme | femme | mixte | unisexe
  if (f === "mixte") return g === "mixte" || g === "unisexe"
  return g === f
}

export type SearchFilters = { gender?: string; famille?: string }

// ── search() du proto : tokens, scoring, filtres, tri ──────────────────────────
function searchDataset(query: string, filters: SearchFilters = {}): RawProduct[] {
  const tokens = norm(query)
    .split(" ")
    .filter((t) => t.length > 1)
  if (tokens.length === 0) return []

  const familleNorm = filters.famille ? norm(filters.famille) : null

  const scored: Array<{ product: RawProduct; score: number }> = []
  for (const x of INDEX) {
    if (filters.gender && !genderMatches(filters.gender, x.gender)) continue
    if (familleNorm && !x.families.some((fam) => norm(fam) === familleNorm)) continue

    let score = 0
    for (const token of tokens) score += scoreToken(token, x)
    if (score > 0) scored.push({ product: x.product, score })
  }

  // Tri décroissant ; Array.sort est stable → égalités dans l'ordre du dataset.
  scored.sort((a, b) => b.score - a.score)
  return scored.map((s) => s.product)
}

/**
 * Recherche → DTO client SANS marque. Le handle interne est résolu PAR CODE
 * (mapping 1:1 vérifié avec le store Storefront) : on n'utilise jamais
 * `handle_url` (ancien domaine, non fiable). Un produit sans handle interne est
 * omis (jamais de lien vers l'ancien Shopify).
 */
export async function searchProductsByQuery(
  query: string,
  filters: SearchFilters = {},
  limit = 24
): Promise<SearchResult[]> {
  const matches = searchDataset(query, filters)
  if (matches.length === 0) return []

  const codeToHandle = await getCodeToHandleMap()
  const results: SearchResult[] = []
  for (const p of matches) {
    const handle = codeToHandle.get(p.code)
    if (!handle) continue
    results.push({
      handle,
      code: p.code,
      inspiration: { name: p.inspiration.name },
      notes: sanitizeNotes(p.notes),
      price: p.price,
      priceRef: typeof p.price_ref === "number" ? p.price_ref : null,
      currencyCode: "EUR",
      image: p.image || null,
    })
    if (results.length >= limit) break
  }
  return results
}

// ── Lookup par code — pour la fiche produit (server-only) ──────────────────────
const BY_CODE = new Map(DATA.map((p) => [p.code, p]))

export type InspirationEntry = {
  inspiration: { name: string }
  notes: string | null
}

/**
 * Inspiration + notes d'un produit, par code interne (ex. « H06 »). `null` si
 * le code n'est pas au dataset. Appelé côté serveur depuis la fiche produit.
 */
export function getInspirationByCode(code: string): InspirationEntry | null {
  const p = BY_CODE.get(code)
  if (!p) return null
  return {
    inspiration: { name: p.inspiration.name },
    notes: sanitizeNotes(p.notes),
  }
}
