import type { Metadata } from "next"
import { SipCalculator } from "@/components/calculators/sip-calculator"
import { ToolLayout } from "@/components/tool-layout"

export const metadata: Metadata = {
  title: "SIP Calculator – Mutual Fund SIP Returns",
  description: "Estimate the future value of a monthly SIP in mutual funds with a year-by-year growth chart.",
  alternates: { canonical: "/sip-calculator" },
}

export default function Page() {
  return (
    <ToolLayout
      title="SIP Calculator"
      path="/sip-calculator"
      intro="See how a fixed monthly investment could grow over time with compounding, and compare what you invest with what you could earn."
      howItWorks={{
        intro: "Each monthly instalment compounds for the remaining months. The future value is the sum of all instalments plus the returns earned on them.",
        formula: "FV = P × ((1 + i)ⁿ − 1) ÷ i × (1 + i)",
        variables: [
          { symbol: "P", meaning: "Monthly investment" },
          { symbol: "i", meaning: "Monthly return (annual ÷ 12 ÷ 100)" },
          { symbol: "n", meaning: "Number of monthly instalments" },
        ],
        example: {
          title: "₹10,000 a month at 12% for 15 years",
          steps: [
            "i = 12 ÷ 12 ÷ 100 = 0.01 and n = 180.",
            "Total invested = 10,000 × 180 = ₹18 lakh.",
            "Estimated value ≈ ₹50.45 lakh, so returns ≈ ₹32.45 lakh.",
          ],
        },
      }}
      faqs={[
        { question: "Are SIP returns guaranteed?", answer: "No. Mutual fund returns depend on market performance. This calculator assumes a constant rate for illustration." },
        { question: "What return rate should I use?", answer: "Use a conservative long-term estimate based on the fund category. Many people model 10–12% for equity funds." },
        { question: "Does this include taxes or expense ratios?", answer: "No. Actual returns are lower after expense ratios and capital gains tax." },
      ]}
    >
      <SipCalculator />
    </ToolLayout>
  )
}
