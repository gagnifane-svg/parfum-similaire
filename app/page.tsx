import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { getAllProducts, getTopProducts } from "@/lib/products"
import { toShowcaseItem } from "@/lib/showcase"
import { HeroCarousel } from "@/components/hero-carousel"
import { HomeSearch } from "@/components/home-search"
import { ProductGrid } from "@/components/product-grid"
import { HowItWorks } from "@/components/how-it-works"
import { ConceptSection } from "@/components/concept-section"
import { CreatorVideosSection } from "@/components/creator-videos-section"
import { CREATOR_VIDEOS } from "@/lib/creator-videos"
import { displayTitle, getAllArticles, imageSrc } from "@/lib/blog"
import { ReassuranceBar } from "@/components/reassurance-bar"
import { OfferCountdown } from "@/components/offer-countdown"
import { isOfferActive } from "@/lib/offer"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// Règle maison : aucun nom de maison de parfum sur les surfaces mises en avant.
// Les parfums dont le nom d'usage contient une maison ne passent pas dans le carrousel.
const HOUSE_NAMES = /\b(dior|chanel|guerlain|herm[eè]s|ysl|saint laurent|lanc[oô]me|givenchy|armani|creed|tom ford|lattafa|mfk|kurkdjian|versace|prada|gucci|boss|paco rabanne|rabanne|cavalli|mugler|kenzo|azzaro|cartier|bulgari|bvlgari|burberry|valentino|diesel|narciso)\b/i
function hasHouseName(name: string | null): boolean {
  return name ? HOUSE_NAMES.test(name) : false
}

// Revalidation ISR : le catalogue Shopify est rafraîchi au plus toutes les 10 min.
export const revalidate = 600

// Chaque famille ouvre sa page dédiée (/parfums/…), indexée par Google.
const FAMILLES = [
  { q: "floral", slug: "florale", label: "Floral", notes: "Rose, jasmin, fleur d'oranger", image: "/familles/florale.jpg" },
  { q: "gourmand", slug: "gourmande", label: "Gourmand", notes: "Vanille, caramel, fève tonka", image: "/familles/gourmande.jpg" },
  { q: "boise", slug: "boisee", label: "Boisé", notes: "Cèdre, santal, vétiver", image: "/familles/boisee.jpg" },
  { q: "ambre", slug: "ambree", label: "Ambré", notes: "Ambre, épices, encens", image: "/familles/ambree.jpg" },
  { q: "frais", slug: "fraiche", label: "Frais", notes: "Bergamote, citron, menthe", image: "/familles/fraiche.jpg" },
]

export default async function HomePage() {
  const products = await getAllProducts()
  const featured = products.slice(0, 8)

  // Carrousel : les meilleures ventes réelles (classement Shopify), achetables et
  // avec un code produit. Si Shopify ne renvoie rien, on retombe sur le catalogue.
  const top = await getTopProducts(12)
  const source = top.length > 0 ? top : products
  const slides = source
    .map(toShowcaseItem)
    .filter((item) => item.available && item.code && item.image && !hasHouseName(item.name))
    .slice(0, 6)

  // Journal : l'article de Noël et les deux guides d'abord, puis les plus récents.
  const allArticles = await getAllArticles().catch(() => [])
  // Le guide « dupe » reste dans le journal mais n'est pas mis en avant sur l'accueil.
  const journalFirst = ["idee-cadeau-parfum-noel", "quel-parfum-offrir"]
  const journal = [
    ...journalFirst.map((h) => allArticles.find((a) => a.handle === h)).filter((a) => a !== undefined),
    ...allArticles.filter((a) => !journalFirst.includes(a.handle) && !/dupe|equivalen/i.test(a.handle)),
  ].slice(0, 3)

  const offer = isOfferActive()

  return (
    <div className="-mt-4 flex flex-col gap-14 sm:mt-0">
      {/* Accroche + carrousel des meilleures ventes : chaque parfum a sa couleur,
          son code en filigrane et son décor animé. */}
      <section className="flex flex-col gap-5">
        {offer ? (
          <div className="flex flex-col items-start gap-3 px-1 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              {/* L'offre garde la grande taille, mais le titre principal (H1) porte
                  les mots que les gens cherchent dans Google. */}
              <p className="text-[1.9rem] font-extrabold leading-[1.1] text-[#3A2230] sm:text-6xl">
                2 parfums achetés,
                <br />
                le 3ᵉ offert
              </p>
              <h1 className="mt-2 text-base font-normal text-[#3A2230]/85 sm:text-xl">
                Eaux de parfum similaires fabriquées en France, dès 11 €.{" "}
                <span>Offre valable jusqu&apos;au 24 décembre.</span>
              </h1>
              <OfferCountdown className="mt-2 block text-base font-semibold text-[#B3204B] sm:text-lg" />
            </div>
            <Link
              href="/produits"
              className="cta-pulse inline-flex min-h-[56px] w-full shrink-0 items-center justify-center rounded-full bg-[#B3204B] px-9 text-lg font-bold text-white transition hover:bg-[#961A3E] sm:w-auto"
            >
              Choisir mes 3 parfums
            </Link>
          </div>
        ) : (
          <div className="px-1">
            <h1 className="text-[1.9rem] font-extrabold leading-[1.1] text-[#3A2230] sm:text-6xl">
              Parfums similaires fabriqués en France, dès 11 €
            </h1>
          </div>
        )}
        <HomeSearch />
        <HeroCarousel items={slides} />
      </section>

      <section>
        <div className="mb-6">
          <h2 className="font-serif text-2xl font-medium text-[#3A2230]">Choisissez votre famille olfactive</h2>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {FAMILLES.map((f) => (
            <li key={f.q} className={f.q === "frais" ? "col-span-2 sm:col-span-1" : undefined}>
              <Link href={`/parfums/${f.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt={`Parfums famille ${f.label.toLowerCase()} : ${f.notes.toLowerCase()}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#3A2230]/70 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4 text-white">
                  <span className="font-serif text-xl font-medium">{f.label}</span>
                  <span className="text-xs text-white/85">{f.notes}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Deux portes d'entrée sur la photo de la collection : le quiz ou la collection. */}
      <section className="relative isolate min-h-[27rem] overflow-hidden rounded-[2rem] border border-white/40 shadow-[0_20px_60px_-25px_rgba(58,34,48,0.35)] sm:min-h-[22rem]">
        <Image
          src="/hero-flacons.jpg"
          alt="Collection Parfum Similaire — flacons F01, F03, M01, F04 et F05"
          fill
          sizes="(max-width: 1024px) 100vw, 1152px"
          className="-z-10 object-cover object-center"
        />
        {/* Voile : du haut en mobile, de la gauche sur grand écran, pour la lisibilité. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#fffbfd]/95 via-[#fffbfd]/55 to-transparent sm:bg-gradient-to-r sm:from-[#fffbfd]/95 sm:via-[#fffbfd]/70 sm:to-transparent"
        />
        <div className="flex max-w-lg flex-col items-start gap-3 p-7 sm:p-12">
          <h2 className="font-serif text-3xl font-medium leading-tight text-[#3A2230] sm:text-4xl">
            Trouvez votre parfum
          </h2>
          <p className="text-sm leading-relaxed text-[#3A2230]/85">
{products.length} parfums fabriqués en France. Trois questions pour être guidé, ou toute la collection pour choisir.
          </p>
          <div className="mt-1 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
              href="/quiz"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full bg-[#3A2230] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Trouver mon parfum
            </Link>
            <Link
              href="/produits"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full bg-[#C76B86] px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Découvrir la collection
            </Link>
          </div>
        </div>
      </section>

      {/* Barre réassurance unique (fusion ex-TrustBar) — sous le hero. */}
      <ReassuranceBar />

      <HowItWorks />

      <ConceptSection />

      {/* « Elles en parlent » — APRÈS le bloc valeur (cf. emplacements). */}
      <CreatorVideosSection
        videos={CREATOR_VIDEOS}
        subtitle="Des créatrices partagent leur expérience, par famille olfactive. En collaboration."
        viewAllHref="/elles-en-parlent"
      />

      <section>
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-serif text-2xl font-medium text-[#3A2230]">Nos parfums</h2>
          <Link href="/produits" className="text-sm text-[#C76B86] hover:underline">
            Tout voir →
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {journal.length > 0 ? (
        <section>
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-serif text-2xl font-medium text-[#3A2230]">Le journal</h2>
            <Link href="/blog" className="text-sm text-[#C76B86] hover:underline">
              Tous les articles →
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {journal.map((a) => (
              <li key={a.handle}>
                <Link href={`/blog/${a.handle}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#3A2230]/10 bg-white/70 transition hover:shadow-lg">
                  {a.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageSrc(a.image.url, 600)} alt={a.image.altText ?? ""} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  ) : null}
                  <span className="p-5 font-serif text-lg font-medium leading-snug text-[#3A2230]">{displayTitle(a.title)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
