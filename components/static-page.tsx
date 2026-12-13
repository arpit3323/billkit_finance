import { PageBreadcrumbs } from "@/components/page-breadcrumbs"

export type StaticSection = { heading: string; body: string[] }

/** Shared layout for text pages. All copy is placeholder and meant to be edited. */
export function StaticPage({
  title,
  intro,
  updated,
  sections,
  children,
}: {
  title: string
  intro?: string
  updated?: string
  sections: StaticSection[]
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-10 md:py-14">
      <header className="flex flex-col gap-3">
        <PageBreadcrumbs items={[{ label: title }]} />
        <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
        {intro && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        {updated && <p className="text-sm text-muted-foreground">Last updated: {updated}</p>}
      </header>
      {sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p} className="leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </section>
      ))}
      {children}
    </div>
  )
}
