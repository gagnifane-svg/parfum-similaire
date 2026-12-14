import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/shopify"
import { formatPriceClient } from "@/lib/format"
import { getCode } from "@/lib/recommendations"

/**
 * Carte du rail d'accueil — version Option A STRICTE.
 *
 * N'affiche QUE : le code interne (ex. « H14 »), le prix et l'image.
 * On ne rend JAMAIS `product.title` (il contient un nom de marque en clair côté
 * Shopify : « … | SIMILAIRE À … »), ni d'`alt`/`aria-label` dérivé du titre.
 * La famille olfactive n'est pas affichée : la donnée par produit est absente
 * (en attente GBI) — on n'invente rien.
 *
 * Le lien pointe vers la route PDP EXISTANTE (`/produit/[handle]`) : aucune URL créée.
 * Composant serveur (aucune interactivité) → passé en children au RailScroller client.
 */
export function RailCard({ product, priority }: { product: Product; priority: boolean }) {
  const code = getCode(product.title) // "H14" | null — jamais la marque
  const label = code ? `Parfum ${code}` : "Parfum"
  const price = product.priceRange.minVariantPrice
  const img = product.featuredImage

  return (
    <Link
      href={`/produit/${product.handle}`}
      aria-label={`${label} — voir la fiche`}
      className="glass glass--refract group flex w-[70vw] flex-none snap-start flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_55px_rgba(150,80,110,.20)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C76B86] sm:w-[44vw] lg:w-[22%]"
    >
      <div className="relative aspect-square bg-[#FDEFF4]">
        {img ? (
          <Image
            src={img.url}
            alt={label}
            width={320}
            height={320}
            priority={priority}
            sizes="(max-width: 640px) 70vw, (max-width: 1024px) 44vw, 22vw"
            className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-[#3A2230]/30">Sans visuel</div>
        )}
        {!product.availableForSale && (
          <span className="absolute left-3 top-3 rounded-full bg-[#3A2230] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            De retour bientôt
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="font-serif text-base font-medium leading-tight text-[#3A2230]">{label}</h3>
        <p className="mt-auto pt-2 text-sm text-[#3A2230]/70">
          dès{" "}
          <span className="font-semibold text-[#3A2230]">
            {formatPriceClient(price.amount, price.currencyCode)}
          </span>
        </p>
      </div>
    </Link>
  )
}
