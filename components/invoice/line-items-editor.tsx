"use client"

import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { calculateLine } from "@/lib/calculations"
import { GST_RATES, INVOICE_UNITS } from "@/lib/config"
import { formatINR } from "@/lib/format"
import { newLineItem, toNum, type LineItem } from "@/lib/invoice"

type Props = { items: LineItem[]; onChange: (items: LineItem[]) => void }

export function LineItemsEditor({ items, onChange }: Props) {
  const update = (id: string, patch: Partial<LineItem>) =>
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  const remove = (id: string) => onChange(items.filter((item) => item.id !== id))

  return (
    <div className="flex flex-col gap-4">
      {items.length === 0 && (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          No items yet. Add your first product or service.
        </p>
      )}

      <ol className="flex flex-col gap-4">
        {items.map((item, index) => {
          const line = calculateLine({
            quantity: toNum(item.quantity),
            rate: toNum(item.rate),
            discount: Math.min(toNum(item.discount), 100),
            gstRate: Number(item.gstRate),
          })
          const id = (field: string) => `item-${item.id}-${field}`
          const discountError = toNum(item.discount) > 100 ? "Max 100%" : null

          return (
            <li key={item.id} className="flex flex-col gap-3 rounded-lg border bg-background p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">Item {index + 1}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(item.id)}
                  aria-label={`Remove item ${index + 1}`}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_8rem]">
                <Cell id={id("desc")} label="Description">
                  <Input id={id("desc")} value={item.description} onChange={(e) => update(item.id, { description: e.target.value })} placeholder="Product or service" className="h-10" />
                </Cell>
                <Cell id={id("hsn")} label="HSN/SAC">
                  <Input
                    id={id("hsn")}
                    value={item.hsn}
                    inputMode="numeric"
                    maxLength={8}
                    onChange={(e) => update(item.id, { hsn: e.target.value.replace(/\D/g, "") })}
                    className="h-10 font-mono"
                  />
                </Cell>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                <Cell id={id("qty")} label="Qty">
                  <NumInput id={id("qty")} value={item.quantity} onChange={(v) => update(item.id, { quantity: v })} />
                </Cell>
                <Cell id={id("unit")} label="Unit">
                  <Select value={item.unit} onValueChange={(v) => update(item.id, { unit: v })}>
                    <SelectTrigger id={id("unit")} className="h-10 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INVOICE_UNITS.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Cell>
                <Cell id={id("rate")} label="Rate (₹)">
                  <NumInput id={id("rate")} value={item.rate} onChange={(v) => update(item.id, { rate: v })} step={0.01} />
                </Cell>
                <Cell id={id("disc")} label="Discount %" error={discountError}>
                  <NumInput id={id("disc")} value={item.discount} onChange={(v) => update(item.id, { discount: v })} max={100} invalid={Boolean(discountError)} />
                </Cell>
                <Cell id={id("gst")} label="GST">
                  <Select value={item.gstRate} onValueChange={(v) => update(item.id, { gstRate: v })}>
                    <SelectTrigger id={id("gst")} className="h-10 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GST_RATES.map((r) => (
                        <SelectItem key={r} value={String(r)}>
                          {r}%
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Cell>
              </div>

              <p className="flex justify-between border-t pt-3 text-sm text-muted-foreground">
                <span>Taxable {formatINR(line.taxable)}</span>
                <span className="font-medium text-foreground tabular-nums">Amount {formatINR(line.total)}</span>
              </p>
            </li>
          )
        })}
      </ol>

      <Button type="button" variant="outline" size="lg" className="h-10 self-start" onClick={() => onChange([...items, newLineItem()])}>
        <Plus data-icon="inline-start" aria-hidden="true" />
        Add item
      </Button>
    </div>
  )
}

function Cell({ id, label, error, children }: { id: string; label: string; error?: string | null; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      {children}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function NumInput({
  id,
  value,
  onChange,
  step = 1,
  max,
  invalid,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  step?: number
  max?: number
  invalid?: boolean
}) {
  return (
    <Input
      id={id}
      type="number"
      inputMode="decimal"
      min={0}
      max={max}
      step={step}
      value={value}
      aria-invalid={invalid}
      onChange={(e) => onChange(e.target.value.replace("-", ""))}
      className="h-10 tabular-nums"
    />
  )
}
