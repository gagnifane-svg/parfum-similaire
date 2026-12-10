"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Loader2, ShoppingBag } from "lucide-react"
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
 */
export function HeroCarousel({ items }: { items: ShowcaseItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const { addLine } = useCart()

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
    <section aria-roledescription="carrousel" aria-label="Nos meilleures ventes" className="relative">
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
                  className="relative mx-auto block h-44 w-44 sm:h-80 sm:w-80"
                >
                  {item.image && (
                    <Image
                      src={item.image.url}
                      alt={item.image.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 256px, 320px"
                      className="bottle-float bottle-cutout scale-125 object-contain"
                    />
                  )}
                </Link>

                <div className="flex flex-col items-start gap-3">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#3A2230]/70 sm:text-xs">
                    Meilleures ventes · Ambiance {info.label.toLowerCase()}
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
                      {item.available ? "Ajouter au panier" : "Épuisé"}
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
