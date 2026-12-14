"use server"

import { SEARCH_ALIASES } from "@/lib/legacy"

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
}

/**
 * Recherche interne : renvoie les codes des parfums correspondant à ce que le
 * visiteur a tapé. La correspondance se fait sur le serveur ; seuls des codes
 * (F21, H06…) repartent vers le navigateur, jamais de nom.
 */
export async function searchCodes(query: string): Promise<string[]> {
  const q = normalize(String(query ?? "")).slice(0, 60)
  if (q.length < 3) return []
  const codes: string[] = []
  for (const [code, alias] of Object.entries(SEARCH_ALIASES)) {
    if (normalize(alias).includes(q)) codes.push(code)
  }
  return codes.slice(0, 24)
}
