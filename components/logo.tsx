import Link from "next/link"
import { ReceiptIndianRupee } from "lucide-react"
import { SITE } from "@/lib/config"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-md font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <ReceiptIndianRupee className="size-4.5" aria-hidden="true" />
      </span>
      <span className="text-lg">{SITE.name}</span>
    </Link>
  )
}
