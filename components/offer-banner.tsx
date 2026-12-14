"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { OFFER_END_LABEL, isOfferActive } from "@/lib/offer"
import { OfferCountdown } from "@/components/offer-countdown"

function Message() {
  return (
    <span className="flex shrink-0 items-center gap-10 pr-10">
      <span>🎁 2 parfums achetés = le 3ᵉ OFFERT</span>
      <span>{OFFER_END_LABEL}</span>
      <OfferCountdown prefix="Plus que" />
      <span>Livraison offerte dès 39 €</span>
      <span className="underline underline-offset-4">J&apos;en profite</span>
    </span>
  )
}

/** Bandeau défilant de l'offre de Noël, masqué automatiquement après la fin. */
export function OfferBanner() {
  const [active, setActive] = useState(true)
  useEffect(() => {
    setActive(isOfferActive())
  }, [])
  if (!active) return null
  return (
    <Link
      href="/produits"
      aria-label="Offre de Noël : 2 parfums achetés, le 3e offert jusqu'au 24 décembre. Voir la collection."
      className="offer-banner relative z-40 block overflow-hidden bg-[#B3204B] py-3.5 text-base font-bold text-white sm:py-4 sm:text-lg"
    >
      <span className="offer-marquee flex w-max whitespace-nowrap" aria-hidden="true">
        <Message />
        <Message />
        <Message />
        <Message />
      </span>
    </Link>
  )
}
