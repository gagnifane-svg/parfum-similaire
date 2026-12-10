/**
 * Ambiance d'un parfum, déduite de SES PROPRES notes (tête / cœur / fond) telles
 * qu'elles figurent dans la fiche Shopify. Rien n'est inventé : on compte les notes
 * reconnues par famille, les notes de cœur et de fond pesant double.
 *
 * Sert uniquement à l'habillage (couleur, décor animé) et au quiz. Ce n'est pas une
 * classification officielle : à valider par le laboratoire, fiche par fiche si besoin.
 *
 * Module partagé client + serveur (aucune dépendance server-only).
 */

export type Ambiance = "florale" | "fraiche" | "boisee" | "ambree" | "gourmande"
export type DecorKind = "petales" | "gouttes" | "feuilles" | "poussiere" | "eclats"

export type AmbianceInfo = {
  label: string
  /** Moment / attitude — jamais de marque ni de personne. */
  moment: string
  decor: DecorKind
  /** Dégradé de fond (du plus clair au plus soutenu) et couleur du code en filigrane. */
  from: string
  to: string
  ghost: string
}

export const AMBIANCES: Record<Ambiance, AmbianceInfo> = {
  florale: {
    label: "Florale",
    moment: "Pour les matins lumineux et les rendez-vous en terrasse.",
    decor: "petales",
    from: "#FDEEF3",
    to: "#F6CBD9",
    ghost: "#EDB3C6",
  },
  fraiche: {
    label: "Fraîche",
    moment: "Pour les journées qui démarrent tôt et les week-ends au grand air.",
    decor: "gouttes",
    from: "#EAF6F7",
    to: "#C8E5EB",
    ghost: "#A6D3DC",
  },
  boisee: {
    label: "Boisée",
    moment: "Pour les présences calmes et les fins d'après-midi.",
    decor: "feuilles",
    from: "#F4ECE1",
    to: "#DFCDB6",
    ghost: "#CBB28F",
  },
  ambree: {
    label: "Ambrée",
    moment: "Pour les soirées qui s'étirent et les entrées remarquées.",
    decor: "poussiere",
    from: "#FBEFD9",
    to: "#EDCF9E",
    ghost: "#DDB675",
  },
  gourmande: {
    label: "Gourmande",
    moment: "Pour les moments cocon et les envies de douceur.",
    decor: "eclats",
    from: "#FDEDE5",
    to: "#F5CDBD",
    ghost: "#E9AD96",
  },
}

const KEYWORDS: Record<Ambiance, string[]> = {
  florale: [
    "rose", "jasmin", "pivoine", "iris", "tubereuse", "muguet", "violette", "fleur", "magnolia",
    "freesia", "ylang", "lys", "gardenia", "heliotrope", "neroli", "orchidee", "mimosa", "lilas", "geranium",
  ],
  fraiche: [
    "bergamote", "citron", "pamplemousse", "mandarine", "marine", "menthe", "aquatique", "lavande",
    "the vert", "pomme", "ozon", "yuzu", "gingembre", "verveine", "concombre", "orange", "tangerine",
    "melon", "galbanum", "sel",
  ],
  boisee: [
    "cedre", "santal", "vetiver", "patchouli", "oud", "bois", "cuir", "mousse de chene", "pin",
    "cypres", "gaiac", "papyrus", "bouleau", "tabac", "cachemire",
  ],
  ambree: [
    "ambre", "encens", "epice", "musc", "safran", "cannelle", "benjoin", "myrrhe", "poivre",
    "cardamome", "labdanum", "ambroxan", "opoponax", "girofle", "muscade", "resine",
  ],
  gourmande: [
    "vanille", "caramel", "praline", "chocolat", "cafe", "miel", "sucre", "amande", "cerise", "tonka",
    "framboise", "fraise", "peche", "noix de coco", "lait", "cacao", "guimauve", "marshmallow",
    "noisette", "cassis", "poire", "fruits rouges", "barbe a papa", "rhum", "prune", "abricot",
  ],
}

const ORDER: Ambiance[] = ["florale", "boisee", "gourmande", "ambree", "fraiche"]

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

const NOTES_RE = /tete\s*:([\s\S]*?)coeur\s*:([\s\S]*?)fond\s*:([\s\S]*)$/
const TITLE_RE = /parfum\s*-\s*([hfm])\s*(\d+)\s*\|\s*similaire\s*a\s*(.+)$/i

/** Ambiance par défaut quand la fiche ne détaille pas ses notes : selon la gamme. */
function fallback(title: string): Ambiance {
  const m = /parfum\s*-\s*([hfm])/i.exec(title)
  const letter = m?.[1]?.toLowerCase()
  if (letter === "h") return "boisee"
  if (letter === "m") return "ambree"
  return "florale"
}

export function getAmbiance(title: string, description: string): Ambiance {
  const match = NOTES_RE.exec(normalize(description))
  if (!match) return fallback(title)

  const parts: Array<[string, number]> = [
    [match[1] ?? "", 1],
    [match[2] ?? "", 2],
    [(match[3] ?? "").slice(0, 220), 2],
  ]
  const scores: Record<Ambiance, number> = { florale: 0, fraiche: 0, boisee: 0, ambree: 0, gourmande: 0 }
  for (const [text, weight] of parts) {
    for (const ambiance of ORDER) {
      for (const keyword of KEYWORDS[ambiance]) {
        if (new RegExp(`\\b${escapeRegExp(keyword)}`).test(text)) scores[ambiance] += weight
      }
    }
  }
  let best: Ambiance | null = null
  for (const ambiance of ORDER) {
    if (scores[ambiance] > 0 && (best === null || scores[ambiance] > scores[best])) best = ambiance
  }
  return best ?? fallback(title)
}

export type ParsedTitle = { code: string | null; name: string | null }

/** « Parfum - H14 | SIMILAIRE À Habit rouge » → { code: "H14", name: "Habit rouge" }. */
export function parseTitle(title: string): ParsedTitle {
  const m = TITLE_RE.exec(title.replace(/À/g, "A").replace(/à/g, "a"))
  if (!m) return { code: null, name: null }
  const letter = (m[1] ?? "").toUpperCase()
  const digits = (m[2] ?? "").padStart(2, "0")
  // Le nom est repris tel qu'il est écrit dans le titre d'origine (accents conservés).
  const idx = title.search(/similaire\s*[àa]\s*/i)
  const raw = idx >= 0 ? title.slice(idx).replace(/similaire\s*[àa]\s*/i, "").trim() : (m[3] ?? "").trim()
  return { code: `${letter}${digits}`, name: raw || null }
}
