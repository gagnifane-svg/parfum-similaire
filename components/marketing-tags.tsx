"use client"

import { useEffect, useRef, useState } from "react"
import Script from "next/script"
import { usePathname } from "next/navigation"
import { CONSENT_CHANGE_EVENT, CROSS_DOMAINS, GA4_ID, META_PIXEL_ID, hasConsent } from "@/lib/tracking"

/**
 * Charge Google Analytics 4 et le pixel Meta UNIQUEMENT après « Accepter ».
 * Sans identifiant configuré (variables Vercel), ne rend rien.
 */
export function MarketingTags() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    setAllowed(hasConsent())
    const update = () => setAllowed(hasConsent())
    window.addEventListener(CONSENT_CHANGE_EVENT, update)
    window.addEventListener("storage", update)
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, update)
      window.removeEventListener("storage", update)
    }
  }, [])

  // Pixel Meta : une page vue à chaque changement de page (navigation sans rechargement).
  // GA4 le fait seul (mesure améliorée, historique du navigateur).
  const pathname = usePathname()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (allowed) window.fbq?.("track", "PageView")
  }, [pathname, allowed])

  if (!allowed) return null

  return (
    <>
      {GA4_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA4_ID}', { linker: { domains: ${JSON.stringify(CROSS_DOMAINS)} } });`}
          </Script>
        </>
      ) : null}
      {META_PIXEL_ID ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
      ) : null}
    </>
  )
}
