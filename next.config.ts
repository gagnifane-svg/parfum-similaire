import type { NextConfig } from "next"

// Indexable UNIQUEMENT en production Vercel. Tout autre environnement (Preview/staging,
// dev) est mis en noindex. VERCEL_ENV vaut "production" | "preview" | "development".
const isProd = process.env.VERCEL_ENV === "production"

const nextConfig: NextConfig = {
  images: {
    // Shopify sert les visuels produits depuis son CDN.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
  // Couche 1 du noindex : en-tête HTTP appliqué à TOUTES les routes (couvre aussi
  // robots.txt et sitemap.xml). Désactivé en production pour rester indexable.
  async headers() {
    if (isProd) return []
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ]
  },
}

export default nextConfig
