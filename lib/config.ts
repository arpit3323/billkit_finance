/**
 * Central configuration for BillKit.
 * All tax rates, plan limits, prices and site-wide constants live here so
 * they can be updated in one place.
 */

export const SITE = {
  name: "BillKit",
  tagline: "Free GST invoices and finance calculators for India",
  url: "https://billkit.example.com",
  supportEmail: "support@billkit.example.com",
} as const

/** Mock plan for the current visitor. Switch to "pro" to preview ad-free UI. */
export const CURRENT_PLAN: PlanId = "free"

export type PlanId = "free" | "pro"

export const GST_RATES = [0, 5, 12, 18, 28] as const
export type GstRate = (typeof GST_RATES)[number]
export const DEFAULT_GST_RATE: GstRate = 18

export const INVOICE_UNITS = ["Nos", "Pcs", "Hrs", "Days", "Kg", "Ltr", "Mtr", "Box", "Set"] as const

export const PLAN_LIMITS = {
  free: {
    invoicesPerMonth: 3,
    savedClients: 0,
    savedItems: 0,
    logo: false,
    recurring: false,
    adFree: false,
    history: false,
  },
  pro: {
    invoicesPerMonth: Infinity,
    savedClients: 500,
    savedItems: 1000,
    logo: true,
    recurring: true,
    adFree: true,
    history: true,
  },
} as const

/** Mock usage counter shown on the invoice generator for free users. */
export const MOCK_INVOICES_USED_THIS_MONTH = 1

export const PRICING = {
  currency: "₹",
  pro: {
    monthly: 149,
    yearly: 1199,
  },
} as const

export const PRICING_FEATURES: {
  label: string
  free: string | boolean
  pro: string | boolean
}[] = [
  { label: "Invoices per month", free: `${PLAN_LIMITS.free.invoicesPerMonth}`, pro: "Unlimited" },
  { label: "Saved clients and items", free: false, pro: "Up to 500 clients" },
  { label: "Logo and branding", free: false, pro: true },
  { label: "Recurring invoices and reminders", free: false, pro: true },
  { label: "Ad-free experience", free: false, pro: true },
  { label: "Invoice history", free: false, pro: true },
  { label: "All finance calculators", free: true, pro: true },
  { label: "PDF download and print", free: true, pro: true },
]

/** Income tax slabs. `upto: null` means "and above". Rates are percentages. */
export type TaxSlab = { upto: number | null; rate: number }

export const INCOME_TAX = {
  yearLabel: "FY 2025-26 (AY 2026-27)",
  cessRate: 4,
  newRegime: {
    standardDeduction: 75000,
    rebateLimit: 1200000,
    maxRebate: 60000,
    allowsDeductions: false,
    slabs: [
      { upto: 400000, rate: 0 },
      { upto: 800000, rate: 5 },
      { upto: 1200000, rate: 10 },
      { upto: 1600000, rate: 15 },
      { upto: 2000000, rate: 20 },
      { upto: 2400000, rate: 25 },
      { upto: null, rate: 30 },
    ] satisfies TaxSlab[],
  },
  oldRegime: {
    standardDeduction: 50000,
    rebateLimit: 500000,
    maxRebate: 12500,
    allowsDeductions: true,
    slabs: [
      { upto: 250000, rate: 0 },
      { upto: 500000, rate: 5 },
      { upto: 1000000, rate: 20 },
      { upto: null, rate: 30 },
    ] satisfies TaxSlab[],
  },
} as const

export const CALCULATOR_LIMITS = {
  maxAmount: 1_000_000_000,
  maxLoanAmount: 1_000_000_000,
  maxInterestRate: 50,
  maxTenureYears: 40,
  maxSipMonthly: 10_000_000,
  maxSipYears: 50,
  maxReturnRate: 50,
} as const

/** GSTIN: 2-digit state code, 10-char PAN, entity number, 'Z', checksum. */
export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
export const GSTIN_HINT = "15 characters, e.g. 27AAPFU0939F1ZV"

export const INDIAN_STATES: { code: string; name: string }[] = [
  { code: "35", name: "Andaman and Nicobar Islands" },
  { code: "37", name: "Andhra Pradesh" },
  { code: "12", name: "Arunachal Pradesh" },
  { code: "18", name: "Assam" },
  { code: "10", name: "Bihar" },
  { code: "04", name: "Chandigarh" },
  { code: "22", name: "Chhattisgarh" },
  { code: "26", name: "Dadra and Nagar Haveli and Daman and Diu" },
  { code: "07", name: "Delhi" },
  { code: "30", name: "Goa" },
  { code: "24", name: "Gujarat" },
  { code: "06", name: "Haryana" },
  { code: "02", name: "Himachal Pradesh" },
  { code: "01", name: "Jammu and Kashmir" },
  { code: "20", name: "Jharkhand" },
  { code: "29", name: "Karnataka" },
  { code: "32", name: "Kerala" },
  { code: "38", name: "Ladakh" },
  { code: "31", name: "Lakshadweep" },
  { code: "23", name: "Madhya Pradesh" },
  { code: "27", name: "Maharashtra" },
  { code: "14", name: "Manipur" },
  { code: "17", name: "Meghalaya" },
  { code: "15", name: "Mizoram" },
  { code: "13", name: "Nagaland" },
  { code: "21", name: "Odisha" },
  { code: "34", name: "Puducherry" },
  { code: "03", name: "Punjab" },
  { code: "08", name: "Rajasthan" },
  { code: "11", name: "Sikkim" },
  { code: "33", name: "Tamil Nadu" },
  { code: "36", name: "Telangana" },
  { code: "16", name: "Tripura" },
  { code: "09", name: "Uttar Pradesh" },
  { code: "05", name: "Uttarakhand" },
  { code: "19", name: "West Bengal" },
]

export type ToolLink = { href: string; title: string; short: string; description: string }

export const INVOICE_TOOL: ToolLink = {
  href: "/gst-invoice-generator",
  title: "GST Invoice Generator",
  short: "Invoice Generator",
  description: "Create GST-compliant tax invoices with automatic CGST, SGST and IGST.",
}

export const CALCULATOR_TOOLS: ToolLink[] = [
  {
    href: "/gst-calculator",
    title: "GST Calculator",
    short: "GST",
    description: "Add or remove GST from any amount with a CGST and SGST split.",
  },
  {
    href: "/emi-calculator",
    title: "EMI Calculator",
    short: "EMI",
    description: "Monthly EMI, total interest and a full amortization schedule.",
  },
  {
    href: "/sip-calculator",
    title: "SIP Calculator",
    short: "SIP",
    description: "Estimate how a monthly SIP can grow over the years.",
  },
  {
    href: "/income-tax-calculator",
    title: "Income Tax Calculator",
    short: "Income Tax",
    description: "Compare your tax under the old and new regimes side by side.",
  },
]

export const ALL_TOOLS: ToolLink[] = [INVOICE_TOOL, ...CALCULATOR_TOOLS]
