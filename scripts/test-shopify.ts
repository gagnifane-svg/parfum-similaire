/**
 * Test isolé de la connexion Storefront API.
 *
 * Lancer : pnpm test:shopify
 *
 * Charge .env.local, appelle getProducts(), et en cas de catalogue vide / erreur
 * effectue une requête brute pour révéler le code HTTP exact renvoyé par Shopify :
 *   - 401 / 403 → token invalide ou scope manquant
 *   - 404       → Storefront API non activée sur la boutique
 *   - 200 vide  → produits non publiés sur le canal « Headless / Storefront »
 */

// 1) Charger les variables AVANT d'importer lib/shopify (qui les lit au chargement).
process.loadEnvFile(".env.local")

// Version supportée connue, pour distinguer « version obsolète » de « API non activée ».
const FALLBACK_SUPPORTED_VERSION = "2026-01"

async function probe(domain: string, token: string, version: string): Promise<number> {
  const url = `https://${domain}/api/${version}/graphql.json`
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query: "{ shop { name } products(first: 1) { edges { node { title } } } }" }),
  })
  const bodyText = await res.text()
  console.error(`[diag] api ${version} → HTTP ${res.status} ${res.statusText} | ${bodyText.slice(0, 200)}`)
  return res.status
}

async function rawDiagnostic(): Promise<void> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN
  const version = process.env.SHOPIFY_API_VERSION ?? "2025-01"

  if (!domain || !token) {
    console.error("[diag] Variables manquantes dans .env.local")
    return
  }

  const status = await probe(domain, token, version)

  // Si la version configurée échoue, vérifier avec une version supportée.
  let statusSupported = status
  if (version !== FALLBACK_SUPPORTED_VERSION) {
    statusSupported = await probe(domain, token, FALLBACK_SUPPORTED_VERSION)
  }

  if (status === 401 || status === 403 || statusSupported === 401 || statusSupported === 403) {
    console.error("[diag] → Token Storefront invalide ou scope manquant (401/403).")
  } else if (statusSupported === 404) {
    console.error("[diag] → 404 même sur une version supportée : Storefront API non activée pour cette boutique.")
  } else if (status === 404 && statusSupported === 200) {
    console.error(`[diag] → La version configurée (${version}) est obsolète. Utiliser ${FALLBACK_SUPPORTED_VERSION}+.`)
  } else if (statusSupported === 200) {
    console.error("[diag] → 200 : l'API répond. Catalogue vide = produits non publiés sur le canal Storefront/Headless.")
  }
}

async function main(): Promise<void> {
  // 2) Import dynamique : garantit que process.env est rempli au moment où
  //    lib/shopify lit les variables.
  const { getProducts } = await import("../lib/shopify")

  let products: Awaited<ReturnType<typeof getProducts>> = []
  try {
    products = await getProducts()
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`[test] getProducts a levé une exception : ${message}`)
  }

  console.log(`Produits trouvés : ${products.length}`)

  if (products.length === 0) {
    console.error("[test] Catalogue vide → diagnostic bas niveau :")
    await rawDiagnostic()
    process.exitCode = 1
    return
  }

  for (const product of products.slice(0, 3)) {
    const firstVariant = product.variants[0]
    const variantId = firstVariant?.id ?? "(aucune variante)"
    const price = firstVariant
      ? `${firstVariant.price.amount} ${firstVariant.price.currencyCode}`
      : `${product.priceRange.minVariantPrice.amount} ${product.priceRange.minVariantPrice.currencyCode}`
    console.log(`- ${product.title} | ${variantId} | ${price}`)
  }
}

void main()
