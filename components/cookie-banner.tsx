"use client"

import Link from "next/link"
import { useState } from "react"
import { Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"

/** UI only: choices are kept in memory and not persisted or sent anywhere. */
export function CookieBanner() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <section
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-col gap-4 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg sm:flex-row sm:items-center print:hidden"
    >
      <Cookie className="hidden size-5 shrink-0 text-primary sm:block" aria-hidden="true" />
      <p className="flex-1 text-sm leading-relaxed">
        We use cookies to show ads and understand usage. See our{" "}
        <Link href="/privacy-policy" className="font-medium text-primary underline-offset-4 hover:underline">
          privacy policy
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="lg" onClick={() => setVisible(false)}>
          Reject
        </Button>
        <Button size="lg" onClick={() => setVisible(false)}>
          Accept
        </Button>
      </div>
    </section>
  )
}
