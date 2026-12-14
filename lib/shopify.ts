import "server-only"
import { flaconOverride } from "@/lib/flacons"
import { descriptionOverride } from "@/lib/descriptions"
import { codeOf, publicSlug, publicTitle } from "@/lib/identity"
import { createStorefrontApiClient } from "@shopify/storefront-api-client"

/**
 * Client Storefront GraphQL.
 *
 * Le token est lu depuis .env.local SANS préfixe NEXT_PUBLIC_ : ce module est
 * marqué `server-only`, il ne peut donc jamais être importé dans un bundle
 * client. Les mutations panier sont exposées au client via des Server Actions
 * (app/actions/cart.ts), pas par import direct.
 */

const storeDomain = process.env.SHOPIFY_STORE_DOMAIN
const storefrontToken = process.env.SHOPIFY_STOREFRONT_TOKEN
const apiVersion = process.env.SHOPIFY_API_VERSION ?? "2026-01"

if (!storeDomain) {
  throw new Error("[Shopify] SHOPIFY_STORE_DOMAIN doit être défini (Vercel ou .env.local)")
}

type StorefrontResponse<T> = { data?: T; errors?: unknown }
type StorefrontClient = {
  request<T>(query: string, options?: { variables?: Record<string, unknown> }): Promise<StorefrontResponse<T>>
}

/**
 * Accès sans clé à la Storefront API (catalogue et panier publics).
 * Sert quand SHOPIFY_STOREFRONT_TOKEN n'est pas fourni à l'environnement — c'est le
 * cas des préversions Vercel, où la clé n'est enregistrée que pour la production.
 * Sans ce repli, toute préversion échouait à la compilation.
 */
function createTokenlessClient(domain: string): StorefrontClient {
  const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`
  return {
    async request<T>(query: string, options?: { variables?: Record<string, unknown> }) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ query, variables: options?.variables ?? {} }),
        })
        if (!res.ok) return { errors: `HTTP ${res.status}` }
        const json = (await res.json()) as StorefrontResponse<T>
        return { data: json.data, errors: json.errors }
      } catch (err) {
        return { errors: err }
      }
    },
  }
}

const client: StorefrontClient = storefrontToken
  ? (createStorefrontApiClient({
      storeDomain: `https://${storeDomain}`,
      apiVersion,
      publicAccessToken: storefrontToken,
    }) as unknown as StorefrontClient)
  : createTokenlessClient(storeDomain)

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
  products: {
    edges: Array<{ node: ProductNode }>
    pageInfo: { hasNextPage: boolean; endCursor: string | null }
  }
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
  query GetProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      edges { node { ${PRODUCT_FRAGMENT} } }
      pageInfo { hasNextPage endCursor }
    }
  }
`

const BEST_SELLERS_QUERY = `#graphql
  query GetBestSellers($first: Int!) {
    products(first: $first, sortKey: BEST_SELLING) {
      edges { node { ${PRODUCT_FRAGMENT} } }
      pageInfo { hasNextPage endCursor }
    }
  }
`

const PRODUCT_BY_HANDLE_QUERY = `#graphql
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FRAGMENT} }
  }
`

/** Adresse d'origine des photos, par code. Reste sur le serveur. */
const RAW_IMAGE_URLS = new Map<string, string>()

export async function getRawImageUrl(code: string): Promise<string | null> {
  if (!RAW_IMAGE_URLS.has(code)) await getProducts()
  return RAW_IMAGE_URLS.get(code) ?? null
}

function mapProduct(raw: ProductNode): Product {
  // Identité publique : code, famille et genre. Aucun nom de parfum tiers n'est
  // repris du titre ni de l'adresse Shopify.
  const code = codeOf(raw.title)
  const text = code ? descriptionOverride(code) : null
  const title = code ? publicTitle(code) : raw.title
  const node: ProductNode = {
    ...raw,
    title,
    handle: code ? publicSlug(code) : raw.handle,
    description: text ? text.text : raw.description,
    descriptionHtml: text ? text.html : raw.descriptionHtml,
    // Les fichiers image de Shopify portent parfois le nom du parfum d'origine :
    // le site les sert sous une adresse neutre (/flacon/F21), voir app/flacon.
    featuredImage: raw.featuredImage
      ? { ...raw.featuredImage, url: code ? `/flacon/${code}` : raw.featuredImage.url, altText: title }
      : raw.featuredImage,
    images: {
      edges: raw.featuredImage
        ? [{ node: { ...raw.featuredImage, url: code ? `/flacon/${code}` : raw.featuredImage.url, altText: title } }]
        : [],
    },
  }
  if (code && raw.featuredImage) RAW_IMAGE_URLS.set(code, raw.featuredImage.url)
  const override = flaconOverride(code)
  if (override) {
    const image: ProductImage = { url: override, altText: node.featuredImage?.altText ?? node.title, width: 1080, height: 1080 }
    return {
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      descriptionHtml: node.descriptionHtml,
      availableForSale: node.availableForSale,
      featuredImage: image,
      images: [image],
      priceRange: node.priceRange,
      variants: node.variants.edges.map(({ node: v }) => v),
    }
  }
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

/**
 * Récupère TOUT le catalogue (titre, description, prix, images, handle, variants).
 * La Storefront API pagine : on enchaîne les pages jusqu'à la dernière, sinon la
 * collection, le sitemap et les recommandations sont tronqués aux 50 premiers produits.
 */
export async function getProducts(pageSize = 100): Promise<Product[]> {
  const all: Product[] = []
  let after: string | null = null
  // Garde-fou : 20 pages max (2 000 produits) pour ne jamais boucler sans fin.
  for (let page = 0; page < 20; page++) {
    const result: ProductsQueryResult["products"] | null = await fetchProductsPage(pageSize, after)
    if (!result) break
    all.push(...result.edges.map(({ node }) => mapProduct(node)))
    if (!result.pageInfo.hasNextPage) break
    after = result.pageInfo.endCursor
  }
  return all
}

/** Meilleures ventes, dans l'ordre de Shopify (classement réel des ventes). */
export async function getBestSellers(first = 12): Promise<Product[]> {
  const { data, errors } = await client.request<ProductsQueryResult>(BEST_SELLERS_QUERY, {
    variables: { first },
  })
  if (errors) {
    console.error("[Shopify] getBestSellers:", errors)
    return []
  }
  return data?.products.edges.map(({ node }) => mapProduct(node)) ?? []
}

async function fetchProductsPage(
  first: number,
  after: string | null
): Promise<ProductsQueryResult["products"] | null> {
  const { data, errors } = await client.request<ProductsQueryResult>(PRODUCTS_QUERY, {
    variables: { first, after },
  })
  if (errors) {
    console.error("[Shopify] getProducts:", errors)
    return null
  }
  return data?.products ?? null
}

/** Récupère un produit par son handle (slug). `null` si introuvable. */
export async function getProductByHandle(handle: string): Promise<Product | null> {
  // Les adresses publiques sont calculées par le site : la fiche se retrouve
  // dans le catalogue, pas par l'adresse enregistrée dans Shopify.
  const products = await getProducts()
  return products.find((p) => p.handle === handle) ?? null
}

// ─── Panier (Storefront Cart API — checkoutCreate déprécié non utilisé) ──────

export type CartLine = {
  id: string
  quantity: number
  /** Montant de la ligne après remise automatique (offre en cours). */
  cost?: { totalAmount: Money }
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
        cost { totalAmount { amount currencyCode } }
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
  const { data, errors } = await client.request<CartCreateResult>(CART_CREATE_MUTATION)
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
  const { data, errors } = await client.request<CartLinesAddResult>(CART_LINES_ADD_MUTATION, {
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
  const { data, errors } = await client.request<CartLinesUpdateResult>(CART_LINES_UPDATE_MUTATION, {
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
  const { data, errors } = await client.request<CartLinesRemoveResult>(CART_LINES_REMOVE_MUTATION, {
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
  const { data, errors } = await client.request<CartQueryResult>(GET_CART_QUERY, {
    variables: { cartId },
  })
  if (errors || !data) {
    console.error("[Shopify] getCart:", errors)
    return null
  }
  return toCart(data.cart)
}

// ── Inscription à la lettre d'information ─────────────────────────────────
// L'adresse est enregistrée comme cliente Shopify avec consentement marketing :
// c'est ce qui déclenche l'e-mail de bienvenue de Shopify (code −10 %).
// Nécessite le jeton Storefront (autorisations « Clients »), présent en production.

const CUSTOMER_CREATE_MUTATION = `#graphql
  mutation NewsletterSignup($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { id }
      customerUserErrors { code field message }
    }
  }
`

type CustomerCreateResult = {
  customerCreate: {
    customer: { id: string } | null
    customerUserErrors: { code: string | null; field: string[] | null; message: string }[]
  } | null
}

export type NewsletterResult = { ok: true; already?: boolean } | { ok: false; error: string }

export function canSubscribeToNewsletter(): boolean {
  return Boolean(storefrontToken)
}

export async function subscribeToNewsletter(email: string): Promise<NewsletterResult> {
  if (!storefrontToken) return { ok: false, error: "not_configured" }
  // Mot de passe aléatoire, jamais communiqué : le compte client se gère par e-mail.
  const password = `${crypto.randomUUID()}${crypto.randomUUID()}`.slice(0, 40)
  try {
    const { data, errors } = await client.request<CustomerCreateResult>(CUSTOMER_CREATE_MUTATION, {
      variables: { input: { email, password, acceptsMarketing: true } },
    })
    if (errors) {
      console.error("[Newsletter] erreur Shopify:", JSON.stringify(errors))
      return { ok: false, error: "request_failed" }
    }
    const userErrors = data?.customerCreate?.customerUserErrors ?? []
    if (userErrors.length === 0 && data?.customerCreate?.customer) return { ok: true }
    // Adresse déjà connue de la boutique : on ne bloque pas le visiteur.
    if (userErrors.some((e) => e.code === "TAKEN" || e.code === "CUSTOMER_DISABLED")) {
      return { ok: true, already: true }
    }
    if (userErrors.some((e) => e.code === "INVALID" || e.field?.includes("email"))) {
      return { ok: false, error: "invalid_email" }
    }
    console.error("[Newsletter] refus Shopify:", JSON.stringify(userErrors))
    return { ok: false, error: "request_failed" }
  } catch (err) {
    console.error("[Newsletter] erreur réseau:", err)
    return { ok: false, error: "network_error" }
  }
}

// ── Blog ──────────────────────────────────────────────────────────────────
// Les articles restent rédigés et gérés dans Shopify ; le site les affiche.

export type Article = {
  handle: string
  title: string
  publishedAt: string
  excerpt: string | null
  image: { url: string; width: number | null; height: number | null; altText: string | null } | null
  contentHtml: string
}

const BLOG_HANDLE = "news"

const ARTICLES_QUERY = `#graphql
  query BlogArticles($handle: String!, $first: Int!, $after: String) {
    blog(handle: $handle) {
      articles(first: $first, after: $after, sortKey: PUBLISHED_AT, reverse: true) {
        pageInfo { hasNextPage endCursor }
        nodes {
          handle title publishedAt excerpt
          image { url width height altText }
          contentHtml
        }
      }
    }
  }
`

type ArticlesResult = {
  blog: {
    articles: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: Article[] }
  } | null
}

async function fetchArticlesPage(after: string | null) {
  const { data, errors } = await client.request<ArticlesResult>(ARTICLES_QUERY, {
    variables: { handle: BLOG_HANDLE, first: 100, after },
  })
  if (errors) throw new Error(`Shopify (blog) : ${JSON.stringify(errors)}`)
  return data?.blog?.articles ?? null
}

export async function getArticles(): Promise<Article[]> {
  const all: Article[] = []
  let after: string | null = null
  for (let page = 0; page < 10; page++) {
    const result: NonNullable<ArticlesResult["blog"]>["articles"] | null = await fetchArticlesPage(after)
    if (!result) break
    all.push(...result.nodes)
    if (!result.pageInfo.hasNextPage) break
    after = result.pageInfo.endCursor
  }
  return all
}
