import type { Metadata } from "next"
import { ChevronDown } from "lucide-react"
import { FAQ_SECTIONS, FAQ_ITEMS } from "@/lib/faq"
import { LEGAL_ENTITY } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Fabrication française, conformité, parfums d'inspiration, tenue, livraison et retours : les réponses aux questions fréquentes sur nos eaux de parfum fabriquées en France.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Questions fréquentes · Parfum Similaire",
    description:
      "Fabrication française, conformité, parfums d'inspiration, tenue, livraison et retours.",
  },
}

// Schema FAQPage — construit à partir de la MÊME source que le texte visible
// (lib/faq.ts) : le JSON-LD reflète donc exactement la page (exigence Google).
const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

export default function FaqPage() {
  return (
    <div className="flex flex-col gap-10">
      <script
        type="application/ld+json"
        // JSON-LD maîtrisé (données internes), strictement égal au texte affiché.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />

      <header className="max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#C76B86]">Aide</p>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">
          Questions fréquentes
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#3A2230]/80 sm:text-base">
          Tout ce qu&apos;il faut savoir avant de commander : fabrication en France, conformité,
          parfums d&apos;inspiration, tenue et livraison. Une question sans réponse&nbsp;?{" "}
          <a
            href={`mailto:${LEGAL_ENTITY.email}`}
            className="font-medium text-[#C76B86] hover:underline"
          >
            Écrivez-nous
          </a>
          .
        </p>
      </header>

      {FAQ_SECTIONS.map((section) => (
        <section key={section.id} aria-labelledby={`faq-${section.id}`}>
          <h2
            id={`faq-${section.id}`}
            className="mb-4 font-serif text-xl font-medium text-[#3A2230] sm:text-2xl"
          >
            {section.title}
          </h2>
          <div className="flex flex-col gap-3">
            {section.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[#3A2230]/10 bg-white/60 px-5 [&_summary]:list-none [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4">
                  <h3 className="text-sm font-semibold text-[#3A2230] sm:text-base">{item.q}</h3>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#C76B86] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-[#3A2230]/80">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
