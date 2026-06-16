"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Volume2, VolumeX } from "lucide-react"
import type { CreatorVideo, OlfactoryFamily } from "@/lib/creator-videos"

// Repli poster art-dirigé par famille olfactive — dégradés clairs/chauds, fidèles
// à la charte premium. Affiché tant que la vidéo n'a pas démarré (ou en mode
// reduced-motion). Couleurs = ambiance, aucune donnée olfactive affirmée.
const FAMILY_GRADIENT: Record<OlfactoryFamily, string> = {
  Orientale: "from-[#F3D9C0] via-[#FBEFE6] to-[#E9C39B]",
  Boisée: "from-[#E7D7CB] via-[#FBF3EE] to-[#CBB6A6]",
  Florale: "from-[#FBD3E0] via-[#FFF5F9] to-[#F6B9CE]",
  Fraîche: "from-[#CFE6E4] via-[#F2FAFA] to-[#A9D2CE]",
  Gourmande: "from-[#EAD3C0] via-[#FBF0E8] to-[#D9B79B]",
  Hespéridée: "from-[#F5E6B8] via-[#FCF7E6] to-[#E7CF86]",
}

// Carte vidéo « Elles en parlent » — LECTURE EN CONTINU sans clic :
// la vidéo se lance toute seule, en boucle, SON COUPÉ (comme un témoignage qui se
// déroule), et le son reste activable d'un tap. Perf préservée : la balise n'est
// montée et chargée QU'À l'entrée dans le viewport (IntersectionObserver +
// preload="none"), elle se met en pause hors écran → pas d'impact LCP.
// Accessibilité : si prefers-reduced-motion, AUCUN autoplay → repli clic-pour-lire.
export function CreatorVideoCard({ video }: { video: CreatorVideo }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // mounted : la balise <video> est-elle rendue (≈ entrée viewport) ?
  const [mounted, setMounted] = useState(false)
  // started : une première frame est-elle peinte (on masque le repli) ?
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  // forcePlay : l'utilisateur a tapé « lire » dans le repli reduced-motion.
  const [forcePlay, setForcePlay] = useState(false)

  // Détecte la préférence reduced-motion (sans autoplay pour ces visiteurs).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const autoplay = !reducedMotion || forcePlay

  // Monte/lance la vidéo à l'entrée dans le viewport, la met en pause en sortie.
  useEffect(() => {
    if (!autoplay) return
    const el = containerRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMounted(true)
          videoRef.current?.play().catch(() => {
            /* autoplay refusé : le repli + bouton lecture prennent le relais */
          })
        } else {
          videoRef.current?.pause()
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [autoplay])

  function toggleSound() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function manualPlay() {
    setForcePlay(true)
    setMounted(true)
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {})
    })
  }

  return (
    <figure className="group flex h-full flex-col">
      <div
        ref={containerRef}
        className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-[#3A2230]/10 bg-[#FDEFF4] shadow-[0_10px_40px_-18px_rgba(150,80,110,0.35)]"
      >
        {/* Repli art-dirigé : visible avant la première frame (et tout le temps en
            reduced-motion non démarré). Aucune image manquante, LCP préservé. */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br transition-opacity duration-500 ${
            FAMILY_GRADIENT[video.family]
          } ${started ? "opacity-0" : "opacity-100"}`}
        >
          <span className="font-serif text-6xl font-medium text-white/80 drop-shadow-sm">
            {video.creator.charAt(0)}
          </span>
          <span className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[#3A2230]/55">
            {video.family}
          </span>
        </span>

        {mounted ? (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            autoPlay={autoplay}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setStarted(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            {video.subtitles ? (
              <track kind="subtitles" srcLang="fr" label="Français" src={video.subtitles} default />
            ) : null}
          </video>
        ) : null}

        {/* Repli reduced-motion : bouton lecture explicite (pas d'autoplay imposé). */}
        {reducedMotion && !forcePlay ? (
          <button
            type="button"
            onClick={manualPlay}
            aria-label={`Lire la vidéo — En collaboration avec ${video.creator}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white/85 text-[#C76B86] shadow-[0_8px_24px_-8px_rgba(150,80,110,0.5)] backdrop-blur-sm">
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </button>
        ) : null}

        {/* Voile bas pour la lisibilité de la mention collaboration. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#3A2230]/55 to-transparent"
        />

        {/* Bouton son — coupé par défaut, activable d'un tap. */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Activer le son" : "Couper le son"}
          aria-pressed={!muted}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/50"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {/* Mention discrète — COLLABORATION, jamais « avis client ». */}
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
          <span className="text-xs font-medium text-white">
            En collaboration · {video.creator}
          </span>
          {video.duration ? (
            <span className="rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-medium text-white/90">
              {video.duration}
            </span>
          ) : null}
        </span>
      </div>

      <figcaption className="mt-3 px-0.5">
        <p className="text-sm leading-snug text-[#3A2230]/80">{video.caption}</p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#C76B86]">{video.family}</p>
      </figcaption>
    </figure>
  )
}
