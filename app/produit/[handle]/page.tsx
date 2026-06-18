import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllProducts, getProduct, formatPrice } from "@/lib/products"
import { getRecommendations, getCode } from "@/lib/recommendations"
import { getInspirationByCode } from "@/lib/search-index"
import { AddToCart } from "@/components/add-to-cart"
import { ProductAssurance } from "@/components/product-assurance"
import { CrossSell } from "@/components/cross-sell"
import { CreatorVideosSection } from "@/components/creator-videos-section"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"

export const revalidate = 600

type PageProps = {
  params: Promise<{ handle: string }>
}

// Pré-génère les routes produits au build (SEO + perf).
export async function generateStaticParams(): Promise<Array<{ handle: string }>> {
  const products = await getAllProducts()
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle)
  if (!product) return { title: "Produit introuvable" }

  const description = product.description.slice(0, 160)
  return {
    title: product.title,
    description,
    alternates: { canonical: `/produit/${product.handle}` },
    openGraph: {
      title: product.title,
      description,
      images: product.featuredImage ? [{ url: product.featuredImage.url }] : undefined,
    },
  }
}

export default async function ProduitPage({ params }: PageProps) {
  const { handle } = await params
  const product = await getProduct(handle)
  if (!product) notFound()

  const price = product.priceRange.minVariantPrice
  const img = product.featuredImage

  // Inspiration affichée (décision juridique) : code interne → lookup dataset
  // server-only. Affichage seulement — aucune URL/metadata/schema impacté.
  const code = getCode(product.title)
  const entry = code ? getInspirationByCode(code) : null

  // Recos cross-sell calculées au build (SSG) : même catégorie puis best-sellers.
  const allProducts = await getAllProducts()
  const recommendations = getRecommendations(product, allProducts)

  return (
    <article className="flex flex-col gap-8">
      <Link href="/produits" className="text-sm text-[#C76B86] hover:underline">
        ← Retour à la collection
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#3A2230]/10 bg-[#FDEFF4]">
          {img ? (
            <Image
              src={img.url}
              alt={img.altText ?? product.title}
              fill
              priority
              className="object-contain p-10"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="grid h-full place-items-center text-[#3A2230]/30">Sans visuel</div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="font-serif text-3xl font-medium text-[#3A2230]">{product.title}</h1>
          {entry && (
            <p className="text-base text-[#3A2230]/75">
              Similaire à{" "}
              <span className="font-medium text-[#3A2230]">{entry.inspiration.name}</span>
            </p>
          )}
          <p className="text-2xl font-semibold text-[#3A2230]">
            {formatPrice(price.amount, price.currencyCode)}
          </p>
          {entry?.notes && (
            <div className="rounded-2xl border border-[#3A2230]/10 bg-white/40 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[#3A2230]/45">
                Notes olfactives
              </h2>
              <p className="mt-1 text-sm text-[#3A2230]/80">{entry.notes}</p>
            </div>
          )}

          <AddToCart variants={product.variants} />

          <ProductAssurance currencyCode={price.currencyCode} className="mt-1" />

          {product.descriptionHtml ? (
            <div
              className="prose-sm mt-4 max-w-none text-[#3A2230]/80 [&_p]:mb-3"
              // Contenu produit Shopify (descriptionHtml), maîtrisé par le marchand.
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          ) : (
            <p className="mt-4 text-[#3A2230]/80">{product.description}</p>
          )}
        </div>
      </div>

      <CrossSell products={recommendations} />

      {/* « Elles en parlent » — sous les avis (bloc avis à venir). En collaboration,
          jamais « avis client ». Pas de ciblage par famille du produit : la donnée
          olfactive par produit n'existe pas (en attente GBI) → ne rien inventer.
          Sélection éditoriale de collaborations ; le tri par famille vit sur la page dédiée. */}
      <CreatorVideosSection
        videos={CREATOR_VIDEOS.slice(0, 3)}
        title="Elles en parlent"
        subtitle="Des créatrices partagent leur expérience de nos parfums. En collaboration."
        viewAllHref="/elles-en-parlent"
        viewAllLabel="Toutes les vidéos, par famille →"
        headingId="creator-videos-pdp"
      />
    </article>
  )
}
