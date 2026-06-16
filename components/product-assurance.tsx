import { Lock, Undo2, Truck } from "lucide-react"
import { formatPriceClient } from "@/lib/format"
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping"
import { LEGAL_FACTS } from "@/lib/legal"
import { PaymentIcons } from "@/components/payment-icons"

/**
 * Réassurance JUSTE sous le CTA « Ajouter au panier ».
 *
 * Pourquoi (conversion) : lever les 3 freins de la décision d'achat au moment où
 * le doute est maximal — sécurité du paiement, possibilité de retour, coût de
 * livraison. Claims strictement prouvables : la fenêtre de rétractation vient de
 * la source légale (lib/legal.ts) — jamais un « 30 j » inventé ; le seuil de port
 * offert vient de lib/shipping.ts (cohérent avec la barre du panier).
 */
export function ProductAssurance({
  currencyCode = LEGAL_FACTS.currency,
  className = "",
}: {
  currencyCode?: string
  className?: string
}) {
  const items = [
    { icon: Lock, label: "Paiement sécurisé" },
    { icon: Undo2, label: `Retours sous ${LEGAL_FACTS.withdrawalDays}` },
    {
      icon: Truck,
      label: `Livraison offerte dès ${formatPriceClient(
        FREE_SHIPPING_THRESHOLD.toFixed(2),
        currencyCode
      )}`,
    },
  ]

  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <ul aria-label="Nos garanties" className="flex flex-wrap gap-x-5 gap-y-2">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-1.5 text-xs font-medium text-[#3A2230]/75">
            <Icon className="h-4 w-4 shrink-0 text-[#C76B86]" strokeWidth={1.75} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <PaymentIcons />
    </div>
  )
}
