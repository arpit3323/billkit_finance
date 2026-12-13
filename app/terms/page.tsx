import type { Metadata } from "next"
import { StaticPage } from "@/components/static-page"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern your use of BillKit.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms of Service"
      updated="[Placeholder date]"
      sections={[
        { heading: "1. Acceptance of terms", body: ["[Placeholder] By using BillKit you agree to these terms."] },
        { heading: "2. Use of the tools", body: ["[Placeholder] Describe acceptable use and restrictions."] },
        { heading: "3. No financial or tax advice", body: ["Calculators provide estimates only and are not financial, legal or tax advice. Verify all figures with a qualified professional before relying on them."] },
        { heading: "4. Pro subscriptions", body: ["[Placeholder] Billing, renewals, cancellations and refunds."] },
        { heading: "5. Limitation of liability", body: ["[Placeholder] Liability limits."] },
        { heading: "6. Governing law", body: ["[Placeholder] Jurisdiction and governing law."] },
      ]}
    />
  )
}
