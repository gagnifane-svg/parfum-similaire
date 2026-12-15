import { WhileOffer } from "@/components/offer-countdown"
import { QuickAdd } from "@/components/quick-add"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/shopify"
import { formatPriceClient } from "@/lib/format"
import { OFFER_LABEL } from "@/lib/offer"

export function ProductCard({ product }: { product: Product }) {
  const img = product.featuredImage
  const price = product.priceRange.minVariantPrice
  const canBuy = product.variants.some((v) => v.availableForSale)
  // Formats proposés sur la carte (30, 50, 100 ml) ; rien si format unique.
  const quickVariants = product.variants
    .filter((v) => v.title !== "Default Title" || product.variants.length === 1)
    .map((v) => ({
      id: v.id,
      title: v.title,
      amount: v.price.amount,
      currencyCode: v.price.currencyCode,
      available: v.availableForSale,
    }))
  const href = `/produit/${product.handle}`

  return (
    <div className="glass glass--refract group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_55px_rgba(150,80,110,.20)]">
      <Link href={href} className="flex flex-1 flex-col">
        <div className="relative aspect-square bg-[#FDEFF4]">
          {img ? (
            <Image
              src={img.url}
              alt={img.altText ?? product.title}
              fill
              className="object-contain p-6 transition duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="grid h-full place-items-center text-[#3A2230]/30">Sans visuel</div>
          )}
          {!product.availableForSale && (
            <span className="absolute left-3 top-3 bg-[#3A2230] px-2 py-1 text-[11px] font-semibold text-white">
              De retour bientôt
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 px-4 pt-4 sm:px-5">
          <h3 className="text-base font-semibold leading-tight text-[#3A2230]">{product.title}</h3>
          <p className="mt-auto pt-2 text-sm text-[#3A2230]/70">
            dès{" "}
            <span className="font-semibold text-[#3A2230]">
              {formatPriceClient(price.amount, price.currencyCode)}
            </span>
          </p>
          <WhileOffer>
            <p className="text-xs font-bold text-[#B3204B]">{OFFER_LABEL}</p>
          </WhileOffer>
        </div>
      </Link>
      <div className="px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
        {canBuy && quickVariants.length > 0 ? (
          <QuickAdd variants={quickVariants} label={product.title} />
        ) : (
          <Link
            href={href}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#3A2230]/25 px-4 text-sm font-semibold text-[#3A2230] transition hover:bg-[#3A2230]/5"
          >
            Être prévenu du retour
          </Link>
        )}
      </div>
    </div>
  )
}
