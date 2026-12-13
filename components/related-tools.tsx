import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ALL_TOOLS } from "@/lib/config"

export function RelatedTools({ current }: { current: string }) {
  const tools = ALL_TOOLS.filter((tool) => tool.href !== current)
  return (
    <section aria-labelledby="related-tools">
      <h2 id="related-tools" className="text-xl font-semibold tracking-tight">
        Related tools
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="group flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-xs transition-colors hover:border-primary/40"
            >
              <span>
                <span className="block font-medium">{tool.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{tool.description}</span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
