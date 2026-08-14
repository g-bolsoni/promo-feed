import { PromotionFeed } from "@/components/promotion-feed"
import { SiteHeader } from "@/components/site-header"
import { MOCK_PROMOTIONS } from "@/lib/mock-data"

export default function HomePage() {
  // Dados mockados por enquanto — serão substituídos pela leitura do Supabase
  // (via API route /api/promotions) quando o banco real for conectado.
  const promotions = MOCK_PROMOTIONS

  return (
    <div className="min-h-svh">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 py-5">
        <section className="mb-5">
          <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            As melhores ofertas de tech, num só lugar
          </h1>
          <p className="mt-1 max-w-xl text-pretty text-sm text-muted-foreground">
            Promoções garimpadas de grupos de Telegram, categorizadas
            automaticamente. Compare preço, desconto e valor original antes de
            comprar.
          </p>
        </section>

        <PromotionFeed promotions={promotions} />
      </main>

      <footer className="mx-auto max-w-5xl px-4 py-8 text-center text-xs text-muted-foreground">
        <p className="text-pretty">
          PromoTech agrega ofertas públicas com transparência de origem. Os
          links podem conter identificadores de afiliado.
        </p>
      </footer>
    </div>
  )
}
