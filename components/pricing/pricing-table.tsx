"use client"

import { useState } from "react"
import { Check, Minus } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PRICING, PRICING_FEATURES } from "@/lib/config"
import { formatNumber } from "@/lib/format"

type Billing = "monthly" | "yearly"

export function PricingTable() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const price = PRICING.pro[billing]
  const yearlySaving = Math.round((1 - PRICING.pro.yearly / (PRICING.pro.monthly * 12)) * 100)
  const comingSoon = () => toast("Pro is coming soon", { description: "We will let you know as soon as it launches." })

  return (
    <div className="flex flex-col gap-8">
      <ToggleGroup
        type="single"
        variant="outline"
        value={billing}
        onValueChange={(v) => v && setBilling(v as Billing)}
        aria-label="Billing period"
        className="mx-auto"
      >
        <ToggleGroupItem value="monthly" className="h-10 px-5">
          Monthly
        </ToggleGroupItem>
        <ToggleGroupItem value="yearly" className="h-10 gap-2 px-5">
          Yearly
          <Badge variant="secondary">Save {yearlySaving}%</Badge>
        </ToggleGroupItem>
      </ToggleGroup>

      <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
        <table className="w-full min-w-[520px] text-sm">
          <caption className="sr-only">Comparison of Free and Pro plans</caption>
          <thead>
            <tr className="border-b align-bottom">
              <th scope="col" className="p-5 text-left font-medium text-muted-foreground">
                Features
              </th>
              <th scope="col" className="w-1/4 p-5 text-left">
                <p className="text-base font-semibold">Free</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">{PRICING.currency}0</p>
                <p className="text-xs font-normal text-muted-foreground">Forever, with ads</p>
              </th>
              <th scope="col" className="w-1/4 bg-secondary/60 p-5 text-left">
                <p className="text-base font-semibold text-primary">Pro</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">
                  {PRICING.currency}
                  {formatNumber(price)}
                </p>
                <p className="text-xs font-normal text-muted-foreground">per {billing === "monthly" ? "month" : "year"}</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {PRICING_FEATURES.map((f) => (
              <tr key={f.label} className="border-b last:border-0">
                <th scope="row" className="p-5 text-left font-normal">
                  {f.label}
                </th>
                <td className="p-5">
                  <FeatureValue value={f.free} />
                </td>
                <td className="bg-secondary/60 p-5">
                  <FeatureValue value={f.pro} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t">
              <td className="p-5" />
              <td className="p-5">
                <Button variant="outline" size="lg" className="w-full" onClick={comingSoon}>
                  Current plan
                </Button>
              </td>
              <td className="bg-secondary/60 p-5">
                <Button size="lg" className="w-full bg-cta text-cta-foreground hover:bg-cta/85" onClick={comingSoon}>
                  Upgrade to Pro
                </Button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-center text-xs text-muted-foreground">Prices in INR and inclusive of GST. Mock values for preview.</p>
    </div>
  )
}

function FeatureValue({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <>
        <Check className="size-5 text-success" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    )
  if (value === false)
    return (
      <>
        <Minus className="size-5 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    )
  return <span className="font-medium">{value}</span>
}
