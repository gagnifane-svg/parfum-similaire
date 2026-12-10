"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

// Bandeau cookies — composant TECHNIQUE conforme CNIL :
// - « Refuser » est aussi simple et visible qu'« Accepter » (deux boutons à égalité).
// - Rien n'est pré-coché ; aucun cookie de mesure/marketing n'est posé tant que le
//   visiteur n'a pas accepté (ici : aucun script tiers n'est chargé — à brancher par
//   le juriste/dev quand les outils réels seront définis).
// - Le choix est mémorisé dans localStorage (pas de cookie tiers pour ça).
// La courte notice ci-dessous est de l'information standard CNIL (pas du texte
// contractuel) ; la POLITIQUE cookies détaillée (/cookies) reste à valider par le juriste.

const CONSENT_KEY = "ps-cookie-consent" // "accepted" | "refused"
/** Événement déclenché par « Modifier mes préférences » (page /cookies) pour rouvrir le bandeau. */
export const COOKIE_REOPEN_EVENT = "ps-open-cookie-consent"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setVisible(true)
    } catch {
      /* localStorage indisponible : on n'affiche rien plutôt que de bloquer */
    }
    // Permet de revenir sur son choix à tout moment (retrait aussi simple — CNIL).
    const reopen = () => setVisible(true)
    window.addEventListener(COOKIE_REOPEN_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_REOPEN_EVENT, reopen)
  }, [])

  function decide(choice: "accepted" | "refused") {
    try {
      localStorage.setItem(CONSENT_KEY, choice)
    } catch {
      /* ignore */
    }
    setVisible(false)
    // NOTE: au passage à "accepted", déclencher ici le chargement des scripts de
    // mesure/marketing réellement utilisés (à définir avec le juriste).
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-[#3A2230]/10 bg-[#FFFBFD] p-3.5 shadow-[0_12px_40px_-12px_rgba(58,34,48,0.35)] sm:p-5"
    >
      {/* Mobile : notice courte (le détail est sur /cookies) pour ne pas masquer
          la moitié de l'écran à l'arrivée. Écran large : notice complète. */}
      <p className="text-[13px] leading-snug text-[#3A2230]/80 sm:text-sm sm:leading-relaxed">
        <span className="sm:hidden">
          Cookies nécessaires au site et, avec votre accord, mesure d&apos;audience.
        </span>
        <span className="hidden sm:inline">
          Nous utilisons des cookies nécessaires au fonctionnement du site et, avec votre accord,
          des cookies de mesure d&apos;audience et de personnalisation. Vous pouvez accepter ou
          refuser, et modifier votre choix à tout moment.
        </span>{" "}
        <Link href="/cookies" className="font-medium text-[#C76B86] hover:underline">
          En savoir plus
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:justify-end">
        {/* Deux actions à égalité (exigence CNIL) — même poids visuel. */}
        <button
          type="button"
          onClick={() => decide("refused")}
          className="rounded-full border border-[#3A2230]/20 px-5 py-2 text-sm font-semibold text-[#3A2230] transition hover:bg-[#3A2230]/[0.05]"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="rounded-full border border-[#3A2230]/20 px-5 py-2 text-sm font-semibold text-[#3A2230] transition hover:bg-[#3A2230]/[0.05]"
        >
          Accepter
        </button>
      </div>
    </div>
  )
}
