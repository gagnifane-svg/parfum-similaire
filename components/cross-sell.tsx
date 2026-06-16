"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Loader2, Plus } from "lucide-react"
import type { Product } from "@/lib/shopify"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping"

/**
 * Cross-sell « Complétez votre coffret ».
 *
 * Pourquoi (conversion) : pousser un 2ᵉ flacon est le levier direct du panier
 * moyen (22 € → 30 €+). Ajout DIRECT au drawer (pas de changement de page) pour
 * ne pas casser l'élan, et accroche sur le seuil 39 € (connectée à la barre de
 * progression du panier) pour transformer l'ajout en « débloquer la livraison ».
 *
 * La sélection (pertinence) est calculée côté serveur (lib/recommendations.ts) ;
 * ici on ne gère que l'ajout au panier.
 */
export function CrossSell({ products }: { products: Product[] }) {
  const { addLine, cart, loading } = useCart()
  const [addingId, setAddingId] = useState<string | null>(null)

  if (products.length === 0) return null

  // Accroche dynamique sur la livraison offerte : si le panier existe et reste
  // sous le seuil, on chiffre le « reste à atteindre » ; sinon message générique.
  const subtotal = cart ? Number.parseFloat(cart.cost.subtotalAmount.amount) : 0
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal
  const hook =
    cart && remaining > 0
      ? `Ajoutez-en un : plus que ${formatPriceClient(
          remaining.toFixed(2),
          cart.cost.subtotalAmount.currencyCode
        )} pour la livraison offerte.`
      : `Livraison offerte dès ${FREE_SHIPPING_THRESHOLD} € — complétez votre rituel.`

  async function handleAdd(product: Product) {
    const variant = product.variants.find((v) => v.availableForSale) ?? product.variants[0]
    if (!variant) return
    setAddingId(product.id)
    try {
      await addLine(variant.id, 1)
    } finally {
      setAddingId(null)
    }
  }

  return (
    <section aria-labelledby="cross-sell-title" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="cross-sell-title" className="font-serif text-xl font-medium text-[#3A2230]">
          Complétez votre coffret
        </h2>
        <p className="text-sm text-[#C76B86]">{hook}</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {products.map((product) => {
          const price = product.priceRange.minVariantPrice
          const img = product.featuredImage
          const isAdding = addingId === product.id
          return (
            <li
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#3A2230]/10 bg-[#FFFBFD]"
            >
              <Link href={`/produit/${product.handle}`} className="relative aspect-square bg-[#FDEFF4]">
                {img && (
                  <Image
                    src={img.url}
                    alt={img.altText ?? product.title}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                )}
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-3">
                <Link
                  href={`/produit/${product.handle}`}
                  className="line-clamp-2 text-xs font-semibold leading-snug text-[#3A2230] hover:underline"
                >
                  {product.title}
                </Link>
                <span className="mt-auto text-sm font-bold text-[#3A2230]">
                  {formatPriceClient(price.amount, price.currencyCode)}
                </span>
                <button
                  type="button"
                  onClick={() => void handleAdd(product)}
                  disabled={loading}
                  aria-label={`Ajouter ${product.title} au panier`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#C76B86] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isAdding ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                  Ajouter
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
