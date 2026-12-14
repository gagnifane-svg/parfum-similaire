"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { OFFER_END_LABEL, OFFER_LABEL, isOfferActive } from "@/lib/offer"

/** Bandeau d'annonce de l'offre de Noël, masqué automatiquement après la fin. */
export function OfferBanner() {
  const [active, setActive] = useState(true)
  useEffect(() => {
    setActive(isOfferActive())
  }, [])
  if (!active) return null
  return (
    <Link
      href="/produits"
      className="block bg-[#3A2230] px-4 py-2 text-center text-[12px] font-medium tracking-wide text-white transition hover:bg-[#4A2C3D] sm:text-[13px]"
    >
      Offre de Noël : {OFFER_LABEL} {OFFER_END_LABEL}
      <span className="hidden sm:inline"> — le moins cher des trois est offert</span>
    </Link>
  )
}
