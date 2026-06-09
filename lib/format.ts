/**
 * Formatage de prix partagé client + serveur (aucune dépendance server-only).
 */
export function formatPriceClient(amount: string, currencyCode: string): string {
  const value = Number.parseFloat(amount)
  if (Number.isNaN(value)) return `${amount} ${currencyCode}`
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode,
  }).format(value)
}
