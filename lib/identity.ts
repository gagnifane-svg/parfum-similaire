/**
 * Identité publique des parfums (14/12/2026).
 *
 * Le site n'affiche plus aucun nom de parfum tiers : chaque référence est
 * présentée par son code, sa famille olfactive et son genre. Le titre et
 * l'adresse publics sont calculés ici à partir du code, quel que soit le titre
 * enregistré dans Shopify. Ce fichier ne contient aucun nom de parfum : il peut
 * être utilisé côté navigateur.
 */
export type Genre = "femme" | "homme" | "mixte"

export const FAMILY: Record<string, string> = {
  "F01": "floral fruité",
  "F03": "floral fruité",
  "F04": "floral poudré",
  "F05": "floral poudré",
  "F07": "gourmand anisé",
  "F09": "floral boisé",
  "F10": "ambré gourmand",
  "F11": "floral boisé",
  "F12": "floral",
  "F13": "floral gourmand",
  "F14": "boisé gourmand",
  "F15": "floral fruité",
  "F16": "floral gourmand",
  "F17": "floral gourmand",
  "F19": "floral musqué",
  "F20": "floral ambré",
  "F21": "gourmand floral",
  "F29": "floral fruité",
  "F30": "floral ambré",
  "F31": "aromatique gourmand",
  "F32": "fruité gourmand",
  "F33": "gourmand floral",
  "F34": "floral fruité",
  "F35": "gourmand floral",
  "F36": "ambré floral",
  "F37": "floral boisé",
  "F38": "gourmand fruité",
  "F39": "gourmand fruité",
  "F40": "floral fruité",
  "F41": "floral boisé",
  "F42": "floral poudré",
  "F43": "floral ambré",
  "F44": "floral fruité",
  "F45": "floral ambré",
  "F47": "floral gourmand",
  "F48": "floral frais",
  "F49": "floral frais",
  "F50": "floral gourmand",
  "F51": "floral poudré",
  "F52": "floral boisé",
  "F53": "floral fruité",
  "F54": "gourmand poudré",
  "F55": "floral fruité",
  "F56": "floral frais",
  "F57": "floral gourmand",
  "F58": "ambré boisé",
  "F59": "boisé frais",
  "F60": "floral gourmand",
  "F61": "gourmand musqué",
  "F62": "gourmand ambré",
  "F63": "floral ambré",
  "F64": "floral gourmand",
  "F65": "boisé",
  "F66": "floral musqué",
  "F67": "floral poudré",
  "F68": "fruité gourmand",
  "F69": "floral fruité",
  "H02": "boisé épicé",
  "H03": "aromatique boisé",
  "H04": "boisé frais",
  "H05": "boisé aromatique",
  "H06": "boisé épicé",
  "H07": "boisé fruité",
  "H09": "aromatique frais",
  "H10": "boisé aromatique",
  "H11": "boisé cuiré",
  "H14": "ambré cuiré",
  "H17": "boisé ambré",
  "H18": "aromatique ambré",
  "H19": "cuiré boisé",
  "H21": "boisé poudré",
  "H22": "aromatique boisé",
  "H24": "boisé épicé",
  "H25": "aromatique boisé",
  "H26": "boisé poudré",
  "H27": "aromatique boisé",
  "H28": "boisé ambré",
  "H29": "ambré boisé",
  "H30": "ambré aromatique",
  "H31": "boisé minéral",
  "H32": "ambré gourmand",
  "H33": "gourmand boisé",
  "H34": "boisé cuiré",
  "H35": "ambré aromatique",
  "H36": "ambré aromatique",
  "H37": "aromatique boisé",
  "H38": "ambré épicé",
  "H39": "gourmand boisé",
  "H41": "cuiré aromatique",
  "H42": "boisé épicé",
  "H44": "boisé fruité",
  "H45": "aromatique marin",
  "H46": "boisé frais",
  "H47": "aromatique épicé",
  "H48": "boisé aquatique",
  "H49": "boisé ambré",
  "H50": "aromatique frais",
  "H51": "floral ambré",
  "H52": "cuiré aromatique",
  "M01": "floral fruité",
  "M02": "floral fruité",
  "M03": "fruité musqué",
  "M05": "boisé floral",
  "M06": "cuiré boisé",
  "M08": "boisé floral",
  "M10": "ambré cuiré",
  "M11": "cuiré floral",
  "M12": "boisé gourmand",
  "M13": "ambré boisé",
  "M14": "floral ambré",
  "M15": "boisé floral",
  "M16": "gourmand",
  "M17": "gourmand fruité",
  "M18": "cuiré ambré",
  "M19": "gourmand fruité",
  "M20": "ambré gourmand",
  "M21": "boisé ambré",
  "M22": "boisé floral",
  "M23": "floral ambré",
  "M25": "gourmand épicé",
  "M26": "floral frais",
  "M27": "gourmand",
  "M29": "gourmand épicé",
  "M30": "floral fruité",
  "M31": "boisé floral",
  "M33": "boisé ambré",
  "M34": "fruité musqué",
  "M35": "ambré gourmand",
  "M36": "boisé frais",
  "M37": "floral frais",
  "M38": "boisé floral",
  "M39": "boisé floral",
  "M41": "boisé poudré",
  "M42": "floral frais",
  "M43": "gourmand floral",
  "M44": "fruité aromatique",
  "M45": "gourmand floral",
  "M46": "boisé cuiré",
  "M47": "cuiré aromatique",
  "M48": "fruité gourmand",
  "M49": "floral fruité",
  "M50": "boisé ambré",
  "M51": "ambré gourmand",
  "M52": "boisé ambré",
  "M53": "fruité gourmand",
  "M54": "ambré gourmand"
}

const GENRE_OVERRIDES: Record<string, Genre> = { F32: "mixte" }

/** « Parfum - H14 | … », « H14 · Parfum … » ou « M1 … » → « H14 », « M01 ». */
export function codeOf(title: string): string | null {
  const m = /(?:^|[^a-z0-9])([fhm])\s?o?(\d{1,3})(?![a-z0-9])/i.exec(title)
  if (!m || !m[1] || !m[2]) return null
  return `${m[1].toUpperCase()}${m[2].padStart(2, "0")}`
}

export function genreOf(code: string): Genre {
  const forced = GENRE_OVERRIDES[code]
  if (forced) return forced
  const letter = code.charAt(0)
  return letter === "H" ? "homme" : letter === "M" ? "mixte" : "femme"
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

/** « F21 · Parfum gourmand floral pour femme ». */
export function publicTitle(code: string): string {
  const family = FAMILY[code]
  const genre = genreOf(code)
  const target = genre === "mixte" ? "mixte" : `pour ${genre}`
  return family ? `${code} · Parfum ${family} ${target}` : `${code} · Parfum ${target}`
}

/** « f21-parfum-gourmand-floral-femme ». */
export function publicSlug(code: string): string {
  const family = FAMILY[code]
  return [code.toLowerCase(), "parfum", family ? slugify(family) : null, genreOf(code)].filter(Boolean).join("-")
}

/** Titre à afficher pour un titre Shopify quelconque (panier compris). */
export function displayTitleFor(rawTitle: string): string {
  const code = codeOf(rawTitle)
  return code ? publicTitle(code) : rawTitle
}
