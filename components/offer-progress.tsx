"use client"

import { Gift } from "lucide-react"

/**
 * Barre « 3ᵉ parfum offert » du panier : trois cases, une par parfum.
 * Purement dérivée du nombre d'articles ; la remise elle-même est appliquée
 * par Shopify.
 */
export function OfferProgress({ quantity, onAdd }: { quantity: number; onAdd: () => void }) {
  if (quantity <= 0) return null
  const rest = quantity % 3
  const filled = rest === 0 ? 3 : rest
  const unlocked = rest === 0

  const message = unlocked
    ? "Votre 3ᵉ parfum est offert"
    : rest === 2
      ? "Ajoutez un parfum : il vous est offert"
      : "Ajoutez 2 parfums : vous n’en payez qu’un"

  return (
    <div className="border-b border-[#B3204B]/15 bg-[#B3204B]/[0.07] px-5 py-3">
      <p className="flex items-center gap-2 text-sm font-bold text-[#B3204B]" aria-live="polite">
        <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
        {message}
      </p>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
              step <= filled ? "bg-[#B3204B]" : "bg-white"
            }`}
          />
        ))}
      </div>
      {!unlocked && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-2 text-xs font-semibold text-[#3A2230] underline underline-offset-2"
        >
          {rest === 2 ? "Choisir mon parfum offert" : "Choisir mes parfums"}
        </button>
      )}
    </div>
  )
}
