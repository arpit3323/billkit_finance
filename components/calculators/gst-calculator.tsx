"use client"

import { useState } from "react"
import { Pie, PieChart, Cell } from "recharts"
import { NumberField } from "@/components/calculators/number-field"
import { InputsCard, InvalidInputState, ResultCard, ResultStat } from "@/components/calculators/result-parts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { calculateGst, type GstMode } from "@/lib/calculations"
import { CALCULATOR_LIMITS, DEFAULT_GST_RATE, GST_RATES } from "@/lib/config"
import { formatINR } from "@/lib/format"
import { parseAmount } from "@/lib/validation"

const chartConfig = {
  base: { label: "Base amount", color: "var(--chart-1)" },
  gst: { label: "GST", color: "var(--chart-2)" },
} satisfies ChartConfig

export function GstCalculator() {
  const [amount, setAmount] = useState("10000")
  const [rate, setRate] = useState(String(DEFAULT_GST_RATE))
  const [mode, setMode] = useState<GstMode>("add")

  const parsed = parseAmount(amount, { label: "Amount", min: 0, max: CALCULATOR_LIMITS.maxAmount })
  const result = calculateGst(parsed.value, Number(rate), mode)
  const chartData = [
    { name: "base", value: result.base, fill: "var(--color-base)" },
    { name: "gst", value: result.gst, fill: "var(--color-gst)" },
  ]

  return (
    <>
      <InputsCard>
        <div className="flex flex-col gap-2">
          <Label id="gst-mode-label">Calculation type</Label>
          <ToggleGroup
            type="single"
            variant="outline"
            value={mode}
            onValueChange={(v) => v && setMode(v as GstMode)}
            aria-labelledby="gst-mode-label"
            className="w-full sm:w-auto"
          >
            <ToggleGroupItem value="add" className="h-10 flex-1 px-4 sm:flex-none">
              Add GST
            </ToggleGroupItem>
            <ToggleGroupItem value="remove" className="h-10 flex-1 px-4 sm:flex-none">
              Remove GST
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <NumberField
            id="gst-amount"
            label={mode === "add" ? "Amount (excluding GST)" : "Amount (including GST)"}
            prefix="₹"
            value={amount}
            onChange={setAmount}
            error={parsed.error}
          />
          <div className="flex flex-col gap-2">
            <Label id="gst-rate-label">GST rate</Label>
            <ToggleGroup
              type="single"
              variant="outline"
              value={rate}
              onValueChange={(v) => v && setRate(v)}
              aria-labelledby="gst-rate-label"
              className="w-full"
            >
              {GST_RATES.map((r) => (
                <ToggleGroupItem key={r} value={String(r)} className="h-10 flex-1">
                  {r}%
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>
      </InputsCard>

      <ResultCard>
        {parsed.error ? (
          <InvalidInputState />
        ) : (
          <div className="grid items-center gap-6 md:grid-cols-[1fr_220px]">
            <dl className="grid gap-3 sm:grid-cols-2">
              <ResultStat label="Base amount" value={formatINR(result.base)} swatch="var(--chart-1)" />
              <ResultStat label={`GST @ ${rate}%`} value={formatINR(result.gst)} swatch="var(--chart-2)" />
              <ResultStat label={`CGST @ ${Number(rate) / 2}%`} value={formatINR(result.cgst)} />
              <ResultStat label={`SGST @ ${Number(rate) / 2}%`} value={formatINR(result.sgst)} />
              <div className="sm:col-span-2">
                <ResultStat label="Total amount" value={formatINR(result.total)} emphasis />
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
        )}
        <p className="text-xs text-muted-foreground">
          For inter-state supplies, the full GST amount is charged as IGST instead of CGST + SGST.
        </p>
      </ResultCard>
    </>
  )
}
