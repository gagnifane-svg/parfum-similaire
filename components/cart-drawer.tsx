"use client"

import Image from "next/image"
import { flaconOverride } from "@/lib/flacons"
import { codeOf, displayTitleFor } from "@/lib/identity"
import Link from "next/link"
import { X, Minus, Plus, Trash2, ShoppingBag, Loader2 } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatPriceClient } from "@/lib/format"
import { ReassuranceBar } from "@/components/reassurance-bar"
import { FreeShippingBar } from "@/components/free-shipping-bar"
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "@/lib/shipping"
import { OFFER_LABEL, isOfferActive } from "@/lib/offer"

export function CartDrawer() {
  const { cart, loading, open, setOpen, totalQuantity, updateLine, removeLine, checkout } = useCart()

  const lines = cart?.lines ?? []
  const subtotal = cart?.cost.subtotalAmount
  // Récap frais de port AVANT le clic checkout (pas de surprise = anti-abandon).
  const subtotalNum = subtotal ? Number.parseFloat(subtotal.amount) : 0
  const shippingFree = subtotalNum >= FREE_SHIPPING_THRESHOLD
  const estimatedTotal = shippingFree ? subtotalNum : subtotalNum + SHIPPING_COST
  // Offre « 2 achetés = 1 offert » : la remise est calculée par Shopify, le
  // panier ne fait que l'afficher (écart entre prix catalogue et sous-total).
  const fullPrice = lines.reduce(
    (sum, l) => sum + Number.parseFloat(l.merchandise.price.amount) * l.quantity,
    0
  )
  const offerSaving = Math.max(0, Math.round((fullPrice - subtotalNum) * 100) / 100)
  const offerActive = isOfferActive()
  const offerHint =
    offerActive && totalQuantity > 0
      ? totalQuantity % 3 === 2
        ? "Ajoutez un troisième parfum : il vous est offert."
        : totalQuantity % 3 === 1
          ? "Encore un parfum, et le troisième vous est offert."
          : null
      : null

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-[#3A2230]/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        role="dialog"
        aria-label="Panier"
        aria-modal="true"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#FFFBFD] shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#3A2230]/10 px-5 py-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#3A2230]">
            <ShoppingBag className="h-4 w-4" />
            Panier
            {totalQuantity > 0 && (
              <span className="ml-1 rounded-full bg-[#C76B86] px-2 py-0.5 text-xs font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fermer le panier"
            className="text-[#3A2230]/60 transition hover:text-[#3A2230]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#FFFBFD]/60">
            <Loader2 className="h-6 w-6 animate-spin text-[#C76B86]" />
          </div>
        )}

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="h-10 w-10 text-[#3A2230]/30" />
            <p className="text-sm text-[#3A2230]/60">Votre panier est vide.</p>
            <Link
              href="/produits"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#C76B86] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Découvrir la collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-4">
                {lines.map((line) => {
                  const { merchandise } = line
                  const fullLine = Number.parseFloat(merchandise.price.amount) * line.quantity
                  const paidLine = line.cost
                    ? Number.parseFloat(line.cost.totalAmount.amount)
                    : fullLine
                  const lineTotal = paidLine.toFixed(2)
                  const lineOffered = paidLine === 0 && fullLine > 0
                  const lineTitle = displayTitleFor(merchandise.product.title)
                  const lineCode = codeOf(merchandise.product.title)
                  // Adresse neutre : jamais le fichier d'origine de Shopify.
                  const localImg = flaconOverride(lineCode) ?? (lineCode ? `/flacon/${lineCode}` : null)
                  const img = localImg
                    ? { url: localImg, altText: lineTitle }
                    : merchandise.product.featuredImage

                  return (
                    <li key={line.id} className="flex gap-3 border-b border-[#3A2230]/10 pb-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-[#3A2230]/10 bg-white">
                        {img && (
                          <Image
                            src={img.url}
                            alt={lineTitle}
                            fill
                            className="object-contain p-1"
                            sizes="64px"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col gap-1">
                        <Link
                          href={`/produit/${merchandise.product.handle}`}
                          onClick={() => setOpen(false)}
                          className="text-sm font-semibold leading-tight text-[#3A2230] hover:underline"
                        >
                          {lineTitle}
                        </Link>
                        {merchandise.title !== "Default Title" && (
                          <p className="text-xs text-[#3A2230]/60">{merchandise.title}</p>
                        )}
                        <p className="text-xs text-[#3A2230]/60">
                          {formatPriceClient(merchandise.price.amount, merchandise.price.currencyCode)}{" "}
                          / unité
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void updateLine(line.id, line.quantity - 1)}
                            disabled={loading}
                            aria-label="Diminuer la quantité"
                            className="grid h-7 w-7 place-items-center rounded border border-[#3A2230]/15 transition hover:bg-[#F6B9CE]/30 disabled:opacity-40"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium text-[#3A2230]">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => void updateLine(line.id, line.quantity + 1)}
                            disabled={loading}
                            aria-label="Augmenter la quantité"
                            className="grid h-7 w-7 place-items-center rounded border border-[#3A2230]/15 transition hover:bg-[#F6B9CE]/30 disabled:opacity-40"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <span className="text-sm font-semibold text-[#3A2230]">
                          {lineOffered
                            ? "Offert"
                            : formatPriceClient(lineTotal, merchandise.price.currencyCode)}
                        </span>
                        <button
                          type="button"
                          onClick={() => void removeLine(line.id)}
                          disabled={loading}
                          aria-label="Retirer l'article"
                          className="text-[#3A2230]/50 transition hover:text-[#C76B86] disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="border-t border-[#3A2230]/10 px-5 py-4">
              {subtotal && (
                <FreeShippingBar
                  subtotal={subtotalNum}
                  currencyCode={subtotal.currencyCode}
                  className="mb-4"
                />
              )}

              <ReassuranceBar variant="compact" className="mb-4" />

              {offerHint && (
                <p className="mb-3 rounded-xl bg-[#C76B86]/10 px-3 py-2 text-center text-xs font-medium text-[#3A2230]">
                  {offerHint}
                </p>
              )}

              {subtotal && (
                <div className="space-y-1.5">
                  {offerSaving > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#3A2230]/60">{OFFER_LABEL}</span>
                      <span className="font-semibold text-[#C76B86]">
                        −{formatPriceClient(offerSaving.toFixed(2), subtotal.currencyCode)}
                      </span>
                    </div>
                  )}
                  {/* Sous-total = chiffre dominant. Le port est introduit avec sa
                      condition de gratuité pour expliquer la barre, sans dramatiser
                      le +4,90 €. */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#3A2230]/60">Sous-total</span>
                    <span className="text-lg font-bold text-[#3A2230]">
                      {formatPriceClient(subtotal.amount, subtotal.currencyCode)}
                    </span>
                  </div>
                  <div className="flex items-start justify-between text-sm">
                    <div className="flex flex-col">
                      <span className="text-[#3A2230]/60">Livraison</span>
                      {!shippingFree && (
                        <span className="text-[11px] leading-tight text-[#3A2230]/45">
                          Offerte dès{" "}
                          {formatPriceClient(
                            FREE_SHIPPING_THRESHOLD.toFixed(2),
                            subtotal.currencyCode
                          )}
                        </span>
                      )}
                    </div>
                    {shippingFree ? (
                      <span className="font-semibold text-[#C76B86]">Offerte</span>
                    ) : (
                      <span className="font-medium text-[#3A2230]">
                        {formatPriceClient(SHIPPING_COST.toFixed(2), subtotal.currencyCode)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#3A2230]/10 pt-1.5">
                    <span className="text-xs text-[#3A2230]/55">Total estimé</span>
                    <span className="text-sm font-semibold text-[#3A2230]/70">
                      {formatPriceClient(estimatedTotal.toFixed(2), subtotal.currencyCode)}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={checkout}
                disabled={loading || lines.length === 0}
                className="mt-4 w-full rounded-full bg-[#C76B86] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Chargement…" : "Commander →"}
              </button>
              <p className="mt-2 text-center text-xs text-[#3A2230]/50">
                TVA incluse · frais de port définitifs confirmés au paiement sécurisé Shopify
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
