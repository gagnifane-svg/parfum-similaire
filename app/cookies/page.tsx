import type { Metadata } from "next"
import { LegalPageLayout, type LegalSection } from "@/components/legal-page"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"

export const metadata: Metadata = {
  title: "Politique cookies",
  description: "Politique de gestion des cookies du site Parfum Similaire.",
  alternates: { canonical: "/cookies" },
}

// Structure cookies (brief §4.6). Contenu = juriste ; le bandeau de consentement
// (composant technique conforme CNIL) est dans components/cookie-banner.tsx.
const SECTIONS: LegalSection[] = [
  { id: "liste", title: "Liste des cookies utilisés", prepNote: "Cookies réels à recenser : Shopify + analytics + marketing." },
  {
    id: "consentement",
    title: "Consentement",
    prepNote: "Bandeau conforme CNIL : refuser doit être aussi simple qu'accepter.",
    body: (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-[#3A2230]/80">
          Vous pouvez revenir sur votre choix à tout moment&nbsp;:
        </p>
        <CookiePreferencesButton />
      </div>
    ),
  },
  { id: "durees", title: "Durées, finalités et gestion du consentement" },
]

export default function CookiesPage() {
  return <LegalPageLayout title="Politique cookies" sections={SECTIONS} />
}
