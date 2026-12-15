import type { NextConfig } from "next"

const SHOP_URL = "https://boutique.parfum-similaire.com"

const nextConfig: NextConfig = {
  images: {
    // 15/12/2026 : le quota d'optimisation d'images Vercel était épuisé (erreur
    // 402, photos absentes sur tout le site). Les visuels sont déjà légers
    // (~60 Ko), on les sert donc tels quels, sans passer par ce service.
    unoptimized: true,
    // Shopify sert les visuels produits depuis son CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
  },

  async redirects() {
    return [
      // 1. Une seule adresse pour Google : sans www -> www.
      {
        source: "/:path*",
        has: [{ type: "host", value: "parfum-similaire.com" }],
        destination: "https://www.parfum-similaire.com/:path*",
        permanent: true,
      },

      // 2. Anciennes adresses Shopify encore connues de Google et des clients.
      //    Les fiches gardent le même identifiant : /products/x -> /produit/x.
      { source: "/products/:handle", destination: "/produit/:handle", permanent: true },
      { source: "/collections/:collection/products/:handle", destination: "/produit/:handle", permanent: true },
      { source: "/collections/homme", destination: "/produits?genre=homme", permanent: true },
      { source: "/collections/femme", destination: "/produits?genre=femme", permanent: true },
      { source: "/collections/unisexe", destination: "/produits?genre=mixte", permanent: true },
      { source: "/collections/mixtes", destination: "/produits?genre=mixte", permanent: true },
      { source: "/collections/mixte", destination: "/produits?genre=mixte", permanent: true },
      { source: "/collections", destination: "/produits", permanent: true },
      { source: "/collections/:path*", destination: "/produits", permanent: true },
      { source: "/recherche", destination: "/produits", permanent: false },

      // 3. Ce qui vit sur la boutique Shopify : blog, pages, panier, compte, recherche.
      // Le blog est désormais affiché par le site : les anciennes adresses y renvoient.
      { source: "/blog/choisir-un-parfum-en-ligne", destination: "/blog/quel-parfum-offrir", permanent: true },
      { source: "/blogs/:blog/:handle", destination: "/blog/:handle", permanent: true },
      { source: "/blogs/:path*", destination: "/blog", permanent: true },
      { source: "/pages/:path*", destination: `${SHOP_URL}/pages/:path*`, permanent: true },
      { source: "/policies/:path*", destination: `${SHOP_URL}/policies/:path*`, permanent: true },
      { source: "/account/:path*", destination: `${SHOP_URL}/account/:path*`, permanent: false },
      { source: "/account", destination: `${SHOP_URL}/account`, permanent: false },
      { source: "/cart", destination: `${SHOP_URL}/cart`, permanent: false },
      { source: "/checkout", destination: `${SHOP_URL}/checkout`, permanent: false },
      { source: "/search", destination: `${SHOP_URL}/search`, permanent: false },
    ]
  },
}

export default nextConfig
