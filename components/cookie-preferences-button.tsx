"use client"

import { COOKIE_REOPEN_EVENT } from "@/components/cookie-banner"

// Rouvre le bandeau de consentement pour modifier son choix (CNIL : retrait du
// consentement aussi simple que son recueil).
export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_REOPEN_EVENT))}
      className="rounded-full border border-[#3A2230]/20 px-5 py-2 text-sm font-semibold text-[#3A2230] transition hover:bg-[#3A2230]/[0.05]"
    >
      Modifier mes préférences cookies
    </button>
  )
}
