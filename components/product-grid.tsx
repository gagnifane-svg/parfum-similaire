import type { Product } from "@/lib/shopify"
import { ProductCard } from "@/components/product-card"

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-[#3A2230]/10 bg-white/50 p-8 text-center text-sm text-[#3A2230]/60">
        Aucun produit pour le moment. Vérifiez la connexion Shopify (variables
        d&apos;environnement) ou la disponibilité du catalogue.
      </p>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
