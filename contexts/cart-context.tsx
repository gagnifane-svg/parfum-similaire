"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import type { Cart } from "@/lib/shopify"
import { trackAddToCart, trackBeginCheckout } from "@/lib/tracking"
import { codeOf, displayTitleFor } from "@/lib/identity"
import { avecOrigine } from "@/lib/origine"
import {
  createCartAction,
  addLineAction,
  updateLineAction,
  removeLineAction,
  getCartAction,
} from "@/app/actions/cart"

const STORAGE_KEY = "ps_cart"
// Durée de vie locale du cartId. Au-delà, on repart sur un panier neuf sans
// même interroger Shopify (le panier serveur a de toute façon expiré).
const CART_TTL_MS = 1000 * 60 * 60 * 24 * 10 // 10 jours

type StoredCart = {
  id: string
  createdAt: number
}

function readStored(): StoredCart | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "id" in parsed &&
      "createdAt" in parsed &&
      typeof (parsed as StoredCart).id === "string" &&
      typeof (parsed as StoredCart).createdAt === "number"
    ) {
      return parsed as StoredCart
    }
    return null
  } catch {
    return null
  }
}

function writeStored(id: string): void {
  const payload: StoredCart = { id, createdAt: Date.now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

function clearStored(): void {
  localStorage.removeItem(STORAGE_KEY)
}

type CartContextValue = {
  cart: Cart | null
  loading: boolean
  ready: boolean
  open: boolean
  setOpen: (v: boolean) => void
  totalQuantity: number
  addLine: (variantId: string, quantity?: number) => Promise<void>
  updateLine: (lineId: string, quantity: number) => Promise<void>
  removeLine: (lineId: string) => Promise<void>
  checkout: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  // Garde la valeur courante du panier accessible dans des callbacks stables.
  const cartRef = useRef<Cart | null>(null)
  cartRef.current = cart

  // Au montage : restaurer le panier depuis localStorage (avec expiration).
  useEffect(() => {
    let cancelled = false
    async function init() {
      const stored = readStored()
      if (stored) {
        const expired = Date.now() - stored.createdAt > CART_TTL_MS
        if (expired) {
          clearStored()
        } else {
          const existing = await getCartAction(stored.id)
          if (!cancelled && existing) {
            setCart(existing)
          } else if (!cancelled) {
            // Panier expiré côté Shopify → on nettoie.
            clearStored()
          }
        }
      }
      if (!cancelled) setReady(true)
    }
    void init()
    return () => {
      cancelled = true
    }
  }, [])

  // Crée le panier paresseusement, au premier ajout seulement.
  const ensureCart = useCallback(async (): Promise<Cart | null> => {
    if (cartRef.current) return cartRef.current
    const fresh = await createCartAction()
    if (fresh) {
      writeStored(fresh.id)
      setCart(fresh)
    }
    return fresh
  }, [])

  const addLine = useCallback(
    async (variantId: string, quantity = 1) => {
      setLoading(true)
      try {
        const current = await ensureCart()
        if (!current) return
        const updated = await addLineAction(current.id, variantId, quantity)
        if (updated) {
          setCart(updated)
          setOpen(true)
          const line = updated.lines.find((l) => l.merchandise.id === variantId)
          if (line) {
            trackAddToCart({
              // Code et titre publics : aucun nom de parfum tiers n'est envoyé.
              id: codeOf(line.merchandise.product.title) ?? line.merchandise.id,
              name: displayTitleFor(line.merchandise.product.title),
              price: Number(line.merchandise.price.amount),
              quantity,
              variant: line.merchandise.title,
            })
          }
        }
      } finally {
        setLoading(false)
      }
    },
    [ensureCart]
  )

  const removeLine = useCallback(async (lineId: string) => {
    const current = cartRef.current
    if (!current) return
    setLoading(true)
    try {
      const updated = await removeLineAction(current.id, lineId)
      if (updated) setCart(updated)
    } finally {
      setLoading(false)
    }
  }, [])

  const updateLine = useCallback(
    async (lineId: string, quantity: number) => {
      const current = cartRef.current
      if (!current) return
      if (quantity <= 0) {
        await removeLine(lineId)
        return
      }
      setLoading(true)
      try {
        const updated = await updateLineAction(current.id, lineId, quantity)
        if (updated) setCart(updated)
      } finally {
        setLoading(false)
      }
    },
    [removeLine]
  )

  // Redirection unique et finale vers le checkout hébergé Shopify.
  const checkout = useCallback(() => {
    const current = cartRef.current
    const url = current?.checkoutUrl
    if (!current || !url) return
    trackBeginCheckout(
      Number(current.cost.totalAmount.amount),
      current.lines.map((l) => ({
        id: codeOf(l.merchandise.product.title) ?? l.merchandise.id,
        name: displayTitleFor(l.merchandise.product.title),
        price: Number(l.merchandise.price.amount),
        quantity: l.quantity,
        variant: l.merchandise.title,
      }))
    )
    window.location.href = avecOrigine(url)
  }, [])

  const totalQuantity = cart?.totalQuantity ?? 0

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      loading,
      ready,
      open,
      setOpen,
      totalQuantity,
      addLine,
      updateLine,
      removeLine,
      checkout,
    }),
    [cart, loading, ready, open, totalQuantity, addLine, updateLine, removeLine, checkout]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart doit être utilisé dans un <CartProvider>")
  return ctx
}
