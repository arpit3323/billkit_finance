"use client"

import { useState } from "react"
import { Download, Eye, PencilLine, Printer, RotateCcw } from "lucide-react"
import { toast } from "sonner"
import { InvoiceForm } from "@/components/invoice/invoice-form"
import { InvoicePreview } from "@/components/invoice/invoice-preview"
import { UsageBanner } from "@/components/invoice/usage-banner"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { createBlankInvoice, createDefaultInvoice, type InvoiceData } from "@/lib/invoice"
import { cn } from "@/lib/utils"

type MobileView = "edit" | "preview"

export function InvoiceGenerator() {
  const [invoice, setInvoice] = useState<InvoiceData>(createDefaultInvoice)
  const [view, setView] = useState<MobileView>("edit")

  const handleDownload = () => {
    toast("PDF download is coming soon", { description: "For now, use Print and choose “Save as PDF”." })
  }

  const handleReset = () => {
    setInvoice(createBlankInvoice())
    toast.success("Invoice cleared")
  }

  return (
    <div className="flex flex-col gap-6">
      <UsageBanner />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <ToggleGroup
          type="single"
          variant="outline"
          value={view}
          onValueChange={(v) => v && setView(v as MobileView)}
          aria-label="Switch between editing and preview"
          className="w-full lg:hidden"
        >
          <ToggleGroupItem value="edit" className="h-10 flex-1">
            <PencilLine aria-hidden="true" />
            Edit
          </ToggleGroupItem>
          <ToggleGroupItem value="preview" className="h-10 flex-1">
            <Eye aria-hidden="true" />
            Preview
          </ToggleGroupItem>
        </ToggleGroup>
        <div className="flex flex-wrap gap-2 lg:ml-auto">
          <Button size="lg" className="h-10 flex-1 bg-cta text-cta-foreground hover:bg-cta/85 sm:flex-none" onClick={handleDownload}>
            <Download data-icon="inline-start" aria-hidden="true" />
            Download PDF
          </Button>
          <Button variant="outline" size="lg" className="h-10 flex-1 sm:flex-none" onClick={() => window.print()}>
            <Printer data-icon="inline-start" aria-hidden="true" />
            Print
          </Button>
          <Button variant="ghost" size="lg" className="h-10 flex-1 sm:flex-none" onClick={handleReset}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className={cn("min-w-0 print:hidden", view === "preview" && "hidden lg:block")}>
          <InvoiceForm invoice={invoice} onChange={setInvoice} />
        </div>
        <div className={cn("min-w-0 lg:sticky lg:top-24 print:block", view === "edit" && "hidden lg:block")}>
          <InvoicePreview invoice={invoice} />
        </div>
      </div>
    </div>
  )
}
