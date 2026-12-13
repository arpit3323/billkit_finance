import Link from "next/link"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CURRENT_PLAN, MOCK_INVOICES_USED_THIS_MONTH, PLAN_LIMITS } from "@/lib/config"

export function UsageBanner() {
  if (CURRENT_PLAN === "pro") return null
  const limit = PLAN_LIMITS.free.invoicesPerMonth
  const used = MOCK_INVOICES_USED_THIS_MONTH

  return (
    <section
      aria-label="Plan usage"
      className="flex flex-col gap-4 rounded-xl border bg-secondary p-4 text-secondary-foreground sm:flex-row sm:items-center print:hidden"
    >
      <div className="flex flex-1 flex-col gap-2">
        <p className="text-sm font-medium">
          Free plan: {limit} invoices per month. Upgrade for unlimited.
        </p>
        <div className="flex items-center gap-3">
          <Progress value={(used / limit) * 100} className="h-2 max-w-48" aria-label="Invoices used this month" />
          <span className="text-xs tabular-nums opacity-90">
            {used} of {limit} used this month
          </span>
        </div>
      </div>
      <Button asChild size="lg" variant="outline" className="bg-card">
        <Link href="/pricing">
          <Sparkles data-icon="inline-start" aria-hidden="true" />
          Upgrade to Pro
        </Link>
      </Button>
    </section>
  )
}
