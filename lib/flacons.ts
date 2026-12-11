/**
 * Photos de flacon harmonisées.
 *
 * Quatorze références avaient encore la photo de l'ancien flacon. En attendant le
 * remplacement dans Shopify, le site affiche pour elles le visuel du flacon actuel
 * (fichiers dans public/flacons).
 */
const FLACON_OVERRIDES: Record<string, string> = {
  "parfum-inspire-a-her-de-narciso-rodriguez": "/flacons/F19.jpg",
  "parfum-inspire-a-dune": "/flacons/F20.jpg",
  "parfum-f47-similaire-a-manifesto-lelixir": "/flacons/F47.jpg",
  "parfum-inspire-a-fuel-de-diesel": "/flacons/H09.jpg",
  "parfum-h17-similaire-a-nouveau-monde": "/flacons/H17.jpg",
  "parfum-h27-similaire-a-pour-homme": "/flacons/H27.jpg",
  "parfum-h30-similaire-a-ultra-male": "/flacons/H30.jpg",
  "parfum-h32-similaire-a-pegasus": "/flacons/H32.jpg",
  "parfum-h33-similaire-a-a-men": "/flacons/H33.jpg",
  "parfum-h34-similaire-a-legend": "/flacons/H34.jpg",
  "parfum-h38-similaire-a-black-xs": "/flacons/H38.jpg",
  "parfum-h39-similaire-a-man": "/flacons/H39.jpg",
  "parfum-m18-similaire-a-cuir-beluga": "/flacons/M18.jpg",
  "parfum-m25-similaire-a-vanille-fatale": "/flacons/M25.jpg",
}

export function flaconOverride(handle: string): string | null {
  return FLACON_OVERRIDES[handle] ?? null
}
