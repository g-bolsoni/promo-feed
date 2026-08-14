import type { Promotion } from "./types"

const BRL = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

export function formatPrice(cents: number | null): string {
  if (cents == null) return "—"
  return BRL.format(cents / 100)
}

export function discountPercent(promo: Promotion): number | null {
  const { price_cents, original_price_cents } = promo
  if (
    price_cents == null ||
    original_price_cents == null ||
    original_price_cents <= 0 ||
    price_cents >= original_price_cents
  ) {
    return null
  }
  return Math.round((1 - price_cents / original_price_cents) * 100)
}

// Dias restantes até expirar. Retorna null se não houver data ou já expirou.
export function daysUntilExpiry(expiresAt: string | null): number | null {
  if (!expiresAt) return null
  const diff = new Date(expiresAt).getTime() - Date.now()
  if (diff <= 0) return null
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function expiryLabel(expiresAt: string | null): string | null {
  const days = daysUntilExpiry(expiresAt)
  if (days == null) return null
  if (days <= 1) return "expira hoje"
  return `expira em ${days} dias`
}

// Conteúdo de `title`/`store` vem de mensagens de Telegram (texto livre de
// terceiros). Tratamos como não confiável: removemos tags/control chars e
// limitamos o tamanho antes de renderizar. React já escapa o texto, mas isso
// evita ruído visual e payloads absurdos.
export function sanitizeText(input: string | null, maxLength = 180): string {
  if (!input) return ""
  const stripped = input
    // remove qualquer coisa que pareça uma tag HTML
    .replace(/<[^>]*>/g, "")
    // remove caracteres de controle
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  return stripped.length > maxLength
    ? stripped.slice(0, maxLength).trimEnd() + "…"
    : stripped
}
