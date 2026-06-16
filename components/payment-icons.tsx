/**
 * Logos des moyens de paiement (SVG inline, ~0 ko réseau, pas de layout shift).
 *
 * Pourquoi (conversion) : sur du parfum « dupe » à prix bas, voir des moyens de
 * paiement connus (Visa, Mastercard, PayPal…) lève le doute « est-ce un vrai
 * site ? » mieux qu'un texte. Preuve de légitimité au moment de la décision.
 *
 * ⚠️ Cette liste DOIT refléter les moyens réellement actifs dans Shopify Payments.
 * Apple Pay n'est inclus que si activé côté Shopify (sinon le retirer de DEFAULT).
 */

type Method = "visa" | "mastercard" | "paypal" | "applepay"

const DEFAULT_METHODS: Method[] = ["visa", "mastercard", "paypal", "applepay"]

const LABELS: Record<Method, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  paypal: "PayPal",
  applepay: "Apple Pay",
}

const CHIP = "shrink-0 rounded-[3px] border border-[#3A2230]/10 bg-white"

function Mark({ method }: { method: Method }) {
  switch (method) {
    case "visa":
      return (
        <svg className={CHIP} width="32" height="20" viewBox="0 0 32 20" aria-hidden="true">
          <text
            x="16" y="14" textAnchor="middle"
            fontFamily="Arial, sans-serif" fontSize="9" fontStyle="italic" fontWeight="700"
            fill="#1A1F71"
          >
            VISA
          </text>
        </svg>
      )
    case "mastercard":
      return (
        <svg className={CHIP} width="32" height="20" viewBox="0 0 32 20" aria-hidden="true">
          <circle cx="13" cy="10" r="6" fill="#EB001B" />
          <circle cx="19" cy="10" r="6" fill="#F79E1B" fillOpacity="0.9" />
        </svg>
      )
    case "paypal":
      return (
        <svg className={CHIP} width="32" height="20" viewBox="0 0 32 20" aria-hidden="true">
          <text
            x="16" y="14" textAnchor="middle"
            fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="700"
            fill="#003087"
          >
            Pay
            <tspan fill="#009CDE">Pal</tspan>
          </text>
        </svg>
      )
    case "applepay":
      return (
        <svg className={CHIP} width="32" height="20" viewBox="0 0 32 20" aria-hidden="true">
          {/* glyphe pomme stylisé + « Pay » */}
          <path
            d="M9.1 7.2c.3-.4.5-.9.4-1.4-.4 0-.9.3-1.2.7-.3.3-.5.8-.4 1.3.5 0 .9-.3 1.2-.6Zm.4.7c-.7 0-1.2.4-1.5.4-.3 0-.8-.4-1.3-.4-.7 0-1.3.4-1.6 1-.7 1.2-.2 3 .5 4 .3.5.7 1 1.2 1 .5 0 .7-.3 1.3-.3.6 0 .7.3 1.3.3.5 0 .9-.5 1.2-1 .2-.3.3-.6.4-.7-.9-.3-1-1.6-.2-2.2-.4-.6-1-.8-1-.8Z"
            fill="#3A2230"
          />
          <text x="20" y="14" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="600" fill="#3A2230">
            Pay
          </text>
        </svg>
      )
  }
}

export function PaymentIcons({
  methods = DEFAULT_METHODS,
  className = "",
}: {
  methods?: Method[]
  className?: string
}) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <span className="sr-only">
        Moyens de paiement acceptés : {methods.map((m) => LABELS[m]).join(", ")}
      </span>
      {methods.map((m) => (
        <Mark key={m} method={m} />
      ))}
    </div>
  )
}
