import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllProducts } from "@/lib/products"
import { ProductGrid } from "@/components/product-grid"
import { getCategory } from "@/lib/category"
import { LANDING_PAGES, getLandingPage, type LandingPage } from "@/lib/landing"
import { breadcrumbLd, jsonLd } from "@/lib/structured-data"
import { SITE_URL } from "@/lib/site"
import type { Product } from "@/lib/shopify"

export const revalidate = 600
export const dynamicParams = false

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams(): Array<{ slug: string }> {
  return LANDING_PAGES.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getLandingPage(slug)
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/parfums/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/parfums/${page.slug}` },
  }
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
}

function matches(page: LandingPage, product: Product): boolean {
  if (page.genre) return getCategory(product.title) === page.genre
  const title = normalize(product.title)
  return (page.keywords ?? []).some((k) => title.includes(normalize(k)))
}

export default async function LandingPageView({ params }: PageProps) {
  const { slug } = await params
  const page = getLandingPage(slug)
  if (!page) notFound()

  const all = await getAllProducts()
  // Disponibles d'abord : on ne montre pas une rupture en tête de liste.
  const products = all
    .filter((p) => matches(page, p))
    .sort((a, b) => Number(b.availableForSale) - Number(a.availableForSale))
  const related = page.related.map(getLandingPage).filter((p): p is LandingPage => p !== undefined)

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.h1,
    numberOfItems: products.length,
    itemListElement: products.slice(0, 50).map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/produit/${p.handle}`,
      name: p.title,
    })),
  }

  return (
    <div className="flex flex-col gap-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemList) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbLd([
              { name: "Accueil", path: "/" },
              { name: "Collection", path: "/produits" },
              { name: page.h1, path: `/parfums/${page.slug}` },
            ])
          ),
        }}
      />

      <nav aria-label="Fil d'Ariane" className="text-sm text-[#3A2230]/60">
        <Link href="/" className="hover:text-[#C76B86]">Accueil</Link>
        {" / "}
        <Link href="/produits" className="hover:text-[#C76B86]">Collection</Link>
        {" / "}
        <span className="text-[#3A2230]">{page.h1}</span>
      </nav>

      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">{page.h1}</h1>
        {page.intro.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-[#3A2230]/80">
            {paragraph}
          </p>
        ))}
        <p className="text-sm font-semibold text-[#3A2230]">
          {products.length} parfum{products.length > 1 ? "s" : ""} dans cette sélection
        </p>
      </header>

      <ProductGrid products={products} />

      <section className="max-w-3xl rounded-3xl border border-[#3A2230]/10 bg-white/60 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-medium text-[#3A2230]">{page.guide.title}</h2>
        <p className="mt-3 text-base leading-relaxed text-[#3A2230]/80">{page.guide.text}</p>
        <p className="mt-4 text-sm text-[#3A2230]/80">
          Vous hésitez encore ?{" "}
          <Link href="/quiz" className="font-semibold text-[#C76B86] hover:underline">
            Trois questions pour trouver votre parfum
          </Link>
          .
        </p>
      </section>

      {related.length > 0 && (
        <nav aria-labelledby="voir-aussi">
          <h2 id="voir-aussi" className="font-serif text-xl font-medium text-[#3A2230]">
            Voir aussi
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/parfums/${r.slug}`}
                  className="inline-flex rounded-full border border-[#3A2230]/20 bg-white/70 px-4 py-2 text-sm font-semibold text-[#3A2230] transition hover:border-[#B3204B]"
                >
                  {r.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
