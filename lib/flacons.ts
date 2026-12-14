/**
 * Photos de flacon harmonisées.
 *
 * Quatorze références avaient encore la photo de l'ancien flacon. En attendant le
 * remplacement dans Shopify, le site affiche pour elles le visuel du flacon actuel
 * (fichiers dans public/flacons).
 */
const FLACON_OVERRIDES: Record<string, string> = {
  F19: "/flacons/F19.jpg",
  F20: "/flacons/F20.jpg",
  F47: "/flacons/F47.jpg",
  H09: "/flacons/H09.jpg",
  H17: "/flacons/H17.jpg",
  H27: "/flacons/H27.jpg",
  H30: "/flacons/H30.jpg",
  H32: "/flacons/H32.jpg",
  H33: "/flacons/H33.jpg",
  H34: "/flacons/H34.jpg",
  H38: "/flacons/H38.jpg",
  H39: "/flacons/H39.jpg",
  M18: "/flacons/M18.jpg",
  M25: "/flacons/M25.jpg",
}

export function flaconOverride(code: string | null): string | null {
  return (code ? FLACON_OVERRIDES[code] : undefined) ?? null
}
