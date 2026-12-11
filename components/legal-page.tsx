import type { ReactNode } from "react"

// Squelette de page légale — STRUCTURE uniquement. Le contenu juridique est rédigé
// et validé par un juriste : partout où il manque, on affiche un placeholder
// [TEXTE JURISTE]. Aucun texte légal inventé ici.

export type LegalSection = {
  id: string
  title: string
  /** Contenu factuel déjà vérifié (ex. identité éditeur). Sinon placeholder juriste. */
  body?: ReactNode
  /** Données vérifiées fournies au juriste comme note de préparation (pas du texte publié). */
  prepNote?: ReactNode
}

export function LegalText({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#3A2230]/80 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5">
      {children}
    </div>
  )
}

function JuristePlaceholder() {
  return (
    <div className="rounded-xl border border-dashed border-[#C76B86]/40 bg-[#FDEFF4]/40 px-4 py-3 text-sm text-[#3A2230]/55">
      [TEXTE JURISTE — à rédiger et valider]
    </div>
  )
}

export function LegalPageLayout({
  title,
  sections,
}: {
  title: string
  sections: LegalSection[]
}) {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="font-serif text-3xl font-medium text-[#3A2230] sm:text-4xl">{title}</h1>
      </header>

      {sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="flex flex-col gap-3">
          <h2 id={section.id} className="font-serif text-xl font-medium text-[#3A2230] sm:text-2xl">
            {section.title}
          </h2>
          {/* `prepNote` = note INTERNE de préparation pour le juriste. Volontairement
              NON rendue côté public (elle reste dans les données comme documentation
              de travail). On n'affiche au visiteur que le contenu réel ou, à défaut,
              l'encadré [TEXTE JURISTE]. */}
          {section.body ?? <JuristePlaceholder />}
        </section>
      ))}
    </article>
  )
}
