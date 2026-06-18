import type { Metadata } from "next"
import { SearchPage } from "@/components/search-page"

type PageProps = {
  searchParams: Promise<{ q?: string }>
}

/**
 * SEO de la page de recherche.
 *
 * - `/recherche` (champ vide) : INDEXABLE — page d'entrée utile, contenu stable.
 * - `/recherche?q=…` (état requêté) : NOINDEX — on n'indexe pas les pages de
 *   résultats minces et paramétrées (contenu volatil, faible valeur SEO, risque
 *   de duplication). Le `follow` reste actif pour ne pas couper le maillage.
 *
 * La condition repose sur la PRÉSENCE de `q` dans l'URL : le composant client
 * resynchronise `?q=` à chaque requête, donc l'état affiché et le robots émis
 * restent alignés au reload / au partage.
 */
export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = await searchParams
  const hasQuery = typeof q === "string" && q.trim().length > 0

  return {
    title: "Rechercher",
    description: "Trouvez une référence par code, famille ou senteur.",
    alternates: { canonical: "/recherche" },
    robots: hasQuery ? { index: false, follow: true } : undefined,
  }
}

export default async function RecherchePage({ searchParams }: PageProps) {
  const { q } = await searchParams
  return <SearchPage initialQuery={typeof q === "string" ? q : ""} />
}
