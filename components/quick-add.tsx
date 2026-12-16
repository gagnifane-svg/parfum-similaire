"use client"

import { useState } from "react"
import { Check, Loader2 } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"

export type QuickAddVariant = {
  id: string
  title: string
  amount: string
  currencyCode: string
  available: boolean
}

/** « 30ml » → « 30 ml » (affichage seulement). */
function formatLabel(title: string) {
  return title.replace(/(\d)\s*ml/i, "$1 ml")
}

/**
 * Achat direct depuis une carte de la collection : choix du format (30, 50,
 * 100 ml) puis ajout au panier sans passer par la fiche. Le panier s'ouvre
 * ensuite tout seul (comportement du contexte panier).
 */
export function QuickAdd({ variants, label }: { variants: QuickAddVariant[]; label: string }) {
  const { addLine } = useCart()
  const firstAvailable = variants.find((v) => v.available) ?? variants[0]
  const [variantId, setVariantId] = useState(firstAvailable?.id ?? "")
  const [state, setState] = useState<"idle" | "adding" | "done">("idle")
  const selected = variants.find((v) => v.id === variantId) ?? firstAvailable
  const showFormats = variants.length > 1

  if (!selected) return null
  const chosen = selected

  async function add() {
    if (state === "adding") return
    setState("adding")
    try {
      await addLine(chosen.id, 1)
      setState("done")
      window.setTimeout(() => setState("idle"), 1800)
    } catch {
      setState("idle")
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {showFormats && (
        <div role="radiogroup" aria-label={`Format de ${label}`} className="flex gap-1">
          {variants.map((v) => {
            const active = v.id === selected.id
            return (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={!v.available}
                onClick={() => setVariantId(v.id)}
                className={`min-h-[36px] flex-1 whitespace-nowrap rounded-lg border px-1 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-35 ${
                  active
                    ? "border-[#3A2230] bg-[#3A2230] text-white"
                    : "border-[#3A2230]/20 bg-white text-[#3A2230] hover:border-[#3A2230]/50"
                }`}
              >
                {formatLabel(v.title)}
              </button>
            )
          })}
        </div>
      )}
      <button
        type="button"
        onClick={() => void add()}
        disabled={state === "adding"}
        aria-label={`Ajouter ${label}${showFormats ? ` ${formatLabel(selected.title)}` : ""} au panier`}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B3204B] px-3 text-sm font-semibold text-white transition hover:bg-[#961A3E] disabled:opacity-70"
      >
        {state === "adding" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {state === "done" && <Check className="h-4 w-4" aria-hidden="true" />}
        {state === "done"
          ? "Ajouté"
          : `Ajouter · ${formatPriceClient(selected.amount, selected.currencyCode)}`}
      </button>
    </div>
  )
}
