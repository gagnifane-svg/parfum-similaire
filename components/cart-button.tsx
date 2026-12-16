"use client"

import { ShoppingBag } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

export function CartButton() {
  const { totalQuantity, setOpen } = useCart()
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Ouvrir le panier (${totalQuantity} article${totalQuantity > 1 ? "s" : ""})`}
      className="relative ml-1 inline-flex shrink-0 items-center gap-2 rounded-full border border-[#3A2230]/15 bg-white/60 px-3 py-2 sm:px-4 text-sm font-medium text-[#3A2230] backdrop-blur transition hover:bg-white/80"
    >
      <ShoppingBag className="h-4 w-4" />
      <span className="hidden sm:inline">Panier</span>
      {totalQuantity > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#B3204B] text-[11px] font-bold text-white">
          {totalQuantity}
        </span>
      )}
    </button>
  )
}
