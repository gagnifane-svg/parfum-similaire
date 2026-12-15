"use client"

import { useEffect } from "react"
import { capterOrigine } from "@/lib/origine"

/** Note d'où vient le visiteur au premier affichage (voir lib/origine.ts). */
export function OrigineVisite() {
  useEffect(() => {
    capterOrigine()
  }, [])
  return null
}
