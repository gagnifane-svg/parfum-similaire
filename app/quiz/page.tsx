import type { Metadata } from "next"
import { getAllProducts, getTopProducts } from "@/lib/products"
import { toShowcaseItem } from "@/lib/showcase"
import { isNewsletterEnabled } from "@/lib/newsletter"
import { Quiz } from "@/components/quiz"

export const revalidate = 600

export const metadata: Metadata = {
  title: "Quiz : trouvez votre parfum",
  description:
    "Trois questions pour trouver votre parfum dans la collection : pour qui, pour quel moment, avec quelle attitude.",
  alternates: { canonical: "/quiz" },
}

export default async function QuizPage() {
  const [all, top] = await Promise.all([getAllProducts(), getTopProducts(30)])

  // Meilleures ventes d'abord : à score égal, le quiz propose ce qui plaît déjà.
  const seen = new Set<string>()
  const ordered = [...top, ...all].filter((p) => {
    if (seen.has(p.handle)) return false
    seen.add(p.handle)
    return true
  })
  const items = ordered.map(toShowcaseItem).filter((item) => item.code && item.category !== "autre")

  return (
    <div className="flex flex-col gap-8">
      <header className="mx-auto w-full max-w-2xl">
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">Trouvez votre parfum</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#3A2230]/75">
          Trois questions, trois suggestions parmi notre collection.
        </p>
      </header>
      <Quiz items={items} newsletterEnabled={isNewsletterEnabled()} />
    </div>
  )
}
