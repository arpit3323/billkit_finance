import type { Metadata } from "next"
import { GstCalculator } from "@/components/calculators/gst-calculator"
import { ToolLayout } from "@/components/tool-layout"

export const metadata: Metadata = {
  title: "GST Calculator – Add or Remove GST Online",
  description: "Free GST calculator for India. Add or remove GST at 0%, 5%, 12%, 18% or 28% and see the CGST and SGST split instantly.",
  alternates: { canonical: "/gst-calculator" },
}

export default function Page() {
  return (
    <ToolLayout
      title="GST Calculator"
      path="/gst-calculator"
      intro="Add GST to a base price or remove GST from an inclusive amount. See the base value, tax and CGST/SGST split as you type."
      howItWorks={{
        intro: "GST is a percentage of the taxable value. To add GST you multiply; to remove it you divide the inclusive amount by (1 + rate).",
        formula: "GST = Base × Rate ÷ 100",
        variables: [
          { symbol: "Base", meaning: "Value before tax" },
          { symbol: "Rate", meaning: "GST slab in percent" },
          { symbol: "Inclusive", meaning: "Base + GST" },
          { symbol: "Base (remove)", meaning: "Inclusive ÷ (1 + Rate ÷ 100)" },
        ],
        example: {
          title: "₹10,000 at 18%",
          steps: [
            "GST = 10,000 × 18 ÷ 100 = ₹1,800.",
            "CGST = SGST = ₹900 each for an intra-state sale.",
            "Total payable = 10,000 + 1,800 = ₹11,800.",
          ],
        },
      }}
      faqs={[
        { question: "What is the difference between CGST, SGST and IGST?", answer: "For sales within a state, GST is split equally into CGST (central) and SGST (state). For inter-state sales the full amount is charged as IGST." },
        { question: "Which GST rate applies to my product?", answer: "Rates depend on the HSN or SAC code of your goods or services. Check the latest GST rate schedule or ask your tax advisor." },
        { question: "Is this calculator accurate for filing?", answer: "It gives an accurate arithmetic estimate, but always confirm the applicable rate and rules before filing returns." },
      ]}
    >
      <GstCalculator />
    </ToolLayout>
  )
}
