"use client"

import { useState } from "react"
import { Bell, Check, Loader2 } from "lucide-react"
import { subscribeEmailAction } from "@/app/actions/newsletter"

/**
 * Parfum en rupture : « De retour bientôt » et inscription pour être prévenu.
 * L'adresse rejoint la liste des abonnés e-mail de la boutique (avec accord) :
 * le retour en stock leur est annoncé par e-mail.
 */
export function RestockNotice() {
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle")

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!consent || state === "sending") return
    setState("sending")
    try {
      const result = await subscribeEmailAction(email, consent)
      setState(result.ok ? "done" : "error")
    } catch {
      setState("error")
    }
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-2 rounded-2xl bg-white/70 px-4 py-3 text-sm text-[#3A2230]">
        <Check className="h-4 w-4 text-[#C76B86]" aria-hidden="true" />
        C&apos;est noté : nous vous écrirons dès son retour.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-3xl border border-[#3A2230]/10 bg-white/70 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-[#3A2230]">
        <Bell className="h-4 w-4 text-[#C76B86]" aria-hidden="true" />
        De retour bientôt
      </p>
      <p className="text-sm text-[#3A2230]/75">
        Ce parfum est momentanément en rupture. Laissez votre adresse, nous vous prévenons dès son retour.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="restock-email">
          Votre adresse e-mail
        </label>
        <input
          id="restock-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse e-mail"
          className="w-full rounded-full border border-[#3A2230]/20 bg-white px-4 py-2.5 text-[15px] text-[#3A2230] placeholder:text-[#3A2230]/45 focus:border-[#C76B86] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!consent || state === "sending"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#3A2230] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3A2230]/90 disabled:opacity-50"
        >
          {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          Être prévenu
        </button>
      </div>
      <label className="flex items-start gap-2 text-xs text-[#3A2230]/70">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
        J&apos;accepte de recevoir les e-mails de Parfum Similaire. Désinscription possible à tout moment.
      </label>
      {state === "error" ? (
        <p className="text-xs text-[#B4233C]">L&apos;inscription n&apos;a pas abouti. Vérifiez votre adresse et réessayez.</p>
      ) : null}
    </form>
  )
}
