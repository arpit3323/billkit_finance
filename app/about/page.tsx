import type { Metadata } from "next"
import { StaticPage } from "@/components/static-page"

export const metadata: Metadata = {
  title: "About",
  description: "BillKit makes GST invoicing and everyday financial calculations simple and free for Indian businesses.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <StaticPage
      title="About BillKit"
      intro="We build simple, free tools that help Indian freelancers and small businesses get paid and plan their finances."
      sections={[
        { heading: "Our mission", body: ["[Placeholder] Describe why BillKit exists and who it is for."] },
        { heading: "How we keep it free", body: ["[Placeholder] Free tools are supported by unobtrusive ads. The optional Pro plan removes ads and adds saved data for businesses that invoice often."] },
        { heading: "Our team", body: ["[Placeholder] Introduce the people behind BillKit."] },
      ]}
    />
  )
}
