import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { getAllProducts } from "@/lib/products"
import { ProductGrid } from "@/components/product-grid"
import { HowItWorks } from "@/components/how-it-works"
import { ConceptSection } from "@/components/concept-section"
import { CreatorVideosSection } from "@/components/creator-videos-section"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"
import { ReassuranceBar } from "@/components/reassurance-bar"
import { ProductRail } from "@/components/product-rail"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// Revalidation ISR : le catalogue Shopify est rafraîchi au plus toutes les 10 min.
export const revalidate = 600

export default async function HomePage() {
  const products = await getAllProducts()
  const featured = products.slice(0, 8)

  return (
    <div className="flex flex-col gap-14">
      {/* Héros : couverture flacons, entièrement cliquable vers la collection.
          Le texte est posé sur la zone calme (haut en mobile, colonne gauche en desktop)
          avec un voile crème discret pour la lisibilité — jamais en plein sur les flacons. */}
      <section>
        <Link
          href="/produits"
          aria-label="Découvrir la collection"
          className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/40 shadow-[0_20px_60px_-25px_rgba(58,34,48,0.35)] sm:aspect-[16/9] lg:aspect-[1600/533]"
        >
          <Image
            src="/hero-flacons.jpg"
            alt="Collection Parfum Similaire — flacons F01, F03, M01, F04 et F05"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
          />
          {/* Voile : du haut en mobile, de la gauche en desktop. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#fffbfd]/90 via-[#fffbfd]/35 to-transparent sm:bg-gradient-to-r sm:from-[#fffbfd]/85 sm:via-[#fffbfd]/25 sm:to-transparent"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-start p-6 sm:justify-center sm:p-10 lg:p-14">
            <div className="max-w-[15rem] sm:max-w-sm">
              <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#C76B86] sm:text-xs sm:tracking-[0.3em]">
                Parfumerie d&apos;inspiration · Profils olfactifs
              </p>
              <h1 className="font-serif text-[1.9rem] font-medium leading-tight text-[#3A2230] sm:text-5xl">
                La même signature.
                <br />
                <em className="italic">Pas le même prix.</em>
              </h1>
              <span className="mt-6 inline-block rounded-full bg-[#C76B86] px-7 py-3 text-sm font-semibold text-white transition group-hover:opacity-90">
                Découvrir la collection
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Rail best-sellers défilable (swipe mobile + flèches desktop), juste sous le hero
          pour ne pas dégrader le LCP. Cartes Option A : code + prix, jamais de marque. */}
      <ProductRail />

      {/* Barre réassurance unique (fusion ex-TrustBar) — sous le hero. */}
      <ReassuranceBar />

      <HowItWorks />

      <ConceptSection />

      {/* « Elles en parlent » — APRÈS le bloc valeur (cf. emplacements). */}
      <CreatorVideosSection
        videos={CREATOR_VIDEOS}
        subtitle="Des créatrices partagent leur expérience, par famille olfactive. En collaboration."
        viewAllHref="/elles-en-parlent"
      />

      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-serif text-2xl font-medium text-[#3A2230]">Nos parfums</h2>
          <Link href="/produits" className="text-sm text-[#C76B86] hover:underline">
            Tout voir →
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>
    </div>
  )
}
