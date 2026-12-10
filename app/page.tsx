import type { Metadata } from "next"
import Link from "next/link"
import { getAllProducts, getTopProducts } from "@/lib/products"
import { toShowcaseItem } from "@/lib/showcase"
import { HeroCarousel } from "@/components/hero-carousel"
import { Decor } from "@/components/decor"
import { ProductGrid } from "@/components/product-grid"
import { HowItWorks } from "@/components/how-it-works"
import { ConceptSection } from "@/components/concept-section"
import { CreatorVideosSection } from "@/components/creator-videos-section"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"
import { ReassuranceBar } from "@/components/reassurance-bar"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// Règle maison : aucun nom de maison de parfum sur les surfaces mises en avant.
// Les parfums dont le nom d'usage contient une maison ne passent pas dans le carrousel.
const HOUSE_NAMES = /\b(dior|chanel|guerlain|herm[eè]s|ysl|saint laurent|lanc[oô]me|givenchy|armani|creed|tom ford|lattafa|mfk|kurkdjian|versace|prada|gucci|boss|paco rabanne|rabanne|cavalli|mugler|kenzo|azzaro|cartier|bulgari|bvlgari|burberry|valentino|diesel|narciso)\b/i
function hasHouseName(name: string | null): boolean {
  return name ? HOUSE_NAMES.test(name) : false
}

// Revalidation ISR : le catalogue Shopify est rafraîchi au plus toutes les 10 min.
export const revalidate = 600

export default async function HomePage() {
  const products = await getAllProducts()
  const featured = products.slice(0, 8)

  // Carrousel : les meilleures ventes réelles (classement Shopify), achetables et
  // avec un code produit. Si Shopify ne renvoie rien, on retombe sur le catalogue.
  const top = await getTopProducts(12)
  const source = top.length > 0 ? top : products
  const slides = source
    .map(toShowcaseItem)
    .filter((item) => item.available && item.code && item.image && !hasHouseName(item.name))
    .slice(0, 6)

  return (
    <div className="-mt-4 flex flex-col gap-14 sm:mt-0">
      {/* Accroche + carrousel des meilleures ventes : chaque parfum a sa couleur,
          son code en filigrane et son décor animé. */}
      <section className="flex flex-col gap-5">
        <div className="px-1">
          <p className="mb-2 hidden text-xs uppercase tracking-[0.3em] text-[#C76B86] sm:block">
            Parfumerie d&apos;inspiration · Fabriqué en France
          </p>
          <h1 className="font-serif text-[1.6rem] font-medium leading-tight text-[#3A2230] sm:text-5xl">
            La même signature. <em className="italic">Pas le même prix.</em>
          </h1>
        </div>
        <HeroCarousel items={slides} />
      </section>

      {/* Quiz : l'entrée la plus simple quand on ne sait pas quoi choisir parmi 146 parfums. */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-[#FDEEF3] to-[#F6CBD9] p-7 sm:p-10">
        <Decor kind="petales" count={9} />
        <div className="relative flex flex-col items-start gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C76B86]">Trois questions</p>
          <h2 className="font-serif text-2xl font-medium text-[#3A2230] sm:text-4xl">Trouvez votre parfum</h2>
          <p className="max-w-md text-sm leading-relaxed text-[#3A2230]/80">
            Pour qui, pour quel moment, avec quelle attitude : nous vous proposons trois parfums de la collection.
          </p>
          <Link
            href="/quiz"
            className="mt-1 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#3A2230] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Commencer le quiz
          </Link>
        </div>
      </section>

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
