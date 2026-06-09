# Parfum Similaire — Next.js + Shopify Storefront

Site Next.js (App Router) connecté à Shopify via la **Storefront API**.
Architecture reprise de `label-ethyl-v2`, avec une différence : le token Storefront
reste **côté serveur** (Server Actions), il n'est jamais inclus dans le bundle client.

## Démarrage

```bash
pnpm install
cp .env.example .env.local   # puis renseigner les valeurs Shopify
pnpm dev
```

## Variables d'environnement (`.env.local`, jamais commité)

| Variable | Rôle |
|---|---|
| `SHOPIFY_STORE_DOMAIN` | ex. `parfum-similaire-com.myshopify.com` |
| `SHOPIFY_STOREFRONT_TOKEN` | token d'accès Storefront (public) |
| `SHOPIFY_API_VERSION` | optionnel, défaut `2025-01` |

> Pas de préfixe `NEXT_PUBLIC_` : `lib/shopify.ts` est marqué `server-only`.
> Les mutations panier passent par `app/actions/cart.ts` (Server Actions).

## Shopify — cache SSG après changement d'environnement

Les pages produits sont en SSG (revalidate). Si une variable Shopify
change (`SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_TOKEN`,
`SHOPIFY_API_VERSION`), ou si un build a tourné pendant que l'API était
KO, le dossier `.next` peut contenir des pages « cuites » vides : le fetch
remonte 50 produits mais les pages restent vides.

Réflexe : après tout changement d'environnement Shopify, purger et
rebuild :

```bash
rm -rf .next && pnpm build
```

Vérifier la connexion isolément (sans cache) :

```bash
pnpm test:shopify   # → doit afficher "Produits trouvés : 50"
```

## Architecture

| Fichier | Rôle |
|---|---|
| `lib/shopify.ts` | Client Storefront + `getProducts`, `getProductByHandle`, panier (`cartCreate`, `cartLinesAdd/Update/Remove`, `getCart`). Pas de `checkoutCreate` (déprécié). |
| `lib/products.ts` | Source produits (remplace les données statiques) via `getProducts`, mémoïsée avec `cache()`. |
| `app/actions/cart.ts` | Server Actions panier (frontière client → serveur). |
| `contexts/cart-context.tsx` | `CartProvider` : persiste le `cartId` dans `localStorage` avec expiration (10 j), redirection unique vers `checkoutUrl`. |
| `components/cart-drawer.tsx` | Drawer panier multi-lignes. |
| `app/produit/[handle]/page.tsx` | Fiche produit (Server Component) + `generateMetadata` + `generateStaticParams`. |

## Checkout

Le panier renvoie `checkoutUrl` (checkout hébergé Shopify). Le bouton « Commander »
fait **une seule** redirection finale vers cette URL.
