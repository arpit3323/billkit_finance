import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const SAMPLE_ROWS = [
  { item: "Brand identity design", amount: "₹40,500.00" },
  { item: "Social media creatives", amount: "₹18,000.00" },
]

export function HomeHero() {
  return (
    <section className="border-b bg-secondary/40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Built for Indian businesses and freelancers
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Free GST Invoice Generator and Finance Calculators
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Create a professional GST invoice in minutes and run the numbers on tax, loans and investments. No signup needed.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 bg-cta px-6 text-cta-foreground hover:bg-cta/85">
              <Link href="/gst-invoice-generator">
                Create Invoice
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 bg-card px-6">
              <Link href="#tools">Explore Calculators</Link>
            </Button>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
          <div className="invoice-paper flex flex-col gap-5 rounded-xl border p-6 text-sm shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">Acme Creative Studio</p>
                <p className="font-mono text-xs opacity-60">GSTIN 27AAPFU0939F1ZV</p>
              </div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--invoice-accent)] uppercase">Tax Invoice</p>
            </div>
            <div className="flex flex-col gap-2 border-y border-current/10 py-3">
              {SAMPLE_ROWS.map((r) => (
                <div key={r.item} className="flex justify-between gap-4">
                  <span className="opacity-80">{r.item}</span>
                  <span className="tabular-nums">{r.amount}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-1 tabular-nums">
              <div className="flex justify-between opacity-70">
                <span>IGST @ 18%</span>
                <span>₹10,530.00</span>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <span>Grand total</span>
                <span className="text-[var(--invoice-accent)]">₹69,030.00</span>
              </div>
              <p className="pt-1 text-xs opacity-60">Rupees Sixty-Nine Thousand Thirty Only</p>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-medium shadow-md">
            <Check className="size-4 text-success" />
            Tax split calculated automatically
          </div>
        </div>
      </div>
    </section>
  )
}
