import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllProducts, getProduct, formatPrice } from "@/lib/products"
import { AddToCart } from "@/components/add-to-cart"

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
          <p className="text-2xl font-semibold text-[#3A2230]">
            {formatPrice(price.amount, price.currencyCode)}
          </p>

          <AddToCart variants={product.variants} />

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
    </article>
  )
}
