import type { Metadata } from "next"
import { StaticPage } from "@/components/static-page"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BillKit collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
}

export default function PrivacyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      updated="[Placeholder date]"
      sections={[
        { heading: "1. Information we collect", body: ["[Placeholder] Describe what data is collected, including analytics and advertising cookies."] },
        { heading: "2. How we use information", body: ["[Placeholder] Explain the purposes for processing data."] },
        { heading: "3. Invoice data", body: ["[Placeholder] On the free plan, invoice details stay in your browser and are not sent to our servers."] },
        { heading: "4. Cookies and advertising", body: ["[Placeholder] Describe ad partners, cookie choices and how to opt out."] },
        { heading: "5. Your rights", body: ["[Placeholder] Outline rights under the Digital Personal Data Protection Act, 2023 and how to exercise them."] },
        { heading: "6. Contact", body: ["[Placeholder] How to reach the grievance officer."] },
      ]}
    />
  )
}
