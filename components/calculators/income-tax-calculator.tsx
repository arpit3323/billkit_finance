"use client"

import { useState } from "react"
import { Info } from "lucide-react"
import { NumberField } from "@/components/calculators/number-field"
import { InputsCard, InvalidInputState, ResultCard } from "@/components/calculators/result-parts"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { calculateIncomeTax, type TaxRegime } from "@/lib/calculations"
import { CALCULATOR_LIMITS, INCOME_TAX } from "@/lib/config"
import { formatINR } from "@/lib/format"
import { cn } from "@/lib/utils"
import { parseAmount } from "@/lib/validation"

export function IncomeTaxCalculator() {
  const [income, setIncome] = useState("1500000")
  const [deductions, setDeductions] = useState("150000")
  const [regime, setRegime] = useState<TaxRegime>("new")

  const i = parseAmount(income, { label: "Annual income", max: CALCULATOR_LIMITS.maxAmount })
  const d = parseAmount(deductions, { label: "Deductions", max: CALCULATOR_LIMITS.maxAmount, required: false })
  const hasError = Boolean(i.error || d.error)

  const newTax = calculateIncomeTax(i.value, d.value, "new")
  const oldTax = calculateIncomeTax(i.value, d.value, "old")
  const better = newTax.totalTax === oldTax.totalTax ? null : newTax.totalTax < oldTax.totalTax ? "new" : "old"
  const saving = Math.abs(newTax.totalTax - oldTax.totalTax)

  return (
    <>
      <InputsCard>
        <div className="flex flex-col gap-2">
          <Label id="regime-label">Tax regime</Label>
          <ToggleGroup
            type="single"
            variant="outline"
            value={regime}
            onValueChange={(v) => v && setRegime(v as TaxRegime)}
            aria-labelledby="regime-label"
            className="w-full sm:w-auto"
          >
            <ToggleGroupItem value="new" className="h-10 flex-1 px-4 sm:flex-none">
              New regime
            </ToggleGroupItem>
            <ToggleGroupItem value="old" className="h-10 flex-1 px-4 sm:flex-none">
              Old regime
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberField id="tax-income" label="Annual gross income" prefix="₹" value={income} onChange={setIncome} error={i.error} step={10000} />
          <NumberField
            id="tax-deductions"
            label="Deductions (80C, 80D, HRA, etc.)"
            prefix="₹"
            value={deductions}
            onChange={setDeductions}
            error={d.error}
            step={5000}
            hint="Only applied under the old regime."
          />
        </div>
      </InputsCard>

      <ResultCard title={`Tax comparison · ${INCOME_TAX.yearLabel}`}>
        {hasError ? (
          <InvalidInputState />
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <RegimeColumn title="New regime" result={newTax} selected={regime === "new"} recommended={better === "new"} />
              <RegimeColumn title="Old regime" result={oldTax} selected={regime === "old"} recommended={better === "old"} />
            </div>
            {better && (
              <p className="rounded-lg bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
                The <strong>{better} regime</strong> could save you about{" "}
                <strong className="tabular-nums">{formatINR(saving, { whole: true })}</strong> based on these inputs.
              </p>
            )}
          </>
        )}
        <p className="flex gap-2 rounded-lg border border-warning/40 p-3 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
          These figures are estimates for resident individuals below 60 and exclude surcharge and marginal relief. Please
          verify with a tax professional before filing.
        </p>
      </ResultCard>
    </>
  )
}

function RegimeColumn({
  title,
  result,
  selected,
  recommended,
}: {
  title: string
  result: ReturnType<typeof calculateIncomeTax>
  selected: boolean
  recommended: boolean
}) {
  const rows = [
    { label: "Standard deduction", value: result.standardDeduction },
    { label: "Other deductions", value: result.deductions },
    { label: "Taxable income", value: result.taxableIncome },
    { label: "Tax on slabs", value: result.slabTax },
    { label: "Rebate u/s 87A", value: -result.rebate },
    { label: `Health & education cess (${INCOME_TAX.cessRate}%)`, value: result.cess },
  ]

  return (
    <section
      aria-label={title}
      className={cn("flex flex-col gap-4 rounded-xl border p-5", selected && "border-primary ring-3 ring-primary/15")}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{title}</h3>
        <div className="flex gap-1.5">
          {selected && <Badge variant="secondary">Selected</Badge>}
          {recommended && <Badge className="bg-success text-primary-foreground">Lower tax</Badge>}
        </div>
      </div>
      <dl className="flex flex-col gap-2 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="tabular-nums">{formatINR(row.value, { whole: true })}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-end justify-between gap-4 border-t pt-4">
        <div>
          <p className="text-sm text-muted-foreground">Total tax payable</p>
          <p className="text-2xl font-semibold text-primary tabular-nums">{formatINR(result.totalTax, { whole: true })}</p>
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">{result.effectiveRate}% effective</p>
      </div>
    </section>
  )
}
