import type { Metadata } from "next"
import { LegalPageLayout, LegalText, type LegalSection } from "@/components/legal-page"
import { LEGAL_ENTITY, LEGAL_HOST } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Parfum Similaire.",
  alternates: { canonical: "/mentions-legales" },
}

// Identité éditeur = données vérifiées (obligation LCEN). C'est le SEUL endroit du
// site où l'éditeur (GBI) est nommé. Le reste est placeholder juriste.
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-[#3A2230]/10 py-2 sm:flex-row sm:gap-4">
      <dt className="w-56 shrink-0 text-sm text-[#3A2230]/60">{label}</dt>
      <dd className="text-sm font-medium text-[#3A2230]">{value}</dd>
    </div>
  )
}

const SECTIONS: LegalSection[] = [
  {
    id: "editeur",
    title: "Éditeur du site",
    body: (
      <dl className="flex flex-col">
        <Row label="Raison sociale" value={LEGAL_ENTITY.name} />
        <Row label="Sigle" value={LEGAL_ENTITY.acronym} />
        <Row label="Forme juridique" value={LEGAL_ENTITY.legalForm} />
        <Row label="Capital social" value={LEGAL_ENTITY.capital} />
        <Row label="SIREN" value={LEGAL_ENTITY.siren} />
        <Row label="RCS" value={LEGAL_ENTITY.rcs} />
        <Row label="TVA intracommunautaire" value={LEGAL_ENTITY.vat} />
        <Row label="Siège social" value={LEGAL_ENTITY.address} />
        <Row label="Téléphone" value={LEGAL_ENTITY.phone} />
        <Row label="Site" value={LEGAL_ENTITY.site} />
      </dl>
    ),
  },
  {
    id: "directeur",
    title: "Directeur de la publication",
    body: (
      <p className="text-sm text-[#3A2230]/80">{LEGAL_ENTITY.publicationDirector}</p>
    ),
  },
  {
    id: "hebergeur",
    title: "Hébergeur",
    body: (
      <p className="text-sm text-[#3A2230]/80">
        Site : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.
        <br />
        Boutique et paiement : {LEGAL_HOST.name}, {LEGAL_HOST.details}.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p className="text-sm text-[#3A2230]/80">
        <a href={`mailto:${LEGAL_ENTITY.email}`} className="text-[#C76B86] hover:underline">
          {LEGAL_ENTITY.email}
        </a>
      </p>
    ),
  },
  {
    id: "propriete-intellectuelle",
    title: "Propriété intellectuelle",
    body: (
      <LegalText>
        <p>
          L&apos;ensemble des éléments du site (textes, photographies, illustrations, logo, mise en page) est la
          propriété de l&apos;éditeur ou de ses partenaires et est protégé par le droit de la propriété
          intellectuelle. Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite
          préalable est interdite.
        </p>
        <p>
          Nos parfums sont des créations originales. Les noms de parfums éventuellement cités sur le site le sont à
          seule fin de décrire une famille olfactive ; ils appartiennent à leurs titulaires respectifs, avec lesquels
          l&apos;éditeur n&apos;a aucun lien.
        </p>
      </LegalText>
    ),
  },
]

export default function MentionsLegalesPage() {
  return <LegalPageLayout title="Mentions légales" sections={SECTIONS} />
}
