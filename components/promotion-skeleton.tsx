import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function PromotionCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden p-0">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="flex flex-col gap-2 p-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="mt-2 h-6 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </Card>
  )
}

export function PromotionGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <PromotionCardSkeleton key={i} />
      ))}
    </div>
  )
}
