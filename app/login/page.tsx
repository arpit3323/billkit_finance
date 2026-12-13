import type { Metadata } from "next"
import { AuthForm } from "@/components/auth/auth-form"

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to BillKit to access saved clients, items and invoice history.",
  alternates: { canonical: "/login" },
}

export default function LoginPage() {
  return (
    <div className="flex justify-center px-4 py-16 md:py-24">
      <AuthForm mode="login" />
    </div>
  )
}
