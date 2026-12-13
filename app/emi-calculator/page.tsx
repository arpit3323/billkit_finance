import type { Metadata } from "next"
import { EmiCalculator } from "@/components/calculators/emi-calculator"
import { ToolLayout } from "@/components/tool-layout"

export const metadata: Metadata = {
  title: "EMI Calculator – Home, Car and Personal Loan EMI",
  description: "Calculate your monthly loan EMI, total interest and full amortization schedule for home, car and personal loans.",
  alternates: { canonical: "/emi-calculator" },
}

export default function Page() {
  return (
    <ToolLayout
      title="EMI Calculator"
      path="/emi-calculator"
      intro="Work out your monthly instalment for any loan, see how much interest you will pay, and browse the month-by-month repayment schedule."
      howItWorks={{
        intro: "An EMI is a fixed monthly payment that covers interest on the outstanding balance plus part of the principal. Early EMIs are mostly interest; later ones are mostly principal.",
        formula: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
        variables: [
          { symbol: "P", meaning: "Loan amount (principal)" },
          { symbol: "r", meaning: "Monthly interest rate (annual ÷ 12 ÷ 100)" },
          { symbol: "n", meaning: "Tenure in months" },
        ],
        example: {
          title: "₹25 lakh at 8.5% for 20 years",
          steps: [
            "r = 8.5 ÷ 12 ÷ 100 = 0.007083 and n = 240.",
            "EMI ≈ ₹21,696 per month.",
            "Total payment ≈ ₹52.07 lakh, of which ≈ ₹27.07 lakh is interest.",
          ],
        },
      }}
      faqs={[
        { question: "Does a longer tenure reduce my EMI?", answer: "Yes, but you pay significantly more interest over the life of the loan." },
        { question: "Are processing fees included?", answer: "No. This calculator covers principal and interest only. Fees, insurance and taxes are extra." },
        { question: "What happens if I prepay?", answer: "Prepayments reduce the outstanding principal, lowering future interest. Check your lender's prepayment terms." },
      ]}
    >
      <EmiCalculator />
    </ToolLayout>
  )
}
