"use client"

import { useState } from "react"
import { Check, Loader2, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

/**
 * Achat direct depuis une carte de la collection : ajoute le premier format
 * disponible sans passer par la fiche. Le panier s'ouvre ensuite tout seul
 * (comportement du contexte panier), ce qui montre l'offre en cours.
 */
export function QuickAdd({
  variantId,
  format,
  label,
}: {
  variantId: string
  /** Format ajouté (ex. « 30ml »), affiché pour qu'il n'y ait pas de surprise. */
  format: string | null
  /** Nom du parfum, pour les lecteurs d'écran. */
  label: string
}) {
  const { addLine } = useCart()
  const [state, setState] = useState<"idle" | "adding" | "done">("idle")

  async function add() {
    if (state === "adding") return
    setState("adding")
    try {
      await addLine(variantId, 1)
      setState("done")
      window.setTimeout(() => setState("idle"), 1800)
    } catch {
      setState("idle")
    }
  }

  return (
    <button
      type="button"
      onClick={() => void add()}
      disabled={state === "adding"}
      aria-label={`Ajouter ${label} au panier`}
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B3204B] px-3 text-sm font-semibold text-white transition hover:bg-[#961A3E] disabled:opacity-70"
    >
      {state === "adding" ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : state === "done" ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <ShoppingBag className="hidden h-4 w-4 sm:block" aria-hidden="true" />
      )}
      {state === "done" ? "Ajouté" : format ? `Ajouter · ${format}` : "Ajouter au panier"}
    </button>
  )
}
