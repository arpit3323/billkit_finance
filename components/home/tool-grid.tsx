import Link from "next/link"
import { ArrowUpRight, Calculator, FileText, Landmark, Percent, TrendingUp, type LucideIcon } from "lucide-react"
import { ALL_TOOLS } from "@/lib/config"
import { cn } from "@/lib/utils"

const ICONS: Record<string, LucideIcon> = {
  "/gst-invoice-generator": FileText,
  "/gst-calculator": Percent,
  "/emi-calculator": Landmark,
  "/sip-calculator": TrendingUp,
  "/income-tax-calculator": Calculator,
}

export function ToolGrid() {
  return (
    <section id="tools" aria-labelledby="tools-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
      <h2 id="tools-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
        Free tools
      </h2>
      <p className="mt-2 text-muted-foreground">Everything runs in your browser. Results update as you type.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_TOOLS.map((tool, i) => {
          const Icon = ICONS[tool.href] ?? Calculator
          const featured = i === 0
          return (
            <li key={tool.href} className={cn(featured && "sm:col-span-2 lg:row-span-2 lg:col-span-1")}>
              <Link
                href={tool.href}
                className={cn(
                  "group flex h-full flex-col gap-4 rounded-xl border bg-card p-6 shadow-sm transition-colors hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  featured && "bg-primary text-primary-foreground hover:border-primary",
                )}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-lg bg-secondary text-primary",
                      featured && "bg-primary-foreground/15 text-primary-foreground",
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="size-5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-auto flex flex-col gap-1.5">
                  <h3 className={cn("font-semibold", featured && "text-xl")}>{tool.title}</h3>
                  <p className={cn("text-sm leading-relaxed text-muted-foreground", featured && "text-primary-foreground/80")}>
                    {tool.description}
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
