"use client"

import { useEffect } from "react"

// Registra o service worker do PWA. Só roda em produção para não interferir
// no hot-reload durante o desenvolvimento.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator) ||
      process.env.NODE_ENV !== "production"
    ) {
      return
    }
    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // falha silenciosa: o app funciona sem SW
      })
    }
    window.addEventListener("load", register)
    return () => window.removeEventListener("load", register)
  }, [])

  return null
}
