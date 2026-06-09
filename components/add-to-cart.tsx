"use client"

import { useState } from "react"
import { Loader2, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import type { ProductVariant } from "@/lib/shopify"

export function AddToCart({ variants }: { variants: ProductVariant[] }) {
  const { addLine, loading } = useCart()
  const firstAvailable = variants.find((v) => v.availableForSale) ?? variants[0]
  const [variantId, setVariantId] = useState<string>(firstAvailable?.id ?? "")
  const [quantity, setQuantity] = useState<number>(1)

  const selected = variants.find((v) => v.id === variantId) ?? firstAvailable
  const hasRealVariants = variants.length > 1 || (variants[0]?.title ?? "Default Title") !== "Default Title"
  const soldOut = !selected?.availableForSale

  if (!selected) {
    return <p className="text-sm text-[#3A2230]/60">Indisponible.</p>
  }

  return (
    <div className="flex flex-col gap-3">
      {hasRealVariants && (
        <label className="flex flex-col gap-1 text-sm text-[#3A2230]">
          <span className="font-medium">Format</span>
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
            className="rounded-lg border border-[#3A2230]/15 bg-white px-3 py-2 text-sm"
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.availableForSale}>
                {v.title}
                {v.availableForSale ? "" : " — épuisé"} ·{" "}
                {formatPriceClient(v.price.amount, v.price.currencyCode)}
              </option>
            ))}
          </select>
        </label>
      )}

      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full border border-[#3A2230]/15">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Diminuer la quantité"
            className="px-3 py-2 text-[#3A2230]/70 hover:text-[#3A2230]"
          >
            −
          </button>
          <span className="w-8 text-center text-sm font-medium text-[#3A2230]">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Augmenter la quantité"
            className="px-3 py-2 text-[#3A2230]/70 hover:text-[#3A2230]"
          >
            +
          </button>
        </div>

        <button
          type="button"
          disabled={loading || soldOut}
          onClick={() => void addLine(selected.id, quantity)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C76B86] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShoppingBag className="h-4 w-4" />
          )}
          {soldOut ? "Épuisé" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  )
}
