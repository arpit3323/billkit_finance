import { CURRENT_PLAN } from "@/lib/config"
import { cn } from "@/lib/utils"

type AdSlotProps = {
  variant?: "banner" | "sidebar"
  /** Hide for Pro users. Defaults to the mock current plan. */
  hidden?: boolean
  className?: string
}

export function AdSlot({ variant = "banner", hidden = CURRENT_PLAN === "pro", className }: AdSlotProps) {
  if (hidden) return null

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "flex items-center justify-center rounded-xl border border-dashed bg-muted text-xs font-medium tracking-widest text-muted-foreground uppercase print:hidden",
        variant === "banner" ? "h-24 w-full" : "h-[600px] w-full",
        className,
      )}
    >
      Advertisement
    </aside>
  )
}
