import { Clock, Store, Tag } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  discountPercent,
  expiryLabel,
  formatPrice,
  sanitizeText,
} from "@/lib/format"
import { CATEGORY_META, type Promotion } from "@/lib/types"

export function PromotionCard({ promo }: { promo: Promotion }) {
  const discount = discountPercent(promo)
  const expiry = expiryLabel(promo.expires_at)
  const title = sanitizeText(promo.title)
  const store = sanitizeText(promo.store, 40)
  const source = sanitizeText(promo.source_group, 40)
  const category = CATEGORY_META[promo.category]

  return (
    <Card className="group relative flex flex-col overflow-hidden p-0 transition-shadow hover:shadow-lg">
      <a
        href={promo.affiliate_url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label={`Ver oferta: ${title}`}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={promo.image_url || "/placeholder.svg"}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {discount != null && (
            <span className="absolute left-2 top-2 rounded-full bg-deal px-2.5 py-1 text-sm font-bold tabular-nums text-deal-foreground shadow-sm">
              -{discount}%
            </span>
          )}
          <Badge
            variant="secondary"
            className="absolute right-2 top-2 backdrop-blur-sm"
          >
            {category.label}
          </Badge>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-pretty">
            {title}
          </h3>

          <div className="mt-auto flex flex-col gap-1">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold tabular-nums text-foreground">
                {formatPrice(promo.price_cents)}
              </span>
              {promo.original_price_cents != null && discount != null && (
                <span className="text-xs text-muted-foreground line-through tabular-nums">
                  {formatPrice(promo.original_price_cents)}
                </span>
              )}
            </div>

            {promo.coupon_code && (
              <div className="flex items-center gap-1 text-xs font-medium text-primary">
                <Tag className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Cupom: {sanitizeText(promo.coupon_code, 24)}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-muted-foreground">
              {store && (
                <span className="flex items-center gap-1">
                  <Store className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{store}</span>
                </span>
              )}
              {expiry && (
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                  {expiry}
                </span>
              )}
            </div>
          </div>
        </div>
      </a>

      {source && (
        <p className="border-t px-3 py-1.5 text-[11px] text-muted-foreground">
          via {source}
        </p>
      )}
    </Card>
  )
}
