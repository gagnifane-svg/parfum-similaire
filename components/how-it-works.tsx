type Step = { n: string; title: string; text: string }

const steps: Step[] = [
  {
    n: "01",
    title: "Choisissez une inspiration",
    text: "Parcourez la collection : chaque parfum est inspiré d'une grande signature olfactive.",
  },
  {
    n: "02",
    title: "La même famille olfactive",
    text: "Nos compositions reprennent l'esprit d'une même famille — orientale, boisée, florale ou fraîche — à travers ses notes de tête, de cœur et de fond.",
  },
  {
    n: "03",
    title: "Recevez votre flacon",
    text: "Commande sécurisée, flacon expédié avec soin, prêt à porter.",
  },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title">
      <h2 id="how-title" className="font-serif text-2xl font-medium text-[#3A2230] sm:text-3xl">
        Comment ça marche
      </h2>
      <p className="mt-2 max-w-xl text-sm text-[#3A2230]/70">
        Une interprétation honnête, pensée pour retrouver une famille olfactive aimée — pas la
        fragrance d&apos;origine.
      </p>
      <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n} className="flex flex-col gap-2">
            <span className="font-serif text-lg text-[#C76B86]">{step.n}</span>
            <h3 className="font-serif text-lg font-medium text-[#3A2230]">{step.title}</h3>
            <p className="text-sm leading-relaxed text-[#3A2230]/70">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
