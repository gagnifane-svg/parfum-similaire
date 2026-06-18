import type { Metadata } from "next"
import { Fraunces, Inter } from "next/font/google"
import Link from "next/link"
import "./globals.css"
import { CartProvider } from "@/contexts/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { CartButton } from "@/components/cart-button"
import { SearchBox } from "@/components/search-box"
import { CookieBanner } from "@/components/cookie-banner"
import { EmailCapturePopup } from "@/components/email-capture-popup"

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

const SITE_URL = "https://parfum-similaire.com"

// Couche 2 du noindex : balise meta robots, alignée sur la même condition que l'en-tête.
// Indexable seulement en production Vercel ; noindex,nofollow partout ailleurs.
const isProd = process.env.VERCEL_ENV === "production"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: isProd ? undefined : { index: false, follow: false },
  title: {
    default: "Parfum Similaire — La même signature, pas le même prix",
    template: "%s · Parfum Similaire",
  },
  description:
    "Des fragrances composées dans l'esprit des grandes familles olfactives, à concentration élevée. Fabriqué en France.",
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
          <header className="sticky top-3 z-30 px-4 pt-3">
            <div className="glass glass--refract mx-auto flex max-w-3xl flex-col gap-3 rounded-3xl px-5 py-3">
              {/* Rangée 1 : barre de recherche pleine largeur (avant Collection dans le DOM). */}
              <SearchBox />
              {/* Rangée 2 : logo à gauche, liens + panier à droite. */}
              <div className="flex items-center justify-between gap-4">
                <Link href="/" className="font-serif text-lg font-semibold tracking-tight text-[#3A2230]">
                  Parfum&nbsp;Similaire
                </Link>
                <nav className="flex items-center gap-4 text-sm text-[#3A2230]/70">
                  <Link href="/produits" className="rounded-full px-3 py-1.5 transition hover:bg-white/50 hover:text-[#3A2230]">
                    Collection
                  </Link>
                  <CartButton />
                </nav>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>

          <footer className="mt-16 border-t border-[#3A2230]/10 px-5 py-10 text-center text-xs text-[#3A2230]/50">
            <nav className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link href="/produits" className="transition hover:text-[#3A2230]">
                Collection
              </Link>
              <Link href="/elles-en-parlent" className="transition hover:text-[#3A2230]">
                Elles en parlent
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
          <EmailCapturePopup />
        </CartProvider>
      </body>
    </html>
  )
}
