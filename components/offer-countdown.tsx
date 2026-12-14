"use client"

import { useEffect, useState } from "react"
import { isOfferActive, offerTimeLeft } from "@/lib/offer"

const two = (n: number) => String(n).padStart(2, "0")

/**
 * Compte à rebours réel jusqu'à la fin de l'offre (24 décembre, 23 h 59).
 * Rien n'est affiché avant le premier calcul côté navigateur, ni après la fin.
 */
export function OfferCountdown({ className, prefix = "Fin de l'offre dans" }: { className?: string; prefix?: string }) {
  const [left, setLeft] = useState<ReturnType<typeof offerTimeLeft> | null>(null)
  useEffect(() => {
    const tick = () => setLeft(isOfferActive() ? offerTimeLeft() : null)
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  if (!left) return null
  return (
    <span className={className} suppressHydrationWarning>
      {prefix}{" "}
      <strong className="tabular-nums">
        {left.days > 0 ? `${left.days} j ` : ""}
        {two(left.hours)} h {two(left.minutes)} min {two(left.seconds)} s
      </strong>
    </span>
  )
}

/** N'affiche son contenu que tant que l'offre est en cours. */
export function WhileOffer({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(true)
  useEffect(() => setActive(isOfferActive()), [])
  return active ? <>{children}</> : null
}
