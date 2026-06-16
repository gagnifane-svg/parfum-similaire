import { MapPin, ShieldCheck, Truck, Lock, MessageCircle } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { COMPLIANCE_CONFIRMED, COMPLIANCE_SHORT } from "@/lib/compliance"

// Barre réassurance UNIQUE (fusion de l'ancienne TrustBar + bandeau) — sobre,
// DA claire, AUCUNE animation, pas de logos criards ni de moyens de paiement en
// premier plan. 1 ligne desktop / 2×2 mobile. Icônes ligne fine (lucide, 1.5).
//
// L'item conformité n'apparaît QUE si COMPLIANCE_CONFIRMED (cf. lib/compliance.ts).
// Tant que ce n'est pas confirmé par écrit, on affiche un item neutre prouvable
// (« Conseil & contact ») à la place — on n'affirme aucune norme.
type Item = { icon: LucideIcon; label: string }

const ITEMS: Item[] = COMPLIANCE_CONFIRMED
  ? [
      { icon: MapPin, label: "Fabriqué en France" },
      { icon: ShieldCheck, label: COMPLIANCE_SHORT },
      { icon: Truck, label: "Livraison 1-3 jours ouvrés" },
      { icon: Lock, label: "Paiement sécurisé" },
    ]
  : [
      { icon: MapPin, label: "Fabriqué en France" },
      { icon: Truck, label: "Livraison 1-3 jours ouvrés" },
      { icon: Lock, label: "Paiement sécurisé" },
      { icon: MessageCircle, label: "Conseil & contact" },
    ]

export function ReassuranceBar({
  variant = "default",
  className = "",
}: {
  /** "compact" : version resserrée pour le panier (2×2 partout). */
  variant?: "default" | "compact"
  className?: string
}) {
  const compact = variant === "compact"
  // gap-px + fond sombre léger = fins séparateurs entre cellules claires.
  const cols = compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"

  return (
    <section
      aria-label="Nos garanties"
      className={`grid ${cols} gap-px overflow-hidden rounded-2xl border border-[#3A2230]/10 bg-[#3A2230]/[0.06] ${className}`}
    >
      {ITEMS.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className={`flex items-center gap-2 bg-[#FFFBFD] ${compact ? "px-3 py-2.5" : "px-4 py-3.5"}`}
        >
          <Icon
            className={`shrink-0 text-[#C76B86] ${compact ? "h-4 w-4" : "h-[18px] w-[18px]"}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span
            className={`font-medium text-[#3A2230] ${
              compact ? "text-[11px] leading-tight" : "text-xs leading-tight sm:text-[13px]"
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </section>
  )
}
