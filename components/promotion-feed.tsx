"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowDownWideNarrow, Clock3, PackageSearch, Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { AdSlot } from "@/components/ad-slot"
import { CategoryFilter } from "@/components/category-filter"
import { PromotionCard } from "@/components/promotion-card"
import { PromotionGridSkeleton } from "@/components/promotion-skeleton"
import { discountPercent } from "@/lib/format"
import { cn } from "@/lib/utils"
import type { Category, Promotion, SortOption } from "@/lib/types"

// Insere um AdSlot a cada N cards do feed.
const AD_INTERVAL = 6

interface PromotionFeedProps {
  promotions: Promotion[]
  initialCategory?: Category | "all"
}

export function PromotionFeed({
  promotions,
  initialCategory = "all",
}: PromotionFeedProps) {
  const [category, setCategory] = useState<Category | "all">(initialCategory)
  const [sort, setSort] = useState<SortOption>("recent")
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(true)

  // Simula o carregamento inicial dos dados (skeleton, não spinner).
  // Quando o Supabase real for conectado, isto vira o estado de fetch.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = promotions
      .filter((p) => p.is_active)
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => (q ? p.title.toLowerCase().includes(q) : true))

    result.sort((a, b) => {
      if (sort === "discount") {
        return (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0)
      }
      return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
    })

    return result
  }, [promotions, category, sort, query])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            inputMode="search"
            placeholder="Buscar por produto…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
            aria-label="Buscar promoções por título"
          />
        </div>

        <CategoryFilter active={category} onChange={setCategory} />

        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {loading
              ? "Carregando…"
              : `${filtered.length} ${
                  filtered.length === 1 ? "oferta" : "ofertas"
                }`}
          </p>
          <div
            className="flex items-center gap-1 rounded-full border bg-card p-0.5"
            role="group"
            aria-label="Ordenar ofertas"
          >
            <SortButton
              active={sort === "recent"}
              onClick={() => setSort("recent")}
            >
              <Clock3 className="size-3.5" aria-hidden="true" />
              Recentes
            </SortButton>
            <SortButton
              active={sort === "discount"}
              onClick={() => setSort("discount")}
            >
              <ArrowDownWideNarrow className="size-3.5" aria-hidden="true" />
              Desconto
            </SortButton>
          </div>
        </div>
      </div>

      {loading ? (
        <PromotionGridSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((promo, i) => (
            <FeedItem key={promo.id} promo={promo} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}

function FeedItem({ promo, index }: { promo: Promotion; index: number }) {
  const showAd = index > 0 && (index + 1) % AD_INTERVAL === 0
  return (
    <>
      <PromotionCard promo={promo} />
      {showAd && (
        <AdSlot
          position="feed-inline"
          className="col-span-2 sm:col-span-3 lg:col-span-4"
        />
      )}
    </>
  )
}

function SortButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <PackageSearch
          className="size-6 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-medium">Nenhuma promoção ativa por aqui</p>
        <p className="max-w-xs text-sm text-muted-foreground text-pretty">
          Não encontramos ofertas nessa categoria no momento. Tente outra
          categoria ou volte mais tarde.
        </p>
      </div>
    </div>
  )
}
