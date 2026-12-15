import type { Metadata } from "next"
import { Fraunces, Inter } from "next/font/google"
import Link from "next/link"
import "./globals.css"
import { CartProvider } from "@/contexts/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { CartButton } from "@/components/cart-button"
import { OfferBanner } from "@/components/offer-banner"
import { LogoMark } from "@/components/logo-mark"
import { CookieBanner } from "@/components/cookie-banner"
import { OrigineVisite } from "@/components/origine-visite"
import { MarketingTags } from "@/components/marketing-tags"
import { EmailCapturePopup } from "@/components/email-capture-popup"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SITE_URL } from "@/lib/site"
import { jsonLd, organizationLd, websiteLd } from "@/lib/structured-data"
import { isNewsletterEnabled } from "@/lib/newsletter"

// Polices chargées via next/font (auto-host, pas de FOUT, pas de <link> Google).
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Parfum Similaire — Eaux de parfum fabriquées en France dès 11 €",
    template: "%s · Parfum Similaire",
  },
  description:
    "Parfums similaires pour femme, homme et mixtes : eaux de parfum fabriquées en France, en 30, 50 et 100 ml, dès 11 €. Livraison offerte dès 39 €.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Parfum Similaire",
    url: SITE_URL,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <OrigineVisite />
        {/* Identité de la marque pour Google et les IA (aucune adresse ni fabricant). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([organizationLd(), websiteLd()]) }} />
        {/* Filtre SVG de réfraction (invisible) — appliqué via .glass--refract. */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="liquid-refraction" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.009 0.009" numOctaves={2} seed={7} result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale={36} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div className="backdrop" aria-hidden="true" />
        <CartProvider>
          <OfferBanner />
          <header className="sticky top-3 z-30 px-4 pt-3">
            <div className="glass glass--refract mx-auto flex max-w-3xl items-center justify-between gap-2 rounded-full px-2.5 py-3 min-[380px]:px-3 sm:gap-4 sm:px-5">
              <Link href="/" className="whitespace-nowrap font-serif text-sm font-semibold min-[380px]:text-[15px] tracking-tight text-[#3A2230] sm:text-lg">
                <LogoMark className="mr-2 inline-block h-6 w-auto align-[-5px] sm:h-7" />
                Parfum&nbsp;Similaire
              </Link>
              <nav className="flex items-center gap-1 text-[13px] text-[#3A2230]/70 sm:gap-4 sm:text-sm">
                <Link href="/produits" className="rounded-full px-1 py-1.5 min-[380px]:px-1.5 transition hover:bg-white/50 hover:text-[#3A2230] sm:px-3">
                  Collection
                </Link>
                <Link href="/quiz" className="rounded-full px-1 py-1.5 min-[380px]:px-1.5 transition hover:bg-white/50 hover:text-[#3A2230] sm:px-3">
                  Quiz
                </Link>
                <Link href="/blog" className="hidden rounded-full px-1 py-1.5 min-[380px]:px-1.5 sm:inline transition hover:bg-white/50 hover:text-[#3A2230] sm:px-3">
                  Journal
                </Link>
                <CartButton />
              </nav>
            </div>
          </header>

          <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>

          <footer className="mt-16 border-t border-[#3A2230]/10 px-5 py-10 text-center text-xs text-[#3A2230]/50">
            <nav className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link href="/produits" className="transition hover:text-[#3A2230]">
                Collection
              </Link>
              <Link href="/parfums/femme" className="transition hover:text-[#3A2230]">
                Parfums femme
              </Link>
              <Link href="/parfums/homme" className="transition hover:text-[#3A2230]">
                Parfums homme
              </Link>
              <Link href="/parfums/mixte" className="transition hover:text-[#3A2230]">
                Parfums mixtes
              </Link>
              <Link href="/quiz" className="transition hover:text-[#3A2230]">
                Trouver mon parfum
              </Link>
              <Link href="/elles-en-parlent" className="transition hover:text-[#3A2230]">
                Elles en parlent
              </Link>
              <Link href="/blog" className="transition hover:text-[#3A2230]">
                Le journal
              </Link>
              <Link href="/faq" className="transition hover:text-[#3A2230]">
                FAQ
              </Link>
            </nav>
            <nav className="mb-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[#3A2230]/45">
              <Link href="/mentions-legales" className="transition hover:text-[#3A2230]">
                Mentions légales
              </Link>
              <Link href="/cgv" className="transition hover:text-[#3A2230]">
                CGV
              </Link>
              <Link href="/confidentialite" className="transition hover:text-[#3A2230]">
                Confidentialité
              </Link>
              <Link href="/retours" className="transition hover:text-[#3A2230]">
                Retours
              </Link>
              <Link href="/livraison" className="transition hover:text-[#3A2230]">
                Livraison
              </Link>
              <Link href="/cookies" className="transition hover:text-[#3A2230]">
                Cookies
              </Link>
            </nav>
            © {new Date().getFullYear()} Parfum Similaire — Fabriqué en France. Paiement via Shopify.
          </footer>

          <CartDrawer />
          <CookieBanner />
          <EmailCapturePopup enabled={isNewsletterEnabled()} />
        </CartProvider>
        {/* Mesure d'audience Vercel : sans cookie ni donnée personnelle. */}
        <Analytics />
        <SpeedInsights />
        {/* GA4 + pixel Meta : chargés seulement après « Accepter » sur le bandeau. */}
        <MarketingTags />
      </body>
    </html>
  )
}
