import { getRawImageUrl } from "@/lib/shopify"

export const revalidate = 86400

/**
 * Sert la photo d'un parfum sous une adresse neutre (/flacon/F21). Les fichiers
 * d'origine, chez Shopify, portent parfois le nom d'un parfum tiers : leur
 * adresse ne doit pas apparaître dans les pages.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  if (!/^[FHM]\d{2,3}$/.test(code)) return new Response("Not found", { status: 404 })
  const source = await getRawImageUrl(code)
  if (!source) return new Response("Not found", { status: 404 })
  const upstream = await fetch(source, { next: { revalidate: 86400 } })
  if (!upstream.ok || !upstream.body) return new Response("Not found", { status: 404 })
  return new Response(upstream.body, {
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800",
    },
  })
}
