import type { Metadata } from "next"
import { IncomeTaxCalculator } from "@/components/calculators/income-tax-calculator"
import { ToolLayout } from "@/components/tool-layout"
import { INCOME_TAX } from "@/lib/config"

export const metadata: Metadata = {
  title: "Income Tax Calculator – Old vs New Regime",
  description: `Compare income tax under the old and new regimes for ${INCOME_TAX.yearLabel}, including standard deduction, 87A rebate and cess.`,
  alternates: { canonical: "/income-tax-calculator" },
}

export default function Page() {
  return (
    <ToolLayout
      title="Income Tax Calculator"
      path="/income-tax-calculator"
      intro={`Estimate your income tax for ${INCOME_TAX.yearLabel} and compare the old and new regimes side by side to see which one suits you.`}
      howItWorks={{
        intro: "Taxable income is your gross income minus the standard deduction (and other deductions under the old regime). Tax is applied slab by slab, then the 87A rebate and 4% cess are applied.",
        formula: "Tax = (Σ slab tax − rebate) × 1.04",
        variables: [
          { symbol: "Taxable", meaning: "Gross − standard deduction − deductions" },
          { symbol: "Slab tax", meaning: "Each portion taxed at its slab rate" },
          { symbol: "Rebate", meaning: "Section 87A, if income is under the limit" },
          { symbol: "1.04", meaning: "Adds 4% health and education cess" },
        ],
        example: {
          title: "₹15 lakh salary, new regime",
          steps: [
            "Taxable income = 15,00,000 − 75,000 = ₹14,25,000.",
            "Slab tax = 0 + 20,000 + 40,000 + 33,750 = ₹93,750.",
            "Add 4% cess: total tax ≈ ₹97,500.",
          ],
        },
      }}
      faqs={[
        { question: "Which regime is better for me?", answer: "If your deductions are small, the new regime is usually cheaper. With large 80C, 80D and HRA claims, the old regime may win. Compare both above." },
        { question: "Does this include surcharge?", answer: "No. Surcharge applies to incomes above ₹50 lakh and is not included in this estimate." },
        { question: "Can I switch regimes every year?", answer: "Salaried individuals can generally choose each year when filing. Those with business income have restrictions." },
      ]}
    >
      <IncomeTaxCalculator />
    </ToolLayout>
  )
}
