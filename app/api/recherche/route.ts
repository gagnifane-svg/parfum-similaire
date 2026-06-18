import { NextResponse, type NextRequest } from "next/server"
import { searchProductsByQuery, type SearchFilters } from "@/lib/search-index"
import type { SearchResponse } from "@/lib/search"

/**
 * Route de recherche serveur (Option A).
 *
 * Le client envoie la chaîne tapée (`?q=`, + filtres optionnels `gender`/`famille`) ;
 * il reçoit des résultats DÉJÀ résolus (code, famille, prix, image, handle). TOUT
 * le matching tourne dans `lib/search-index.ts` (`import "server-only"`) sur le
 * dataset curé : la table marque→référence (`inspiration`) ne quitte jamais le
 * serveur, et la réponse n'expose aucune marque.
 */

// Force le rendu dynamique : la recherche dépend des paramètres à chaque requête.
export const dynamic = "force-dynamic"

const MIN_QUERY_LENGTH = 2
const MAX_QUERY_LENGTH = 80

export async function GET(request: NextRequest): Promise<NextResponse<SearchResponse>> {
  const params = request.nextUrl.searchParams
  const query = (params.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH)

  if (query.length < MIN_QUERY_LENGTH) {
    return NextResponse.json({ results: [] })
  }

  const filters: SearchFilters = {}
  const gender = params.get("gender")
  const famille = params.get("famille")
  if (gender) filters.gender = gender
  if (famille) filters.famille = famille

  try {
    const results = await searchProductsByQuery(query, filters)
    return NextResponse.json(
      { results },
      // Cache court côté CDN : amorti les frappes répétées sans figer le catalogue.
      { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } }
    )
  } catch (error) {
    console.error("[api/recherche] échec:", error)
    return NextResponse.json({ results: [] }, { status: 200 })
  }
}
