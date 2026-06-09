import type { Metadata } from "next"
import { getAllProducts } from "@/lib/products"
import { ProductGrid } from "@/components/product-grid"

export const revalidate = 600

export const metadata: Metadata = {
  title: "Collection",
  description: "Toute la collection de parfums similaires — composés en France, concentration 30%.",
  alternates: { canonical: "/produits" },
}

export default async function ProduitsPage() {
  const products = await getAllProducts()

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230]">La collection</h1>
        <p className="mt-2 text-[#3A2230]/70">
          {products.length} référence{products.length > 1 ? "s" : ""} disponible
          {products.length > 1 ? "s" : ""}.
        </p>
      </header>
      <ProductGrid products={products} />
    </div>
  )
}
