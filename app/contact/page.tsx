import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { StaticPage } from "@/components/static-page"
import { SITE } from "@/lib/config"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the BillKit team for support, feedback or partnerships.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <StaticPage
      title="Contact us"
      intro={`Questions, feedback or a bug to report? Send us a message or email ${SITE.supportEmail}.`}
      sections={[]}
    >
      <ContactForm />
    </StaticPage>
  )
}
