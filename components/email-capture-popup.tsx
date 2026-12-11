"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { X, Loader2, Check, Gift } from "lucide-react"
import { subscribeEmailAction } from "@/app/actions/newsletter"

/**
 * Pop-up de capture email avec offre -10 %.
 *
 * Pourquoi (conversion) : 98 % des visiteurs repartent sans acheter ; capturer
 * l'email permet de les rattraper (bienvenue + panier abandonné, la fuite n°1).
 *
 * Garde-fous demandés :
 *  - RGPD : opt-in EXPLICITE (case non pré-cochée) + lien politique de confidentialité.
 *    L'adresse est enregistrée comme cliente Shopify avec consentement (cf. lib/shopify.ts).
 *  - Non agressif : exit-intent desktop / 30 s OU 60 % scroll mobile, UNE seule fois
 *    (localStorage), et jamais tant que le bandeau cookies est encore à l'écran
 *    (deux fenêtres superposées à l'arrivée font fuir sur mobile).
 *  - Non bloquant SEO : composant client rendu après hydratation, absent du HTML
 *    initial (retourne null tant qu'il n'est pas déclenché) → aucun contenu masqué
 *    pour Google, aucun CLS (position fixed hors flux).
 */

const STORAGE_KEY = "ps_email_capture"
const MOBILE_DELAY_MS = 30_000
const SCROLL_TRIGGER_RATIO = 0.6
// Clé du bandeau cookies (cf. components/cookie-banner.tsx).
const COOKIE_CONSENT_KEY = "ps-cookie-consent"
const DISCOUNT_CODE = process.env.NEXT_PUBLIC_WELCOME_DISCOUNT_CODE ?? "BIENVENUE10"

/** Événement pour ouvrir le pop-up à la demande (ex. fin du quiz). */
export const EMAIL_CAPTURE_OPEN_EVENT = "ps-open-email-capture"

type Status = "idle" | "loading" | "success" | "error"

export function EmailCapturePopup({ enabled = true }: { enabled?: boolean }) {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const dialogRef = useRef<HTMLDivElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const shownRef = useRef(false)

  const markSeen = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "1")
    } catch {
      /* localStorage indispo (navigation privée) : on accepte le revoir, sans crash. */
    }
  }, [])

  const trigger = useCallback(() => {
    if (shownRef.current) return
    // Le visiteur n'a pas encore répondu au bandeau cookies : on attend.
    try {
      if (!localStorage.getItem(COOKIE_CONSENT_KEY)) return
    } catch {
      /* localStorage indispo : on laisse passer */
    }
    shownRef.current = true
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    markSeen() // « affiché une seule fois » : on mémorise même un simple refus.
  }, [markSeen])

  // Ouverture à la demande : ne tient compte ni du délai ni du « déjà vu ».
  useEffect(() => {
    if (!enabled) return
    const openNow = () => {
      shownRef.current = true
      setStatus("idle")
      setOpen(true)
    }
    window.addEventListener(EMAIL_CAPTURE_OPEN_EVENT, openNow)
    return () => window.removeEventListener(EMAIL_CAPTURE_OPEN_EVENT, openNow)
  }, [enabled])

  // Mise en place des déclencheurs (une fois, seulement si jamais affiché).
  useEffect(() => {
    // Inscription non configurée (jeton Shopify absent) : on ne propose pas une
    // offre que le site ne pourrait pas honorer.
    if (!enabled) return
    let alreadySeen = false
    try {
      alreadySeen = Boolean(localStorage.getItem(STORAGE_KEY))
    } catch {
      /* ignore */
    }
    if (alreadySeen) return

    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const cleanups: Array<() => void> = []

    if (isDesktop) {
      // Exit-intent : le curseur quitte la fenêtre par le haut.
      const onMouseOut = (e: MouseEvent) => {
        if (e.clientY <= 0) trigger()
      }
      document.addEventListener("mouseout", onMouseOut)
      cleanups.push(() => document.removeEventListener("mouseout", onMouseOut))
    } else {
      // Mobile : 30 s OU 60 % de scroll, au premier des deux.
      const timer = window.setTimeout(trigger, MOBILE_DELAY_MS)
      cleanups.push(() => window.clearTimeout(timer))

      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (max > 0 && window.scrollY / max >= SCROLL_TRIGGER_RATIO) trigger()
      }
      window.addEventListener("scroll", onScroll, { passive: true })
      cleanups.push(() => window.removeEventListener("scroll", onScroll))
    }

    return () => cleanups.forEach((fn) => fn())
  }, [trigger, enabled])

  // Accessibilité : focus initial, ESC, et focus trap dans la modale.
  useEffect(() => {
    if (!open) return
    emailRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close()
        return
      }
      if (e.key !== "Tab") return
      const root = dialogRef.current
      if (!root) return
      const focusables = root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, close])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!consent) {
      setStatus("error")
      setErrorMsg("Merci de cocher la case pour recevoir les offres.")
      return
    }
    setStatus("loading")
    setErrorMsg("")

    const res = await subscribeEmailAction(email, consent)
    if (res.ok) {
      setStatus("success")
      markSeen()
    } else {
      setStatus("error")
      setErrorMsg(
        res.error === "invalid_email"
          ? "Cette adresse e-mail semble invalide."
          : "Une erreur est survenue. Nous vous invitons à réessayer."
      )
    }
  }

  if (!open || !enabled) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-[#3A2230]/40 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-capture-title"
        className="relative w-full max-w-md rounded-t-3xl bg-[#FFFBFD] p-6 shadow-2xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Fermer"
          className="absolute right-4 top-4 text-[#3A2230]/50 transition hover:text-[#3A2230]"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#C76B86]/15 text-[#C76B86]">
              <Check className="h-6 w-6" />
            </span>
            <h2 id="email-capture-title" className="font-serif text-xl font-medium text-[#3A2230]">
              Bienvenue&nbsp;!
            </h2>
            <p className="text-sm text-[#3A2230]/70">
              Vérifiez votre boîte mail pour confirmer votre inscription. Votre code&nbsp;:
            </p>
            <p className="rounded-xl border border-dashed border-[#C76B86] bg-[#FDEFF4] px-5 py-2 text-lg font-bold tracking-wider text-[#C76B86]">
              {DISCOUNT_CODE}
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-2 rounded-full bg-[#C76B86] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              J&apos;en profite
            </button>
          </div>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C76B86]/12 px-3 py-1 text-xs font-semibold text-[#C76B86]">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" />
              Offre de bienvenue
            </span>
            <h2
              id="email-capture-title"
              className="mt-3 font-serif text-2xl font-medium leading-tight text-[#3A2230]"
            >
              −10 % sur votre première commande
            </h2>
            <p className="mt-2 text-sm text-[#3A2230]/70">
              Recevez votre code et nos nouveautés parfums. Pas de spam, désinscription en un clic.
            </p>

            <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3" noValidate>
              <label htmlFor="email-capture-input" className="sr-only">
                Adresse e-mail
              </label>
              <input
                ref={emailRef}
                id="email-capture-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="min-h-[44px] rounded-xl border border-[#3A2230]/15 bg-white px-4 py-2.5 text-sm text-[#3A2230] outline-none focus:border-[#C76B86]"
              />

              {/* Opt-in RGPD explicite : case NON pré-cochée. */}
              <label className="flex items-start gap-2 text-xs leading-snug text-[#3A2230]/70">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#C76B86]"
                />
                <span>
                  J&apos;accepte de recevoir les offres par email et j&apos;ai lu la{" "}
                  <Link
                    href="/confidentialite"
                    className="underline hover:text-[#C76B86]"
                    onClick={close}
                  >
                    politique de confidentialité
                  </Link>
                  .
                </span>
              </label>

              {status === "error" && (
                <p className="text-xs text-[#C0392B]" role="alert">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C76B86] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
                Je reçois mon code −10 %
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
