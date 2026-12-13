import { DEFAULT_GST_RATE, INDIAN_STATES } from "@/lib/config"

export type Party = { name: string; address: string; gstin: string; state: string }

export type LineItem = {
  id: string
  description: string
  hsn: string
  quantity: string
  unit: string
  rate: string
  discount: string
  gstRate: string
}

export type InvoiceData = {
  seller: Party
  buyer: Party
  number: string
  date: string
  dueDate: string
  placeOfSupply: string
  items: LineItem[]
  notes: string
  terms: string
  bank: { bankName: string; accountName: string; accountNumber: string; ifsc: string }
  signatory: string
}

export function newLineItem(): LineItem {
  return {
    id: crypto.randomUUID(),
    description: "",
    hsn: "",
    quantity: "1",
    unit: "Nos",
    rate: "0",
    discount: "0",
    gstRate: String(DEFAULT_GST_RATE),
  }
}

/** Today's date in India, identical on server and client renders. */
function todayInIndia(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86_400_000)
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d)
}

/** Sample starting invoice so the preview is never empty. */
export function createDefaultInvoice(): InvoiceData {
  return {
    seller: {
      name: "Acme Creative Studio",
      address: "402, Lotus Business Park\nAndheri East, Mumbai 400069",
      gstin: "27AAPFU0939F1ZV",
      state: "27",
    },
    buyer: {
      name: "Kaveri Foods LLP",
      address: "18, 3rd Cross, Indiranagar\nBengaluru 560038",
      gstin: "",
      state: "29",
    },
    number: "INV-2026-001",
    date: todayInIndia(),
    dueDate: todayInIndia(15),
    placeOfSupply: "29",
    items: [
      { id: "item-1", description: "Brand identity design", hsn: "998391", quantity: "1", unit: "Nos", rate: "45000", discount: "10", gstRate: "18" },
      { id: "item-2", description: "Social media creatives", hsn: "998391", quantity: "12", unit: "Pcs", rate: "1500", discount: "0", gstRate: "18" },
    ],
    notes: "Thank you for your business.",
    terms: "Payment due within 15 days. Late payments may attract 1.5% monthly interest.",
    bank: { bankName: "HDFC Bank", accountName: "Acme Creative Studio", accountNumber: "50200012345678", ifsc: "HDFC0001234" },
    signatory: "Rohan Mehta",
  }
}

export function createBlankInvoice(): InvoiceData {
  return {
    seller: { name: "", address: "", gstin: "", state: "" },
    buyer: { name: "", address: "", gstin: "", state: "" },
    number: "INV-001",
    date: todayInIndia(),
    dueDate: todayInIndia(15),
    placeOfSupply: "",
    items: [newLineItem()],
    notes: "",
    terms: "",
    bank: { bankName: "", accountName: "", accountNumber: "", ifsc: "" },
    signatory: "",
  }
}

/** Parse a numeric text field, treating empty, invalid or negative as 0. */
export function toNum(value: string) {
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : 0
}

export function stateName(code: string) {
  return INDIAN_STATES.find((s) => s.code === code)?.name ?? ""
}
