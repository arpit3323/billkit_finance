"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Cell, Pie, PieChart } from "recharts"
import { NumberField } from "@/components/calculators/number-field"
import { InputsCard, InvalidInputState, ResultCard, ResultStat } from "@/components/calculators/result-parts"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { calculateEmi } from "@/lib/calculations"
import { CALCULATOR_LIMITS } from "@/lib/config"
import { formatINR } from "@/lib/format"
import { parseAmount } from "@/lib/validation"

const chartConfig = {
  principal: { label: "Principal", color: "var(--chart-1)" },
  interest: { label: "Interest", color: "var(--chart-2)" },
} satisfies ChartConfig

type TenureUnit = "years" | "months"

export function EmiCalculator() {
  const [amount, setAmount] = useState("2500000")
  const [rate, setRate] = useState("8.5")
  const [tenure, setTenure] = useState("20")
  const [unit, setUnit] = useState<TenureUnit>("years")

  const maxTenure = unit === "years" ? CALCULATOR_LIMITS.maxTenureYears : CALCULATOR_LIMITS.maxTenureYears * 12
  const p = parseAmount(amount, { label: "Loan amount", min: 1, max: CALCULATOR_LIMITS.maxLoanAmount })
  const r = parseAmount(rate, { label: "Interest rate", max: CALCULATOR_LIMITS.maxInterestRate })
  const t = parseAmount(tenure, { label: "Tenure", min: 1, max: maxTenure })
  const hasError = Boolean(p.error || r.error || t.error)

  const months = Math.round(unit === "years" ? t.value * 12 : t.value)
  const result = calculateEmi(p.value, r.value, months)
  const chartData = [
    { name: "principal", value: p.value, fill: "var(--color-principal)" },
    { name: "interest", value: result.totalInterest, fill: "var(--color-interest)" },
  ]

  return (
    <>
      <InputsCard>
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberField id="emi-amount" label="Loan amount" prefix="₹" value={amount} onChange={setAmount} error={p.error} step={10000} />
          <NumberField id="emi-rate" label="Interest rate (per year)" suffix="%" value={rate} onChange={setRate} error={r.error} step={0.1} />
        </div>
        <div className="grid items-end gap-5 sm:grid-cols-2">
          <NumberField id="emi-tenure" label="Loan tenure" suffix={unit} value={tenure} onChange={setTenure} error={t.error} />
          <div className="flex flex-col gap-2">
            <Label id="tenure-unit-label">Tenure in</Label>
            <ToggleGroup
              type="single"
              variant="outline"
              value={unit}
              aria-labelledby="tenure-unit-label"
              onValueChange={(v) => {
                if (!v || v === unit) return
                const current = Number(tenure)
                if (Number.isFinite(current) && current > 0) {
                  setTenure(String(v === "months" ? Math.round(current * 12) : Math.max(1, Math.round(current / 12))))
                }
                setUnit(v as TenureUnit)
              }}
              className="w-full"
            >
              <ToggleGroupItem value="years" className="h-10 flex-1">
                Years
              </ToggleGroupItem>
              <ToggleGroupItem value="months" className="h-10 flex-1">
                Months
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </InputsCard>

      <ResultCard>
        {hasError ? (
          <InvalidInputState />
        ) : (
          <>
            <div className="grid items-center gap-6 md:grid-cols-[1fr_220px]">
              <dl className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <ResultStat label="Monthly EMI" value={formatINR(result.emi)} emphasis />
                </div>
                <ResultStat label="Principal amount" value={formatINR(p.value, { whole: true })} swatch="var(--chart-1)" />
                <ResultStat label="Total interest" value={formatINR(result.totalInterest, { whole: true })} swatch="var(--chart-2)" />
                <div className="sm:col-span-2">
                  <ResultStat label="Total payment" value={formatINR(result.totalPayment, { whole: true })} />
                </div>
              </dl>
              <ChartContainer config={chartConfig} className="mx-auto aspect-square h-52">
                <PieChart accessibilityLayer>
                  <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
                  <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} strokeWidth={2}>
                    {chartData.map((d) => (
                      <Cell key={d.name} fill={d.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
            </div>

            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="lg" className="group w-full justify-between">
                  View amortization schedule ({months} months)
                  <ChevronDown className="transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-4 max-h-96 overflow-auto rounded-lg border">
                  <Table>
                    <TableHeader className="sticky top-0 bg-card">
                      <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead className="text-right">Principal</TableHead>
                        <TableHead className="text-right">Interest</TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody className="tabular-nums">
                      {result.schedule.map((row) => (
                        <TableRow key={row.month}>
                          <TableCell>{row.month}</TableCell>
                          <TableCell className="text-right">{formatINR(row.principal, { whole: true })}</TableCell>
                          <TableCell className="text-right">{formatINR(row.interest, { whole: true })}</TableCell>
                          <TableCell className="text-right">{formatINR(row.balance, { whole: true })}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </>
        )}
      </ResultCard>
    </>
  )
}
