import type { Metadata } from "next"
import { AuthForm } from "@/components/auth/auth-form"

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a free BillKit account to save clients, items and invoice history.",
  alternates: { canonical: "/signup" },
}

export default function SignupPage() {
  return (
    <div className="flex justify-center px-4 py-16 md:py-24">
      <AuthForm mode="signup" />
    </div>
  )
}
