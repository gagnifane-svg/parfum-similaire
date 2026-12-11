"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Loader2, RotateCcw, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import { AMBIANCES, type Ambiance } from "@/lib/ambiance"
import type { ShowcaseItem } from "@/lib/showcase"
import type { Category } from "@/lib/category"
import { Decor } from "@/components/decor"
import { EMAIL_CAPTURE_OPEN_EVENT } from "@/components/email-capture-popup"

/**
 * Quiz « Trouve ton parfum » : trois questions (pour qui, le moment, l'attitude),
 * puis trois suggestions tirées du catalogue réel. Aucun nom de marque ni de personne :
 * on ne parle que de moments et d'attitudes.
 */

type Weights = Partial<Record<Ambiance, number>>
type Option<T> = { label: string; hint?: string; value: T }

const WHO: Option<Category | "tous">[] = [
  { label: "Pour elle", value: "femme" },
  { label: "Pour lui", value: "homme" },
  { label: "Mixte", hint: "À partager, ou sans étiquette", value: "mixte" },
  { label: "Peu importe", hint: "Toute la collection", value: "tous" },
]

const MOMENT: Option<Weights>[] = [
  { label: "Une journée de travail", hint: "Net, présent sans s'imposer", value: { fraiche: 3, boisee: 2, florale: 1 } },
  { label: "Une soirée", hint: "Une présence qui marque", value: { ambree: 3, gourmande: 2, boisee: 1 } },
  { label: "Un week-end au grand air", hint: "Léger, vivifiant", value: { fraiche: 3, florale: 2, boisee: 1 } },
  { label: "Un rendez-vous", hint: "Proche, enveloppant", value: { florale: 3, gourmande: 2, ambree: 2 } },
  { label: "Un moment cocon", hint: "Doux, rassurant", value: { gourmande: 3, ambree: 2, florale: 1 } },
]

const ATTITUDE: Option<Weights>[] = [
  { label: "Discrète", hint: "Un sillage près de la peau", value: { fraiche: 2, florale: 2 } },
  { label: "Affirmée", hint: "Une signature assumée", value: { boisee: 3, ambree: 2 } },
  { label: "Solaire", hint: "Lumineuse, pleine d'allant", value: { florale: 2, fraiche: 2, gourmande: 1 } },
  { label: "Mystérieuse", hint: "Profonde, tout en clair-obscur", value: { ambree: 3, boisee: 2 } },
  { label: "Gourmande", hint: "Douce, tout en rondeur", value: { gourmande: 4 } },
]

const STEPS = ["Pour qui ?", "Pour quel moment ?", "Quelle attitude ?"] as const

function pick(items: ShowcaseItem[], who: Category | "tous", weights: Weights[]): ShowcaseItem[] {
  const total: Record<Ambiance, number> = { florale: 0, fraiche: 0, boisee: 0, ambree: 0, gourmande: 0 }
  for (const w of weights) {
    for (const key of Object.keys(w) as Ambiance[]) total[key] += w[key] ?? 0
  }
  // `items` arrive déjà classé (meilleures ventes d'abord) : l'ordre sert de départage.
  const pool = items.filter((item) => item.available && (who === "tous" || item.category === who))
  const ranked = pool
    .map((item, index) => ({ item, score: total[item.ambiance], index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
  return ranked.slice(0, 3).map((r) => r.item)
}

export function Quiz({ items, newsletterEnabled }: { items: ShowcaseItem[]; newsletterEnabled: boolean }) {
  const [step, setStep] = useState(0)
  const [who, setWho] = useState<Category | "tous">("tous")
  const [weights, setWeights] = useState<Weights[]>([])
  const [pendingId, setPendingId] = useState<string | null>(null)
  const { addLine } = useCart()

  const results = useMemo(
    () => (step === 3 ? pick(items, who, weights) : []),
    [step, items, who, weights]
  )

  function restart() {
    setStep(0)
    setWho("tous")
    setWeights([])
  }

  function back() {
    if (step === 0) return
    if (step >= 2) setWeights((w) => w.slice(0, step - 2))
    setStep((s) => s - 1)
  }

  async function add(item: ShowcaseItem) {
    if (!item.variantId || pendingId) return
    setPendingId(item.handle)
    try {
      await addLine(item.variantId, 1)
    } finally {
      setPendingId(null)
    }
  }

  const optionClass =
    "flex min-h-[60px] w-full flex-col items-start justify-center rounded-2xl border border-[#3A2230]/15 bg-white/70 px-5 py-3 text-left transition hover:border-[#C76B86] hover:bg-white focus-visible:border-[#C76B86]"

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      {/* Progression */}
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[#3A2230]/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={3}
        aria-valuenow={step}
        aria-label="Avancement du quiz"
      >
        <span
          className="block h-full rounded-full bg-[#C76B86] transition-[width] duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {step < 3 ? (
        <div className="flex flex-col gap-5" aria-live="polite">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C76B86]">
              Question {step + 1} sur 3
            </p>
            {step > 0 && (
              <button
                type="button"
                onClick={back}
                className="inline-flex items-center gap-1 text-sm text-[#3A2230]/70 hover:text-[#3A2230]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour
              </button>
            )}
          </div>
          <h2 className="font-serif text-3xl font-medium text-[#3A2230]">{STEPS[step]}</h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {step === 0 &&
              WHO.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className={optionClass}
                  onClick={() => {
                    setWho(option.value)
                    setStep(1)
                  }}
                >
                  <span className="font-semibold text-[#3A2230]">{option.label}</span>
                  {option.hint && <span className="text-sm text-[#3A2230]/65">{option.hint}</span>}
                </button>
              ))}
            {step > 0 &&
              (step === 1 ? MOMENT : ATTITUDE).map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className={optionClass}
                  onClick={() => {
                    setWeights((w) => [...w.slice(0, step - 1), option.value])
                    setStep(step + 1)
                  }}
                >
                  <span className="font-semibold text-[#3A2230]">{option.label}</span>
                  {option.hint && <span className="text-sm text-[#3A2230]/65">{option.hint}</span>}
                </button>
              ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5" aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C76B86]">Votre sélection</p>
          <h2 className="font-serif text-3xl font-medium text-[#3A2230]">
            {results.length > 0 ? "Trois parfums qui vous ressemblent" : "Aucun parfum disponible pour ces réponses"}
          </h2>

          <ul className="flex flex-col gap-4">
            {results.map((item, index) => {
              const info = AMBIANCES[item.ambiance]
              const pending = pendingId === item.handle
              return (
                <li
                  key={item.handle}
                  className="relative isolate overflow-hidden rounded-3xl border border-white/60 p-4 sm:p-5"
                  style={{ background: `linear-gradient(150deg, ${info.from}, ${info.to})` }}
                >
                  {index === 0 && <Decor kind={info.decor} count={8} />}
                  <div className="relative flex items-center gap-4">
                    <Link
                      href={`/produit/${item.handle}`}
                      className="relative block h-24 w-24 shrink-0 sm:h-28 sm:w-28"
                      aria-label={`Voir la fiche ${item.title}`}
                    >
                      {item.image && (
                        <Image
                          src={item.image.url}
                          alt={item.image.alt}
                          fill
                          sizes="112px"
                          className="bottle-cutout scale-125 object-contain"
                        />
                      )}
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      {index === 0 && (
                        <span className="self-start rounded-full bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#3A2230]">
                          Notre premier choix
                        </span>
                      )}
                      <p className="font-serif text-xl font-medium leading-tight text-[#3A2230]">
                        {item.code ?? "Parfum"}
                        {item.name && (
                          <span className="block text-sm font-normal italic text-[#3A2230]/80">
                            similaire à {item.name}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-[#3A2230]/75">
                        Ambiance {info.label.toLowerCase()} · dès{" "}
                        <span className="font-semibold">
                          {formatPriceClient(item.price.amount, item.price.currencyCode)}
                        </span>
                      </p>
                      <div className="mt-1 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => void add(item)}
                          disabled={pending}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#3A2230] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                        >
                          {pending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          Ajouter
                        </button>
                        <Link
                          href={`/produit/${item.handle}`}
                          className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#3A2230]/35 px-4 py-2 text-xs font-semibold text-[#3A2230] transition hover:bg-white/50"
                        >
                          Voir la fiche
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {newsletterEnabled && (
            <div className="rounded-3xl border border-dashed border-[#C76B86] bg-[#FDEFF4] p-5 text-center">
              <p className="font-serif text-xl font-medium text-[#3A2230]">−10 % sur votre première commande</p>
              <p className="mt-1 text-sm text-[#3A2230]/70">Recevez votre code par e-mail.</p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(EMAIL_CAPTURE_OPEN_EVENT))}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#C76B86] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Je reçois mon code
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A2230]/75 hover:text-[#3A2230]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Recommencer
            </button>
            <Link href="/produits" className="text-sm font-medium text-[#C76B86] hover:underline">
              Voir toute la collection →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
