import type { Metadata } from "next"
import { getAllProducts } from "@/lib/products"
import Link from "next/link"
import { CollectionFilter } from "@/components/collection-filter"
import { parseTitle } from "@/lib/ambiance"

export const revalidate = 600

export const metadata: Metadata = {
  title: "Tous nos parfums femme, homme et mixtes",
  description:
    "Toute la collection Parfum Similaire : eaux de parfum florales, gourmandes, boisées, ambrées et fraîches, fabriquées en France, dès 11 € le flacon de 30 ml.",
  alternates: { canonical: "/produits" },
}

export default async function ProduitsPage() {
  const products = await getAllProducts()

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230]">La collection</h1>
      </header>
      <CollectionFilter products={products} />

      {/* Index complet : la grille n'affiche que 24 fiches à la fois, cette liste donne
          aux visiteurs pressés et aux moteurs de recherche un lien vers CHAQUE parfum. */}
      <nav aria-labelledby="index-parfums" className="border-t border-[#3A2230]/10 pt-6">
        <h2 id="index-parfums" className="font-serif text-xl font-medium text-[#3A2230]">
          Toutes les références
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => {
            const { code, name } = parseTitle(p.title)
            return (
              <li key={p.handle}>
                <Link href={`/produit/${p.handle}`} className="text-[#3A2230]/75 hover:text-[#C76B86] hover:underline">
                  {p.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
