import { cn } from "@/lib/utils"

interface AdSlotProps {
  position: "feed-inline" | "sidebar" | "footer"
  className?: string
}

// Placeholder de anúncio. A integração real do Google AdSense entra depois;
// por enquanto renderiza apenas um espaço reservado identificado.
export function AdSlot({ position, className }: AdSlotProps) {
  return (
    <div
      className={cn(
        "flex min-h-24 items-center justify-center rounded-xl border border-dashed bg-muted/40 p-4 text-center",
        className,
      )}
      data-ad-slot={position}
      aria-label="Espaço publicitário"
    >
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Publicidade
      </span>
    </div>
  )
}
