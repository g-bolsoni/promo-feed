// Tipos derivados do schema do banco (tabela `promotions` e afins).
// O backend de ingestão (Python) grava os dados; o front apenas consome.

export const CATEGORIES = [
  "mouse",
  "teclado",
  "monitor",
  "cadeira",
  "headset",
  "ssd",
  "notebook",
  "outros",
] as const

export type Category = (typeof CATEGORIES)[number]

export type SortOption = "recent" | "discount"

export interface Promotion {
  id: string
  title: string
  category: Category
  price_cents: number | null
  original_price_cents: number | null
  store: string | null
  affiliate_url: string
  source_group: string | null
  image_url: string | null
  coupon_code: string | null
  posted_at: string // ISO timestamp
  expires_at: string | null // ISO timestamp
  is_active: boolean
  dedup_hash: string | null
}

export interface UserPreferences {
  user_id: string
  favorite_categories: Category[]
  push_enabled: boolean
  plan: "free" | "premium"
}

export interface UserAlert {
  id: string
  user_id: string
  category: Category | null
  keyword: string | null
  max_price_cents: number | null
  created_at: string
}

// Metadados de exibição por categoria (rótulo em pt-BR + slug para rotas).
export const CATEGORY_META: Record<
  Category,
  { label: string; slug: string }
> = {
  mouse: { label: "Mouse", slug: "mouse" },
  teclado: { label: "Teclado", slug: "teclado" },
  monitor: { label: "Monitor", slug: "monitor" },
  cadeira: { label: "Cadeira", slug: "cadeira" },
  headset: { label: "Headset", slug: "headset" },
  ssd: { label: "SSD", slug: "ssd" },
  notebook: { label: "Notebook", slug: "notebook" },
  outros: { label: "Outros", slug: "outros" },
}

export function slugToCategory(slug: string): Category | null {
  const entry = Object.entries(CATEGORY_META).find(
    ([, meta]) => meta.slug === slug,
  )
  return entry ? (entry[0] as Category) : null
}
