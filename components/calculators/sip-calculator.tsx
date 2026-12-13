"use client"

import { useState } from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { NumberField } from "@/components/calculators/number-field"
import { InputsCard, InvalidInputState, ResultCard, ResultStat } from "@/components/calculators/result-parts"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { calculateSip } from "@/lib/calculations"
import { CALCULATOR_LIMITS } from "@/lib/config"
import { formatCompactINR, formatINR } from "@/lib/format"
import { parseAmount } from "@/lib/validation"

const chartConfig = {
  value: { label: "Total value", color: "var(--chart-1)" },
  invested: { label: "Invested", color: "var(--chart-2)" },
} satisfies ChartConfig

export function SipCalculator() {
  const [monthly, setMonthly] = useState("10000")
  const [rate, setRate] = useState("12")
  const [years, setYears] = useState("15")

  const m = parseAmount(monthly, { label: "Monthly investment", min: 100, max: CALCULATOR_LIMITS.maxSipMonthly })
  const r = parseAmount(rate, { label: "Expected return", max: CALCULATOR_LIMITS.maxReturnRate })
  const y = parseAmount(years, { label: "Time period", min: 1, max: CALCULATOR_LIMITS.maxSipYears })
  const hasError = Boolean(m.error || r.error || y.error)
  const result = calculateSip(m.value, r.value, Math.round(y.value))

  return (
    <>
      <InputsCard>
        <div className="grid gap-5 sm:grid-cols-3">
          <NumberField id="sip-monthly" label="Monthly investment" prefix="₹" value={monthly} onChange={setMonthly} error={m.error} step={500} />
          <NumberField id="sip-rate" label="Expected return (p.a.)" suffix="%" value={rate} onChange={setRate} error={r.error} step={0.5} />
          <NumberField id="sip-years" label="Time period" suffix="years" value={years} onChange={setYears} error={y.error} />
        </div>
      </InputsCard>

      <ResultCard>
        {hasError ? (
          <InvalidInputState />
        ) : (
          <>
            <dl className="grid gap-3 sm:grid-cols-3">
              <ResultStat label="Invested amount" value={formatINR(result.invested, { whole: true })} swatch="var(--chart-2)" />
              <ResultStat label="Estimated returns" value={formatINR(result.returns, { whole: true })} />
              <ResultStat label="Total value" value={formatINR(result.total, { whole: true })} emphasis />
            </dl>
            <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
              <AreaChart data={result.growth} margin={{ left: 4, right: 12, top: 8 }} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="year" tickLine={false} axisLine={false} tickFormatter={(v) => `Y${v}`} />
                <YAxis tickLine={false} axisLine={false} width={64} tickFormatter={formatCompactINR} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(_, payload) => `Year ${payload?.[0]?.payload?.year ?? ""}`}
                      formatter={(value, name) => (
                        <div className="flex w-full justify-between gap-4">
                          <span className="text-muted-foreground">{chartConfig[name as keyof typeof chartConfig]?.label}</span>
                          <span className="font-medium tabular-nums">{formatINR(Number(value), { whole: true })}</span>
                        </div>
                      )}
                    />
                  }
                />
                <Area dataKey="value" type="monotone" stroke="var(--color-value)" fill="var(--color-value)" fillOpacity={0.18} strokeWidth={2} />
                <Area dataKey="invested" type="monotone" stroke="var(--color-invested)" fill="var(--color-invested)" fillOpacity={0.12} strokeWidth={2} />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </ChartContainer>
          </>
        )}
        <p className="text-xs text-muted-foreground">
          Returns are not guaranteed. Mutual fund investments are subject to market risk.
        </p>
      </ResultCard>
    </>
  )
}
