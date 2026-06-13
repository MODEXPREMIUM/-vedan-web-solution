import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const GA_ID = import.meta.env.VITE_GA_ID

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
    dataLayer: unknown[]
  }
}

let gaLoaded = false

// Google Analytics Script Loader — loads once per page session
// No cleanup on unmount to avoid removing scripts in StrictMode double-mount
// and to keep GA running for the entire page session.
export function AnalyticsScript() {
  useEffect(() => {
    if (!GA_ID || GA_ID === 'G-XXXXXXXXXX' || gaLoaded) return
    gaLoaded = true

    const script1 = document.createElement('script')
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    script1.async = true
    document.head.appendChild(script1)

    const script2 = document.createElement('script')
    script2.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_ID}', {
        page_path: window.location.pathname,
      });
    `
    document.head.appendChild(script2)
  }, [])

  return null
}

// Track page views on route changes
export function usePageTracking() {
  const location = useLocation()

  useEffect(() => {
    if (!GA_ID || GA_ID === 'G-XXXXXXXXXX' || typeof window.gtag !== 'function') return

    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [location])
}
