import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Shopify sert les visuels produits depuis son CDN.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
}

export default nextConfig
