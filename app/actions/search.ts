"use server"

import { SEARCH_ALIASES } from "@/lib/legacy"
import { DESCRIPTION_OVERRIDES } from "@/lib/descriptions"

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
}

// Mots que les visiteurs ajoutent autour du nom et qui ne désignent aucun parfum.
const FILLER = new Set([
  "dupe", "dupes", "similaire", "similaires", "equivalent", "equivalents", "equivalence",
  "inspire", "inspiration", "generique", "clone", "copie", "alternative", "comme", "type", "style",
  "parfum", "parfums", "eau", "toilette", "edp", "edt", "pas", "cher", "moins",
  "de", "du", "des", "d", "le", "la", "les", "l", "un", "une", "a", "au", "aux", "pour", "et",
  "femme", "homme", "mixte",
])

/**
 * Recherche interne : renvoie les codes des parfums correspondant à ce que le
 * visiteur a tapé. La correspondance se fait sur le serveur ; seuls des codes
 * (F21, H06…) repartent vers le navigateur, jamais de nom.
 *
 * « dupe black opium », « parfum similaire à black opium » ou « black opium »
 * mènent tous au même code : on compare aussi la recherche débarrassée de ses
 * mots d'accompagnement, et on accepte que la recherche contienne le nom entier.
 */
export async function searchCodes(query: string): Promise<string[]> {
  const q = normalize(String(query ?? "")).slice(0, 80)
  if (q.length < 2) return []
  const words = q.split(" ")
  const core = words.filter((w) => !FILLER.has(w)).join(" ")
  const padded = ` ${q} `
  const exact: string[] = []
  const partial: string[] = []
  for (const [code, alias] of Object.entries(SEARCH_ALIASES)) {
    const name = normalize(alias)
    if (!name) continue
    // Le nom complet figure dans la recherche (« dupe black opium »).
    if (padded.includes(` ${name} `)) exact.push(code)
    // Début de nom tapé seul ou après nettoyage (« black op », « opium »).
    else if (core.length >= 3 && name.includes(core)) partial.push(code)
    else if (q.length >= 3 && name.includes(q)) partial.push(code)
  }
  // Recherche par note olfactive (« vanille », « fleur d'oranger ») : on regarde
  // les notes des fiches, seulement si aucun nom ne correspond exactement.
  const notes: string[] = []
  if (exact.length === 0 && core.length >= 4) {
    for (const [code, html] of Object.entries(DESCRIPTION_OVERRIDES)) {
      if (partial.includes(code)) continue
      const text = normalize(html.replace(/<[^>]+>/g, " "))
      if (` ${text} `.includes(` ${core}`)) notes.push(code)
    }
  }
  return [...exact, ...partial, ...notes].slice(0, 60)
}
