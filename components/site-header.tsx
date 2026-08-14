import { Zap } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Zap className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight">PromoTech</span>
          <span className="text-[11px] text-muted-foreground">
            promoções de tecnologia
          </span>
        </div>
      </div>
    </header>
  )
}
