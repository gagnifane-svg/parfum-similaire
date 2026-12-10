import type { DecorKind } from "@/lib/ambiance"

/**
 * Décor animé d'un parfum (pétales, gouttes, feuilles, poussière dorée, éclats).
 *
 * 100 % CSS : aucun script, aucune image à télécharger. Les particules sont de petits
 * SVG en ligne animés par transform uniquement (fluide sur mobile). Coupé
 * automatiquement pour les visiteurs qui ont demandé moins d'animations
 * (prefers-reduced-motion) et masqué aux lecteurs d'écran.
 */

const SHAPES: Record<DecorKind, { path: string; colors: string[]; rise?: boolean }> = {
  petales: {
    path: "M12 2C17 6 20 13 12 22C4 13 7 6 12 2Z",
    colors: ["#F4A7BE", "#F9C6D5", "#E88CAA"],
  },
  gouttes: {
    path: "M12 2C16 8 19 12 19 15a7 7 0 1 1-14 0c0-3 3-7 7-13Z",
    colors: ["#9ED3DF", "#C2E6EE", "#7FC1D0"],
  },
  feuilles: {
    path: "M3 21C3 10 10 3 21 3C21 14 14 21 3 21Z",
    colors: ["#B9A77C", "#A8B58B", "#C9A46C"],
  },
  poussiere: {
    path: "M12 6a6 6 0 1 0 0 12a6 6 0 0 0 0-12Z",
    colors: ["#E9C46A", "#F4DC9A", "#D9A441"],
    rise: true,
  },
  eclats: {
    path: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z",
    colors: ["#FFFFFF", "#F8C9B8", "#F4A98F"],
  },
}

// Positions et rythmes fixes (pas d'aléatoire : rendu identique serveur / navigateur).
const SEEDS = [
  { x: 6, s: 18, t: 11, d: 0, w: 26 },
  { x: 18, s: 12, t: 14, d: -5, w: -18 },
  { x: 29, s: 22, t: 12, d: -9, w: 30 },
  { x: 41, s: 14, t: 16, d: -2, w: -24 },
  { x: 53, s: 20, t: 13, d: -7, w: 20 },
  { x: 64, s: 11, t: 15, d: -11, w: -30 },
  { x: 75, s: 19, t: 12, d: -4, w: 24 },
  { x: 86, s: 15, t: 17, d: -13, w: -16 },
  { x: 94, s: 21, t: 14, d: -8, w: 18 },
  { x: 12, s: 13, t: 18, d: -15, w: 22 },
  { x: 47, s: 16, t: 19, d: -17, w: -20 },
  { x: 80, s: 12, t: 16, d: -1, w: 28 },
]

export function Decor({ kind, count = 12 }: { kind: DecorKind; count?: number }) {
  const shape = SHAPES[kind]
  return (
    <div className="decor" aria-hidden="true">
      {SEEDS.slice(0, count).map((seed, i) => (
        <span
          key={i}
          className={shape.rise ? "decor-p decor-p--rise" : "decor-p"}
          style={
            {
              "--x": `${seed.x}%`,
              "--s": `${seed.s}px`,
              "--t": `${seed.t}s`,
              "--d": `${seed.d}s`,
              "--w": `${seed.w}px`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 24" width="100%" height="100%">
            <path d={shape.path} fill={shape.colors[i % shape.colors.length]} />
          </svg>
        </span>
      ))}
    </div>
  )
}
