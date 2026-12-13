import { AdSlot } from "@/components/ad-slot"
import { FaqList, type Faq } from "@/components/faq-list"
import { PageBreadcrumbs } from "@/components/page-breadcrumbs"
import { RelatedTools } from "@/components/related-tools"

export type HowItWorks = {
  /** Plain-language explanation. Editable placeholder copy. */
  intro: string
  formula: string
  variables: { symbol: string; meaning: string }[]
  example: { title: string; steps: string[] }
}

type ToolLayoutProps = {
  title: string
  intro: string
  path: string
  children: React.ReactNode
  howItWorks: HowItWorks
  faqs: Faq[]
}

/** Consistent SEO structure for every calculator: H1, intro, tool, then content. */
export function ToolLayout({ title, intro, path, children, howItWorks, faqs }: ToolLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <PageBreadcrumbs items={[{ label: title }]} />
            <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{intro}</p>
          </header>

          <AdSlot />

          {children}

          <AdSlot />

          <section aria-labelledby="how-it-works" className="flex flex-col gap-4">
            <h2 id="how-it-works" className="text-xl font-semibold tracking-tight">
              How it works
            </h2>
            <p className="leading-relaxed text-muted-foreground">{howItWorks.intro}</p>
            <div className="rounded-xl border bg-secondary p-5 text-secondary-foreground">
              <p className="text-xs font-medium tracking-wide uppercase opacity-80">Formula</p>
              <p className="mt-2 font-mono text-lg font-semibold">{howItWorks.formula}</p>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {howItWorks.variables.map((v) => (
                  <div key={v.symbol} className="flex gap-2">
                    <dt className="font-semibold">{v.symbol}</dt>
                    <dd className="opacity-90">{v.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section aria-labelledby="worked-example" className="flex flex-col gap-4">
            <h2 id="worked-example" className="text-xl font-semibold tracking-tight">
              Worked example: {howItWorks.example.title}
            </h2>
            <ol className="flex list-decimal flex-col gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
              {howItWorks.example.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="faq" className="flex flex-col gap-4">
            <h2 id="faq" className="text-xl font-semibold tracking-tight">
              Frequently asked questions
            </h2>
            <FaqList items={faqs} />
          </section>

          <RelatedTools current={path} />
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <AdSlot variant="sidebar" />
          </div>
        </div>
      </div>
    </div>
  )
}
