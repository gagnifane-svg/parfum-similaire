import { OfferCountdown, WhileOffer } from "@/components/offer-countdown"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { permanentRedirect, redirect } from "next/navigation"
import { LEGACY_HANDLES } from "@/lib/legacy"
import { publicSlug } from "@/lib/identity"
import { getAllProducts, getProduct, formatPrice } from "@/lib/products"
import { getRecommendations } from "@/lib/recommendations"
import { AddToCart } from "@/components/add-to-cart"
import { ProductAssurance } from "@/components/product-assurance"
import { CrossSell } from "@/components/cross-sell"
import { CreatorVideosSection } from "@/components/creator-videos-section"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"
import { AMBIANCES, getAmbiance } from "@/lib/ambiance"
import { Decor } from "@/components/decor"
import { TrackViewItem } from "@/components/track-view-item"
import { breadcrumbLd, jsonLd, productLd } from "@/lib/structured-data"
import { codeOf } from "@/lib/identity"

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
  // Fiche retirée du catalogue (ancien lien Google, favori) : on renvoie vers la
  // collection plutôt que d'afficher une page d'erreur.
  if (!product) {
    // Ancienne adresse (elle contenait le nom du parfum) : renvoi définitif vers la nouvelle.
    const legacyCode = LEGACY_HANDLES[handle]
    if (legacyCode) permanentRedirect(`/produit/${publicSlug(legacyCode)}`)
    redirect("/produits")
  }

  const price = product.priceRange.minVariantPrice
  const img = product.featuredImage
  // Habillage de la photo : couleur et décor animé selon les notes du parfum.
  const ambiance = AMBIANCES[getAmbiance(product.title, product.description)]

  // Recos cross-sell calculées au build (SSG) : même catégorie puis best-sellers.
  const allProducts = await getAllProducts()
  const recommendations = getRecommendations(product, allProducts)

  return (
    <article className="flex flex-col gap-8">
      {/* Données structurées : prix, stock et fil d'Ariane lisibles par Google. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productLd(product)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbLd([
              { name: "Accueil", path: "/" },
              { name: "Collection", path: "/produits" },
              { name: product.title, path: `/produit/${product.handle}` },
            ])
          ),
        }}
      />
      <TrackViewItem
        item={{ id: codeOf(product.title) ?? product.id, name: product.title, price: Number(price.amount) }}
      />
      <Link href="/produits" className="text-sm text-[#C76B86] hover:underline">
        ← Retour à la collection
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div
          className="sheen relative isolate aspect-square overflow-hidden rounded-3xl border border-white/60"
          style={{ background: `linear-gradient(160deg, ${ambiance.from}, ${ambiance.to})` }}
        >
          <Decor kind={ambiance.decor} />
          {img ? (
            <Image
              src={img.url}
              alt={img.altText ?? product.title}
              fill
              priority
              className="bottle-float bottle-cutout object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="grid h-full place-items-center text-[#3A2230]/30">Sans visuel</div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="font-serif text-3xl font-medium text-[#3A2230]">{product.title}</h1>
          <p className="-mt-3 text-sm text-[#3A2230]/75">Eau de parfum fabriquée en France</p>
          <p className="text-2xl font-semibold text-[#3A2230]">
            {product.priceRange.maxVariantPrice.amount !== price.amount && (
              <span className="mr-1 text-base font-normal text-[#3A2230]/60">dès</span>
            )}
            {formatPrice(price.amount, price.currencyCode)}
          </p>

          <WhileOffer>
            <div className="rounded-2xl bg-[#B3204B] px-4 py-3 text-white">
              <p className="text-base font-bold">2 parfums achetés = le 3ᵉ offert</p>
              <p className="text-sm">
                Le flacon le moins cher des trois vous est offert, directement dans le panier.{" "}
                <OfferCountdown prefix="Plus que" />
              </p>
            </div>
          </WhileOffer>

          <AddToCart variants={product.variants} />

          <ProductAssurance currencyCode={price.currencyCode} className="mt-1" />

          {product.descriptionHtml ? (
            <div
              className="prose-sm mt-4 max-w-none text-[#3A2230]/80 [&_p]:mb-3 [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-serif [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-[#3A2230] [&_a]:text-[#C76B86] [&_a]:underline [&_p:first-child]:text-base [&_p:first-child]:text-[#3A2230]"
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
