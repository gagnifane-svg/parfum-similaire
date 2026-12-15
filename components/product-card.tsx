import { WhileOffer } from "@/components/offer-countdown"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/shopify"
import { formatPriceClient } from "@/lib/format"
import { OFFER_LABEL } from "@/lib/offer"

export function ProductCard({ product }: { product: Product }) {
  const price = product.priceRange.minVariantPrice
  const img = product.featuredImage

  return (
    <Link
      href={`/produit/${product.handle}`}
      className="glass glass--refract group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_55px_rgba(150,80,110,.20)]"
    >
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
          <span className="absolute left-3 top-3 rounded-full bg-[#3A2230] px-2 py-1 text-[10px] font-semibold text-white">
            De retour bientôt
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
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
  )
}
