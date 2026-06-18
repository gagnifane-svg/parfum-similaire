import "server-only"
import { createStorefrontApiClient } from "@shopify/storefront-api-client"
import { getCode } from "@/lib/recommendations"

/**
 * Client Storefront GraphQL.
 *
 * Le token est lu depuis .env.local SANS préfixe NEXT_PUBLIC_ : ce module est
 * marqué `server-only`, il ne peut donc jamais être importé dans un bundle
 * client. Les mutations panier sont exposées au client via des Server Actions
 * (app/actions/cart.ts), pas par import direct.
 */

/**
 * Client Storefront en validation LAZY.
 *
 * La lecture des variables d'env et le `throw` se font à la PREMIÈRE requête réelle,
 * pas à l'import du module : un import au build (ex. prérendu de app/sitemap.ts) ne
 * plante donc plus quand l'env est absent. L'erreur explicite reste levée à l'exécution
 * si les variables manquent vraiment. Aucune valeur par défaut inventée (sauf la version
 * d'API, optionnelle et déjà documentée).
 */
let _client: ReturnType<typeof createStorefrontApiClient> | null = null

function getClient() {
  if (_client) return _client
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN
  const storefrontToken = process.env.SHOPIFY_STOREFRONT_TOKEN
  if (!storeDomain || !storefrontToken) {
    throw new Error(
      "[Shopify] SHOPIFY_STORE_DOMAIN et SHOPIFY_STOREFRONT_TOKEN doivent être définis dans l'environnement"
    )
  }
  _client = createStorefrontApiClient({
    storeDomain: `https://${storeDomain}`,
    apiVersion: process.env.SHOPIFY_API_VERSION ?? "2025-01",
    publicAccessToken: storefrontToken,
  })
  return _client
}

// ─── Types domaine ──────────────────────────────────────────────────────────

export type Money = {
  amount: string
  currencyCode: string
}

export type ProductImage = {
  url: string
  altText: string | null
  width: number | null
  height: number | null
}

export type ProductVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: Money
}

export type Product = {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  featuredImage: ProductImage | null
  images: ProductImage[]
  priceRange: {
    minVariantPrice: Money
    maxVariantPrice: Money
  }
  variants: ProductVariant[]
  availableForSale: boolean
}

// ─── Types bruts GraphQL (edges/nodes) ──────────────────────────────────────

type ImageNode = {
  url: string
  altText: string | null
  width: number | null
  height: number | null
}

type VariantNode = {
  id: string
  title: string
  availableForSale: boolean
  price: Money
}

type ProductNode = {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  availableForSale: boolean
  featuredImage: ImageNode | null
  images: { edges: Array<{ node: ImageNode }> }
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money }
  variants: { edges: Array<{ node: VariantNode }> }
}

type ProductsQueryResult = {
  products: { edges: Array<{ node: ProductNode }> }
}

type ProductByHandleQueryResult = {
  product: ProductNode | null
}

// ─── Fragment produit partagé ───────────────────────────────────────────────

const PRODUCT_FRAGMENT = `
  id
  handle
  title
  description
  descriptionHtml
  availableForSale
  featuredImage { url altText width height }
  images(first: 10) {
    edges { node { url altText width height } }
  }
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  variants(first: 50) {
    edges {
      node {
        id
        title
        availableForSale
        price { amount currencyCode }
      }
    }
  }
`

const PRODUCTS_QUERY = `#graphql
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges { node { ${PRODUCT_FRAGMENT} } }
    }
  }
`

const PRODUCT_BY_HANDLE_QUERY = `#graphql
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FRAGMENT} }
  }
`

function mapProduct(node: ProductNode): Product {
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    availableForSale: node.availableForSale,
    featuredImage: node.featuredImage,
    images: node.images.edges.map(({ node: img }) => img),
    priceRange: node.priceRange,
    variants: node.variants.edges.map(({ node: v }) => v),
  }
}

/** Récupère le catalogue : titre, description, prix, images, handle, variants. */
export async function getProducts(first = 50): Promise<Product[]> {
  const { data, errors } = await getClient().request<ProductsQueryResult>(PRODUCTS_QUERY, {
    variables: { first },
  })
  if (errors) {
    console.error("[Shopify] getProducts:", errors)
    return []
  }
  if (!data) return []
  return data.products.edges.map(({ node }) => mapProduct(node))
}

/** Récupère un produit par son handle (slug). `null` si introuvable. */
export async function getProductByHandle(handle: string): Promise<Product | null> {
  const { data, errors } = await getClient().request<ProductByHandleQueryResult>(
    PRODUCT_BY_HANDLE_QUERY,
    { variables: { handle } }
  )
  if (errors) {
    console.error("[Shopify] getProductByHandle:", errors)
    return null
  }
  return data?.product ? mapProduct(data.product) : null
}

// ─── Mapping code interne → handle (server-only — pour la recherche) ─────────

/**
 * Table `code → handle` du catalogue interne (ex. "H06" → "parfum-inspire-a-allure").
 *
 * Construite depuis les titres Shopify (« Parfum - H06 | … ») via `getCode()`.
 * Sert à relier un résultat de recherche (dataset curé, indexé par code) à la
 * fiche PDP EXISTANTE `/produit/[handle]`, sans jamais utiliser le `handle_url`
 * du dataset (ancien domaine, non fiable). Mémoïsée au niveau module : un seul
 * appel Storefront par process (le catalogue bouge rarement).
 */
let _codeToHandle: Promise<Map<string, string>> | null = null

export function getCodeToHandleMap(): Promise<Map<string, string>> {
  if (_codeToHandle) return _codeToHandle
  _codeToHandle = (async () => {
    const products = await getProducts(250)
    const map = new Map<string, string>()
    for (const p of products) {
      const code = getCode(p.title)
      if (code) map.set(code, p.handle)
    }
    return map
  })()
  return _codeToHandle
}

// ─── Panier (Storefront Cart API — checkoutCreate déprécié non utilisé) ──────

export type CartLine = {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    price: Money
    product: {
      title: string
      handle: string
      featuredImage: { url: string; altText: string | null } | null
    }
  }
}

export type Cart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: Money
    totalAmount: Money
  }
  lines: CartLine[]
}

type CartNode = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: { subtotalAmount: Money; totalAmount: Money }
  lines: { edges: Array<{ node: CartLine }> }
} | null

type CartMutationPayload = {
  cart: CartNode
  userErrors: Array<{ field: string[] | null; message: string }>
}

type CartCreateResult = { cartCreate: CartMutationPayload }
type CartLinesAddResult = { cartLinesAdd: CartMutationPayload }
type CartLinesUpdateResult = { cartLinesUpdate: CartMutationPayload }
type CartLinesRemoveResult = { cartLinesRemove: CartMutationPayload }
type CartQueryResult = { cart: CartNode }

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
  lines(first: 100) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            product {
              title
              handle
              featuredImage { url altText }
            }
          }
        }
      }
    }
  }
`

const CART_CREATE_MUTATION = `#graphql
  mutation CartCreate {
    cartCreate(input: {}) {
      cart { ${CART_FIELDS} }
      userErrors { field message }
    }
  }
`

const CART_LINES_ADD_MUTATION = `#graphql
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ${CART_FIELDS} }
      userErrors { field message }
    }
  }
`

const CART_LINES_UPDATE_MUTATION = `#graphql
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ${CART_FIELDS} }
      userErrors { field message }
    }
  }
`

const CART_LINES_REMOVE_MUTATION = `#graphql
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ${CART_FIELDS} }
      userErrors { field message }
    }
  }
`

const GET_CART_QUERY = `#graphql
  query GetCart($cartId: ID!) {
    cart(id: $cartId) { ${CART_FIELDS} }
  }
`

function toCart(node: CartNode): Cart | null {
  if (!node) return null
  return {
    id: node.id,
    checkoutUrl: node.checkoutUrl,
    totalQuantity: node.totalQuantity,
    cost: node.cost,
    lines: node.lines.edges.map(({ node: line }) => line),
  }
}

function logUserErrors(scope: string, payload: CartMutationPayload): boolean {
  if (payload.userErrors.length > 0) {
    console.error(`[Shopify] ${scope} userErrors:`, payload.userErrors)
    return true
  }
  return false
}

/** Crée un panier Shopify vide. */
export async function cartCreate(): Promise<Cart | null> {
  const { data, errors } = await getClient().request<CartCreateResult>(CART_CREATE_MUTATION)
  if (errors || !data) {
    console.error("[Shopify] cartCreate:", errors)
    return null
  }
  if (logUserErrors("cartCreate", data.cartCreate)) return null
  return toCart(data.cartCreate.cart)
}

/** Ajoute (ou incrémente) une variante au panier. */
export async function cartLinesAdd(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<Cart | null> {
  const { data, errors } = await getClient().request<CartLinesAddResult>(CART_LINES_ADD_MUTATION, {
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  })
  if (errors || !data) {
    console.error("[Shopify] cartLinesAdd:", errors)
    return null
  }
  if (logUserErrors("cartLinesAdd", data.cartLinesAdd)) return null
  return toCart(data.cartLinesAdd.cart)
}

/** Met à jour la quantité d'une ligne existante. */
export async function cartLinesUpdate(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<Cart | null> {
  const { data, errors } = await getClient().request<CartLinesUpdateResult>(CART_LINES_UPDATE_MUTATION, {
    variables: { cartId, lines: [{ id: lineId, quantity }] },
  })
  if (errors || !data) {
    console.error("[Shopify] cartLinesUpdate:", errors)
    return null
  }
  if (logUserErrors("cartLinesUpdate", data.cartLinesUpdate)) return null
  return toCart(data.cartLinesUpdate.cart)
}

/** Retire une ligne du panier. */
export async function cartLinesRemove(cartId: string, lineId: string): Promise<Cart | null> {
  const { data, errors } = await getClient().request<CartLinesRemoveResult>(CART_LINES_REMOVE_MUTATION, {
    variables: { cartId, lineIds: [lineId] },
  })
  if (errors || !data) {
    console.error("[Shopify] cartLinesRemove:", errors)
    return null
  }
  if (logUserErrors("cartLinesRemove", data.cartLinesRemove)) return null
  return toCart(data.cartLinesRemove.cart)
}

/** Récupère un panier par ID. `null` si expiré / introuvable. */
export async function getCart(cartId: string): Promise<Cart | null> {
  const { data, errors } = await getClient().request<CartQueryResult>(GET_CART_QUERY, {
    variables: { cartId },
  })
  if (errors || !data) {
    console.error("[Shopify] getCart:", errors)
    return null
  }
  return toCart(data.cart)
}
