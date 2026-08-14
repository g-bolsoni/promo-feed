"use client"

import { useEffect, useState } from "react"
import { Download, X } from "lucide-react"

import { Button } from "@/components/ui/button"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

const DISMISS_KEY = "pwa-install-dismissed"

export function InstallPwaPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.sessionStorage.getItem(DISMISS_KEY)) return

    function onBeforeInstall(e: Event) {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
      setVisible(true)
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstall)
    return () =>
      window.removeEventListener("beforeinstallprompt", onBeforeInstall)
  }, [])

  function dismiss() {
    setVisible(false)
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1")
    } catch {
      // ignore
    }
  }

  async function install() {
    if (!deferred) return
    await deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:inset-x-auto sm:right-4 sm:max-w-sm">
      <div className="flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-lg">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Download className="size-5" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Instalar o app</p>
          <p className="text-xs text-muted-foreground text-pretty">
            Acesse as promoções mais rápido direto da tela inicial.
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" onClick={install}>
            Instalar
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={dismiss}
            aria-label="Dispensar"
          >
            <X className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
