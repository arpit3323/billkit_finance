import type { Metadata } from "next"
import Link from "next/link"
import { FileText, IndianRupee, Plus, Clock } from "lucide-react"
import { RecentInvoices } from "@/components/dashboard/recent-invoices"
import { ClientList } from "@/components/dashboard/client-list"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatINR } from "@/lib/format"
import { MOCK_STATS } from "@/lib/mock-data"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your BillKit Pro dashboard with invoices, payments and clients.",
  robots: { index: false },
}

const STATS = [
  { label: "Invoices this month", value: String(MOCK_STATS.invoicesThisMonth), icon: FileText },
  { label: "Total billed", value: formatINR(MOCK_STATS.totalBilled, { whole: true }), icon: IndianRupee },
  { label: "Pending payments", value: formatINR(MOCK_STATS.pendingPayments, { whole: true }), icon: Clock },
]

export default function DashboardPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
            <Badge className="bg-cta text-cta-foreground">Pro</Badge>
          </div>
          <p className="text-muted-foreground">Sample data shown for preview. Connect an account to see your own.</p>
        </div>
        <Button asChild size="lg" className="h-10">
          <Link href="/gst-invoice-generator">
            <Plus data-icon="inline-start" aria-hidden="true" />
            New invoice
          </Link>
        </Button>
      </header>

      <dl className="grid gap-4 sm:grid-cols-3">
        {STATS.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="shadow-sm">
            <CardContent className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
              </div>
              <Icon className="size-5 text-primary" aria-hidden="true" />
            </CardContent>
          </Card>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <RecentInvoices />
        <ClientList />
      </div>
    </div>
  )
}
