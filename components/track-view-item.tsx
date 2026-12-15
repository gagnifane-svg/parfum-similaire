"use client"

import { useEffect } from "react"
import { CONSENT_CHANGE_EVENT, trackViewItem, type TrackItem } from "@/lib/tracking"

/** Envoie « vue produit » à GA4 et au pixel Meta (si le visiteur a accepté). */
export function TrackViewItem({ item }: { item: TrackItem }) {
  useEffect(() => {
    // Laisse le temps aux scripts de se charger s'ils viennent d'être acceptés.
    const send = () => setTimeout(() => trackViewItem(item), 800)
    const t = send()
    window.addEventListener(CONSENT_CHANGE_EVENT, send)
    return () => {
      clearTimeout(t)
      window.removeEventListener(CONSENT_CHANGE_EVENT, send)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id])
  return null
}
