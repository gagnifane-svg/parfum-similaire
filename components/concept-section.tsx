const FAMILIES = ["Orientale", "Boisée", "Florale", "Fraîche", "Gourmande", "Hespéridée"]

export function ConceptSection() {
  return (
    <section
      aria-labelledby="concept-title"
      className="rounded-3xl bg-[#FDEFF4] px-6 py-10 sm:px-10 sm:py-12"
    >
      <h2 id="concept-title" className="font-serif text-2xl font-medium text-[#3A2230] sm:text-3xl">
        Qu&apos;est-ce qu&apos;un parfum similaire&nbsp;?
      </h2>
      <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">
        <p>
          Un parfum similaire évoque l&apos;univers d&apos;une grande fragrance en restant fidèle à
          la même famille olfactive — orientale, boisée, florale ou fraîche. C&apos;est une
          interprétation, pas la fragrance d&apos;origine.
        </p>
        <p>
          Le jus est composé avec soin&nbsp;; ce que vous ne payez pas, c&apos;est la marque, le
          flacon de luxe et la publicité. Le prix va au parfum, pas au marketing.
        </p>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2">
        {FAMILIES.map((f) => (
          <li
            key={f}
            className="rounded-full border border-[#C76B86]/30 bg-white/60 px-3 py-1 text-xs font-medium text-[#3A2230]"
          >
            {f}
          </li>
        ))}
      </ul>
    </section>
  )
}
