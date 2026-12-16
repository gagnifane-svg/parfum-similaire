"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2, ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import type { ProductVariant } from "@/lib/shopify"
import { RestockNotice } from "@/components/restock-notice"

export function AddToCart({ variants }: { variants: ProductVariant[] }) {
  const { addLine, loading, open } = useCart()
  const firstAvailable = variants.find((v) => v.availableForSale) ?? variants[0]
  const [variantId, setVariantId] = useState<string>(firstAvailable?.id ?? "")
  const [quantity, setQuantity] = useState<number>(1)

  // Sticky mobile : ne s'affiche QUE lorsque le CTA principal est sorti du champ
  // de vision (sinon doublon visuel). Observé via IntersectionObserver.
  const ctaRef = useRef<HTMLButtonElement>(null)
  const [showSticky, setShowSticky] = useState(false)
  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setShowSticky(!entry.isIntersecting)
      },
      { threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const selected = variants.find((v) => v.id === variantId) ?? firstAvailable
  const hasRealVariants = variants.length > 1 || (variants[0]?.title ?? "Default Title") !== "Default Title"
  const soldOut = !selected?.availableForSale

  // Aucun format disponible : on propose d'être prévenu du retour en stock.
  if (!selected || !variants.some((v) => v.availableForSale)) {
    return <RestockNotice />
  }

  return (
    <>
    <div className="flex flex-col gap-3">
      {hasRealVariants && (
        <div className="flex flex-col gap-2 text-sm text-[#3A2230]">
          <span className="font-medium">Format</span>
          <div role="radiogroup" aria-label="Format" className="grid grid-cols-3 gap-2">
            {variants.map((v) => {
              const active = v.id === selected.id
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={!v.availableForSale}
                  onClick={() => setVariantId(v.id)}
                  className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-2 py-2 transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    active
                      ? "border-[#3A2230] bg-[#3A2230] text-white"
                      : "border-[#3A2230]/20 bg-white text-[#3A2230] hover:border-[#3A2230]/50"
                  }`}
                >
                  <span className="text-sm font-semibold">{v.title.replace(/(\d)\s*ml/i, "$1 ml")}</span>
                  <span className={`text-xs ${active ? "text-white/80" : "text-[#3A2230]/60"}`}>
                    {v.availableForSale
                      ? formatPriceClient(v.price.amount, v.price.currencyCode)
                      : "De retour bientôt"}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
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
          ref={ctaRef}
          type="button"
          disabled={loading || soldOut}
          onClick={() => void addLine(selected.id, quantity)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#B3204B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#961A3E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ShoppingBag className="h-4 w-4" />
          )}
          {soldOut
            ? "De retour bientôt"
            : `Ajouter · ${formatPriceClient(selected.price.amount, selected.price.currencyCode)}`}
        </button>
      </div>
    </div>

      {/* Barre fixe mobile — partage selected / quantity / soldOut / loading avec
          le bloc ci-dessus : aucun risque de prix ou variante désynchronisés.
          Masquée quand le drawer est ouvert pour ne pas se superposer. */}
      {showSticky && !open && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#3A2230]/10 bg-[#FFFBFD]/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(58,34,48,0.08)] backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-3">
            <div className="flex flex-col leading-tight">
              {selected.title !== "Default Title" && (
                <span className="text-[11px] text-[#3A2230]/55">{selected.title}</span>
              )}
              <span className="text-base font-bold text-[#3A2230]">
                {formatPriceClient(selected.price.amount, selected.price.currencyCode)}
              </span>
            </div>
            <button
              type="button"
              disabled={loading || soldOut}
              onClick={() => void addLine(selected.id, quantity)}
              aria-label={soldOut ? "Produit épuisé" : "Ajouter au panier"}
              className="ml-auto inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#B3204B] px-6 text-sm font-semibold text-white transition hover:bg-[#961A3E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShoppingBag className="h-4 w-4" />
              )}
              {soldOut ? "De retour bientôt" : "Ajouter au panier"}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
