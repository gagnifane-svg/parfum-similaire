import { Truck, ShieldCheck, MessageCircle } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type TrustItem = { icon: LucideIcon; title: string; text: string }

const items: TrustItem[] = [
  {
    icon: Truck,
    title: "Livraison soignée",
    text: "Vos flacons expédiés avec soin et protégés pour le transport.",
  },
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé",
    text: "Paiement et encaissement gérés par Shopify.",
  },
  {
    icon: MessageCircle,
    title: "Conseil & contact",
    text: "Besoin d'aide pour choisir un profil olfactif ? On vous oriente.",
  },
  // TODO(légal) — N'AJOUTER QUE SI CONFIRMÉ par le client. Ne pas inventer une origine.
  // import { MapPin } from "lucide-react"
  // { icon: MapPin, title: "Conçu en France", text: "Composé et conditionné en France." },
]

export function TrustBar() {
  return (
    <section aria-label="Nos engagements" className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {items.map(({ icon: Icon, title, text }) => (
        <div
          key={title}
          className="flex items-start gap-3 rounded-2xl border border-[#3A2230]/10 bg-white/60 p-5"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FDEFF4] text-[#C76B86]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#3A2230]">{title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#3A2230]/70">{text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
