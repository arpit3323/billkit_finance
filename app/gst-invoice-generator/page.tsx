import type { Metadata } from "next"
import { AdSlot } from "@/components/ad-slot"
import { InvoiceGenerator } from "@/components/invoice/invoice-generator"
import { PageBreadcrumbs } from "@/components/page-breadcrumbs"

export const metadata: Metadata = {
  title: "Free GST Invoice Generator – Create Tax Invoices Online",
  description: "Create GST-compliant tax invoices online for free. Automatic CGST, SGST and IGST, amount in words, and print-ready A4 layout.",
  alternates: { canonical: "/gst-invoice-generator" },
}

export default function Page() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:py-10">
      <header className="flex flex-col gap-3 print:hidden">
        <PageBreadcrumbs items={[{ label: "GST Invoice Generator" }]} />
        <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">GST Invoice Generator</h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Fill in your details and watch the invoice update live. Tax is split into CGST and SGST or IGST automatically
          based on the seller state and place of supply.
        </p>
      </header>
      <AdSlot />
      <InvoiceGenerator />
    </div>
  )
}
