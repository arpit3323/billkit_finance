import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRICING } from "@/lib/config"
import { formatNumber } from "@/lib/format"

const PRO_POINTS = ["Unlimited invoices", "Saved clients and items", "Your logo and branding", "Recurring invoices and reminders", "No ads, ever"]

export function ProTeaser() {
  return (
    <section aria-labelledby="pro-heading" className="mx-auto max-w-6xl px-4 pt-16 md:pt-20">
      <div className="grid gap-8 rounded-2xl bg-primary p-8 text-primary-foreground md:grid-cols-2 md:p-12">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium opacity-80">BillKit Pro</p>
          <h2 id="pro-heading" className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
            Invoicing that remembers your clients
          </h2>
          <p className="leading-relaxed opacity-85">
            From {PRICING.currency}
            {formatNumber(PRICING.pro.monthly)} a month, or {PRICING.currency}
            {formatNumber(PRICING.pro.yearly)} a year.
          </p>
          <Button asChild size="lg" className="mt-2 h-11 w-fit bg-cta px-6 text-cta-foreground hover:bg-cta/85">
            <Link href="/pricing">See Pro plans</Link>
          </Button>
        </div>
        <ul className="flex flex-col justify-center gap-3">
          {PRO_POINTS.map((p) => (
            <li key={p} className="flex items-center gap-3">
              <Check className="size-5 shrink-0 text-cta" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
