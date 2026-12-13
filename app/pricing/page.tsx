import type { Metadata } from "next"
import { PricingTable } from "@/components/pricing/pricing-table"

export const metadata: Metadata = {
  title: "Pricing – Free and Pro Plans",
  description: "BillKit is free with ads. Upgrade to Pro for unlimited GST invoices, saved clients, branding, recurring invoices and no ads.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-12 md:py-16">
      <header className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">Simple pricing</h1>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Every tool is free forever. Pro is for businesses that invoice regularly and want saved data without ads.
        </p>
      </header>
      <PricingTable />
    </div>
  )
}
