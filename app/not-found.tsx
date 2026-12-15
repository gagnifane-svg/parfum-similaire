import Link from "next/link"

export const metadata = { title: "Page introuvable", robots: { index: false } }

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 py-16 text-center">
      <h1 className="font-serif text-3xl font-medium text-[#3A2230]">Cette page n&apos;existe pas</h1>
      <p className="text-base text-[#3A2230]/80">
        Le lien est peut-être ancien, ou la page a été déplacée. Nos parfums vous attendent dans la collection.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href="/produits"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#B3204B] px-7 text-sm font-semibold text-white transition hover:bg-[#961A3E]"
        >
          Voir la collection
        </Link>
        <Link
          href="/quiz"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#3A2230]/20 px-7 text-sm font-semibold text-[#3A2230] transition hover:bg-white/60"
        >
          Trouver mon parfum
        </Link>
      </div>
    </div>
  )
}
