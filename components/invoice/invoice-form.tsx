"use client"

import { ImagePlus } from "lucide-react"
import { LineItemsEditor } from "@/components/invoice/line-items-editor"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CURRENT_PLAN, GSTIN_HINT, INDIAN_STATES } from "@/lib/config"
import type { InvoiceData, Party } from "@/lib/invoice"
import { validateGstin } from "@/lib/validation"

type Props = { invoice: InvoiceData; onChange: (next: InvoiceData) => void }

export function InvoiceForm({ invoice, onChange }: Props) {
  const set = <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => onChange({ ...invoice, [key]: value })
  const setParty = (who: "seller" | "buyer", patch: Partial<Party>) => {
    const next = { ...invoice, [who]: { ...invoice[who], ...patch } }
    if (who === "buyer" && patch.state !== undefined) next.placeOfSupply = patch.state
    onChange(next)
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()} aria-label="Invoice details">
      <Section title="Seller details" description="Your business, as it should appear on the invoice.">
        <PartyFields prefix="seller" party={invoice.seller} onChange={(p) => setParty("seller", p)} gstinRequired />
        <LogoUpload />
      </Section>

      <Section title="Buyer details" description="Who you are billing.">
        <PartyFields prefix="buyer" party={invoice.buyer} onChange={(p) => setParty("buyer", p)} />
      </Section>

      <Section title="Invoice details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="inv-number" label="Invoice number">
            <Input id="inv-number" value={invoice.number} onChange={(e) => set("number", e.target.value)} className="h-10" />
          </Field>
          <Field id="inv-pos" label="Place of supply">
            <StateSelect id="inv-pos" value={invoice.placeOfSupply} onChange={(v) => set("placeOfSupply", v)} />
          </Field>
          <Field id="inv-date" label="Invoice date">
            <Input id="inv-date" type="date" value={invoice.date} onChange={(e) => set("date", e.target.value)} className="h-10" />
          </Field>
          <Field
            id="inv-due"
            label="Due date"
            error={invoice.dueDate && invoice.date && invoice.dueDate < invoice.date ? "Due date is before the invoice date" : null}
          >
            <Input
              id="inv-due"
              type="date"
              min={invoice.date}
              value={invoice.dueDate}
              onChange={(e) => set("dueDate", e.target.value)}
              className="h-10"
            />
          </Field>
        </div>
      </Section>

      <Section title="Line items">
        <LineItemsEditor items={invoice.items} onChange={(items) => set("items", items)} />
      </Section>

      <Section title="Notes and terms">
        <Field id="inv-notes" label="Notes">
          <Textarea id="inv-notes" rows={2} value={invoice.notes} onChange={(e) => set("notes", e.target.value)} />
        </Field>
        <Field id="inv-terms" label="Terms and conditions">
          <Textarea id="inv-terms" rows={3} value={invoice.terms} onChange={(e) => set("terms", e.target.value)} />
        </Field>
      </Section>

      <Section title="Bank details">
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["bankName", "Bank name"],
              ["accountName", "Account holder"],
              ["accountNumber", "Account number"],
              ["ifsc", "IFSC code"],
            ] as const
          ).map(([key, label]) => (
            <Field key={key} id={`bank-${key}`} label={label}>
              <Input
                id={`bank-${key}`}
                value={invoice.bank[key]}
                inputMode={key === "accountNumber" ? "numeric" : undefined}
                onChange={(e) =>
                  set("bank", { ...invoice.bank, [key]: key === "ifsc" ? e.target.value.toUpperCase() : e.target.value })
                }
                className="h-10"
              />
            </Field>
          ))}
        </div>
      </Section>

      <Section title="Signature">
        <Field id="inv-signatory" label="Authorised signatory name" hint="Shown under the signature line on the invoice.">
          <Input id="inv-signatory" value={invoice.signatory} onChange={(e) => set("signatory", e.target.value)} className="h-10" />
        </Field>
      </Section>
    </form>
  )
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">
          <h2>{title}</h2>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string | null
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-sm text-destructive" role="alert" id={`${id}-error`}>
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function PartyFields({
  prefix,
  party,
  onChange,
  gstinRequired,
}: {
  prefix: string
  party: Party
  onChange: (patch: Partial<Party>) => void
  gstinRequired?: boolean
}) {
  const gstinError = validateGstin(party.gstin)
  const gstinId = `${prefix}-gstin`
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id={`${prefix}-name`} label={prefix === "seller" ? "Business name" : "Buyer name"}>
          <Input id={`${prefix}-name`} value={party.name} onChange={(e) => onChange({ name: e.target.value })} className="h-10" autoComplete="organization" />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id={`${prefix}-address`} label="Address">
          <Textarea id={`${prefix}-address`} rows={2} value={party.address} onChange={(e) => onChange({ address: e.target.value })} />
        </Field>
      </div>
      <Field id={gstinId} label={gstinRequired ? "GSTIN" : "GSTIN (optional)"} hint={GSTIN_HINT} error={gstinError}>
        <Input
          id={gstinId}
          value={party.gstin}
          maxLength={15}
          placeholder="27AAPFU0939F1ZV"
          onChange={(e) => onChange({ gstin: e.target.value.toUpperCase().replace(/\s/g, "") })}
          aria-invalid={Boolean(gstinError)}
          aria-describedby={gstinError ? `${gstinId}-error` : `${gstinId}-hint`}
          className="h-10 font-mono uppercase"
        />
      </Field>
      <Field id={`${prefix}-state`} label="State">
        <StateSelect id={`${prefix}-state`} value={party.state} onChange={(state) => onChange({ state })} />
      </Field>
    </div>
  )
}

function StateSelect({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} className="h-10 w-full">
        <SelectValue placeholder="Select state" />
      </SelectTrigger>
      <SelectContent>
        {INDIAN_STATES.map((s) => (
          <SelectItem key={s.code} value={s.code}>
            {s.code} · {s.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function LogoUpload() {
  const locked = CURRENT_PLAN === "free"
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="seller-logo" className="flex items-center gap-2">
        Business logo
        {locked && <Badge className="bg-cta text-cta-foreground">Pro</Badge>}
      </Label>
      <label
        htmlFor="seller-logo"
        aria-disabled={locked}
        className="flex items-center gap-3 rounded-lg border border-dashed p-4 text-sm text-muted-foreground aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
      >
        <ImagePlus className="size-5" aria-hidden="true" />
        {locked ? "Logo upload is available on the Pro plan" : "Upload PNG or JPG"}
      </label>
      <input id="seller-logo" type="file" accept="image/png,image/jpeg" disabled={locked} className="sr-only" />
    </div>
  )
}
