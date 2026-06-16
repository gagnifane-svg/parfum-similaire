"use client"

import { Truck, Check } from "lucide-react"
import { formatPriceClient } from "@/lib/format"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping"

/**
 * Barre de progression « Plus que X € pour la livraison offerte ».
 *
 * Pourquoi (conversion) : matérialiser l'écart jusqu'au seuil de port offert
 * pousse à ajouter un 2ᵉ article → fait monter le panier moyen (22 € → 30 €+).
 * Le calcul est purement dérivé du sous-total Shopify, donc temps réel à chaque
 * mutation de panier, sans état local ni risque de désync.
 */
export function FreeShippingBar({
  subtotal,
  currencyCode,
  className = "",
}: {
  /** Sous-total numérique du panier (montant produits, hors port). */
  subtotal: number
  currencyCode: string
  className?: string
}) {
  const reached = subtotal >= FREE_SHIPPING_THRESHOLD
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  // Borné à [0, 100] pour éviter tout débordement de la barre.
  const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  return (
    <div className={`rounded-2xl border border-[#3A2230]/10 bg-[#FDEFF4] px-4 py-3 ${className}`}>
      <p
        className="flex items-center gap-2 text-xs font-medium leading-snug text-[#3A2230]"
        // Annonce le franchissement du seuil aux lecteurs d'écran (le texte
        // change de "Plus que X €" à "Livraison offerte débloquée").
        aria-live="polite"
      >
        {reached ? (
          <>
            <Check className="h-4 w-4 shrink-0 text-[#C76B86]" strokeWidth={2} aria-hidden="true" />
            {/* Le seuil atteint est le meilleur moment pour relancer l'upsell :
                on prolonge l'effet "objectif" au lieu de le clore. */}
            <span>
              <strong className="font-bold">Livraison offerte débloquée</strong> — ajoutez un flacon,
              c&apos;est le moment.
            </span>
          </>
        ) : (
          <>
            <Truck className="h-4 w-4 shrink-0 text-[#C76B86]" strokeWidth={1.75} aria-hidden="true" />
            <span>
              Plus que{" "}
              <strong className="font-bold">
                {formatPriceClient(remaining.toFixed(2), currencyCode)}
              </strong>{" "}
              pour la <strong className="font-bold">livraison offerte</strong>
            </span>
          </>
        )}
      </p>

      <div
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={FREE_SHIPPING_THRESHOLD}
        aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
        aria-label="Progression vers la livraison offerte"
      >
        <div
          className="h-full rounded-full bg-[#C76B86] transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
