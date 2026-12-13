import type { Metadata } from "next"
import { HomeHero } from "@/components/home/home-hero"
import { ToolGrid } from "@/components/home/tool-grid"
import { WhyUs } from "@/components/home/why-us"
import { ProTeaser } from "@/components/home/pro-teaser"
import { FaqList } from "@/components/faq-list"
import { SITE } from "@/lib/config"

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} – Free GST Invoice Generator and Finance Calculators` },
  description: "Create GST invoices for free and use GST, EMI, SIP and income tax calculators built for India. No signup required.",
  alternates: { canonical: "/" },
}

const HOME_FAQS = [
  { question: "Is BillKit really free?", answer: "Yes. The invoice generator and every calculator are free to use, supported by ads. The optional Pro plan removes ads and adds saved data." },
  { question: "Do I need to create an account?", answer: "No. You can create and print invoices without signing up. An account is only needed for Pro features like saved clients and invoice history." },
  { question: "Is my invoice data stored anywhere?", answer: "On the free plan your invoice stays in your browser while you work. Nothing is sent to our servers." },
  { question: "Are the invoices GST compliant?", answer: "Invoices include the fields required for a tax invoice: GSTIN, HSN/SAC, place of supply, tax split and amount in words. Please confirm requirements for your business with your accountant." },
]

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ToolGrid />
      <WhyUs />
      <ProTeaser />
      <section aria-labelledby="home-faq" className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <h2 id="home-faq" className="text-2xl font-semibold tracking-tight md:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-6">
          <FaqList items={HOME_FAQS} />
        </div>
      </section>
    </>
  )
}
