import Link from "next/link"
import { getAllProducts } from "@/lib/products"
import { ProductGrid } from "@/components/product-grid"
import { TrustBar } from "@/components/trust-bar"
import { HowItWorks } from "@/components/how-it-works"
import { ConceptSection } from "@/components/concept-section"

// Revalidation ISR : le catalogue Shopify est rafraîchi au plus toutes les 10 min.
export const revalidate = 600

export default async function HomePage() {
  const products = await getAllProducts()
  const featured = products.slice(0, 8)

  return (
    <div className="flex flex-col gap-14">
      <section className="relative py-12">
        {/* Halo rosé local DERRIÈRE le verre : donne de la matière à la réfraction
            (en plus des halos globaux .backdrop). N'est pas une image de fond du bloc. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 -z-10 h-64 w-full max-w-2xl -translate-x-1/2 rounded-[50%] bg-[#F6B9CE] opacity-60 blur-[90px] sm:h-72"
        />
        <div className="glass glass--refract mx-auto max-w-2xl rounded-[2rem] px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-[#C76B86] sm:text-xs sm:tracking-[0.3em]">
            Parfumerie d&apos;inspiration · Profils olfactifs
          </p>
          <h1 className="font-serif text-3xl font-medium leading-tight text-[#3A2230] sm:text-6xl">
            La même signature.
            <br />
            <em className="italic">Pas le même prix.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[#3A2230]/80">
            Des fragrances composées dans l&apos;esprit des grandes familles olfactives de la
            parfumerie de niche — sans le coût de la marque.
          </p>
          <Link
            href="/produits"
            className="mt-8 inline-block rounded-full bg-[#C76B86] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Découvrir la collection
          </Link>
        </div>
      </section>

      <TrustBar />

      <HowItWorks />

      <ConceptSection />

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
