"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Loader2, Pause, Play, ShoppingBag, Star } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import { AMBIANCES } from "@/lib/ambiance"
import type { ShowcaseItem } from "@/lib/showcase"
import { Decor } from "@/components/decor"

/**
 * Carrousel d'accueil des meilleures ventes.
 *
 * Défilement horizontal NATIF (scroll-snap) : le balayage au doigt, le clavier et les
 * lecteurs d'écran fonctionnent sans script. Le script ne sert qu'aux flèches, aux
 * points et à savoir quelle diapositive est affichée.
 * Chaque parfum a sa couleur, son code en filigrane et son décor animé.
 *
 * Défilement automatique : une diapositive toutes les 5 s. Il s'arrête dès que la
 * souris survole le carrousel, qu'un élément y a le focus clavier, qu'on le touche,
 * que l'onglet est en arrière-plan, que le carrousel sort de l'écran ou que le visiteur
 * a demandé moins d'animations. Un bouton pause reste toujours disponible.
 */
const AUTOPLAY_MS = 5000
/** Après un geste au doigt, on laisse le visiteur tranquille un moment. */
const TOUCH_REST_MS = 9000
export function HeroCarousel({ items }: { items: ShowcaseItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const { addLine, open: cartOpen } = useCart()

  const sectionRef = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touchedAt, setTouchedAt] = useState(0)
  const [inView, setInView] = useState(true)
  const [userPaused, setUserPaused] = useState(false)

  // Diapositive visible : celle qui occupe plus de la moitié de la piste.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const slides = Array.from(track.children)
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(slides.indexOf(entry.target))
        }
      },
      { root: track, threshold: 0.6 }
    )
    slides.forEach((slide) => io.observe(slide))
    return () => io.disconnect()
  }, [items.length])

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const count = items.length
      const next = ((index % count) + count) % count
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : "smooth" })
    },
    [items.length]
  )

  // Le carrousel ne tourne que lorsqu'il est réellement à l'écran.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver((entries) => setInView(Boolean(entries[0]?.isIntersecting)), {
      threshold: 0.4,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const paused = hovered || focused || userPaused || cartOpen || pendingId !== null || !inView

  useEffect(() => {
    if (paused || items.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      if (Date.now() - touchedAt < TOUCH_REST_MS) return
      goTo(active + 1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, items.length, active, goTo, touchedAt])

  async function add(item: ShowcaseItem) {
    if (!item.variantId || pendingId) return
    setPendingId(item.handle)
    try {
      await addLine(item.variantId, 1)
    } finally {
      setPendingId(null)
    }
  }

  if (items.length === 0) return null

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carrousel"
      aria-label="Nos best-sellers"
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") setTouchedAt(Date.now())
      }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
      }}
    >
      <div
        ref={trackRef}
        className="carousel-track rounded-[2rem] border border-white/50 shadow-[0_20px_60px_-25px_rgba(58,34,48,0.35)]"
        tabIndex={0}
      >
        {items.map((item, index) => {
          const info = AMBIANCES[item.ambiance]
          const pending = pendingId === item.handle
          return (
            <article
              key={item.handle}
              aria-roledescription="diapositive"
              aria-label={`${index + 1} sur ${items.length}`}
              className="carousel-slide relative isolate overflow-hidden"
              style={{ background: `linear-gradient(160deg, ${info.from}, ${info.to})` }}
            >
              <Decor kind={info.decor} />

              {/* Badge bien visible : c'est l'argument n°1 de la diapositive. */}
              <p className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#3A2230] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_20px_-8px_rgba(58,34,48,0.6)] sm:left-8 sm:top-8 sm:px-4 sm:text-sm">
                <Star className="h-3.5 w-3.5 fill-[#F4DC9A] text-[#F4DC9A] sm:h-4 sm:w-4" aria-hidden="true" />
                Best-seller n°{index + 1}
              </p>

              {/* Code du parfum en filigrane, derrière le flacon. */}
              {item.code && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[5%] -z-10 select-none text-center font-serif text-[8.5rem] font-semibold leading-none tracking-tight opacity-45 sm:top-[8%] sm:text-[17rem] sm:opacity-55"
                  style={{ color: info.ghost }}
                >
                  {item.code}
                </span>
              )}

              <div className="relative grid min-h-[29rem] content-center gap-3 p-5 pb-7 sm:min-h-[30rem] sm:grid-cols-2 sm:items-center sm:gap-8 sm:p-12">
                <Link
                  href={`/produit/${item.handle}`}
                  aria-label={`Voir la fiche ${item.title}`}
                  className="group/bottle relative mx-auto block h-44 w-44 sm:h-80 sm:w-80"
                >
                  {item.image && (
                    <span className="absolute inset-0 block transition-transform duration-500 ease-out group-hover/bottle:scale-[1.18] group-focus-visible/bottle:scale-[1.18]">
                    <Image
                      src={item.image.url}
                      alt={item.image.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 256px, 320px"
                      className="bottle-float bottle-cutout scale-125 object-contain"
                    />
                    </span>
                  )}
                </Link>

                <div className="flex flex-col items-start gap-3">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#3A2230]/70 sm:text-xs">
                    Ambiance {info.label.toLowerCase()}
                  </p>
                  <h2 className="font-serif text-3xl font-medium leading-tight text-[#3A2230] sm:text-5xl">
                    {item.code ?? "Parfum"}
                    {item.name && (
                      <span className="mt-1 block text-lg font-normal italic text-[#3A2230]/80 sm:text-2xl">
                        similaire à {item.name}
                      </span>
                    )}
                  </h2>
                  <p className="max-w-sm text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">{info.moment}</p>
                  <p className="text-sm text-[#3A2230]/80">
                    dès{" "}
                    <span className="text-lg font-semibold text-[#3A2230]">
                      {formatPriceClient(item.price.amount, item.price.currencyCode)}
                    </span>
                  </p>
                  <div className="mt-1 flex w-full flex-wrap gap-2 sm:w-auto">
                    <button
                      type="button"
                      onClick={() => void add(item)}
                      disabled={!item.available || pending}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#3A2230] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-6"
                    >
                      {pending ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      )}
                      {item.available ? "Ajouter au panier" : "De retour bientôt"}
                    </button>
                    <Link
                      href={`/produit/${item.handle}`}
                      className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full border border-[#3A2230]/40 px-4 py-3 text-sm font-semibold text-[#3A2230] transition hover:bg-white/50 sm:px-6"
                    >
                      Voir la fiche
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Parfum précédent"
            className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#3A2230]/25 bg-white/70 text-[#3A2230] transition hover:bg-white sm:grid"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Parfum suivant"
            className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#3A2230]/25 bg-white/70 text-[#3A2230] transition hover:bg-white sm:grid"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="mt-3 flex items-center justify-center gap-1">
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? "Relancer le défilement automatique" : "Mettre le défilement en pause"}
              className="mr-1 grid h-8 w-8 place-items-center rounded-full text-[#3A2230]/55 transition hover:bg-white/60 hover:text-[#3A2230]"
            >
              {userPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
            {items.map((item, index) => (
              <button
                key={item.handle}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Afficher ${item.code ?? item.title}`}
                aria-current={index === active}
                className="grid h-8 w-6 place-items-center"
              >
                <span
                  className={
                    index === active
                      ? "h-2 w-5 rounded-full bg-[#C76B86] transition-all"
                      : "h-2 w-2 rounded-full bg-[#3A2230]/25 transition-all"
                  }
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
