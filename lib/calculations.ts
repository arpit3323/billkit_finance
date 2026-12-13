import { INCOME_TAX, type TaxSlab } from "@/lib/config"

const round2 = (n: number) => Math.round(n * 100) / 100

/* ---------- GST ---------- */

export type GstMode = "add" | "remove"

export function calculateGst(amount: number, rate: number, mode: GstMode) {
  const base = mode === "add" ? amount : (amount * 100) / (100 + rate)
  const gst = mode === "add" ? (amount * rate) / 100 : amount - base
  const total = base + gst
  return {
    base: round2(base),
    gst: round2(gst),
    total: round2(total),
    cgst: round2(gst / 2),
    sgst: round2(gst / 2),
  }
}

/* ---------- EMI ---------- */

export type AmortizationRow = {
  month: number
  emi: number
  principal: number
  interest: number
  balance: number
}

export function calculateEmi(principal: number, annualRate: number, months: number) {
  if (principal <= 0 || months <= 0) {
    return { emi: 0, totalInterest: 0, totalPayment: 0, schedule: [] as AmortizationRow[] }
  }
  const r = annualRate / 12 / 100
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1)

  const schedule: AmortizationRow[] = []
  let balance = principal
  for (let month = 1; month <= months; month++) {
    const interest = balance * r
    const principalPart = Math.min(emi - interest, balance)
    balance = Math.max(balance - principalPart, 0)
    schedule.push({
      month,
      emi: round2(emi),
      principal: round2(principalPart),
      interest: round2(interest),
      balance: round2(balance),
    })
  }

  const totalPayment = emi * months
  return {
    emi: round2(emi),
    totalInterest: round2(totalPayment - principal),
    totalPayment: round2(totalPayment),
    schedule,
  }
}

/* ---------- SIP ---------- */

export function calculateSip(monthly: number, annualReturn: number, years: number) {
  const i = annualReturn / 12 / 100
  const futureValue = (months: number) =>
    i === 0 ? monthly * months : monthly * (((1 + i) ** months - 1) / i) * (1 + i)

  const growth = Array.from({ length: Math.max(years, 0) + 1 }, (_, year) => {
    const months = year * 12
    return {
      year,
      invested: Math.round(monthly * months),
      value: Math.round(futureValue(months)),
    }
  })

  const invested = monthly * years * 12
  const total = futureValue(years * 12)
  return {
    invested: Math.round(invested),
    returns: Math.round(total - invested),
    total: Math.round(total),
    growth,
  }
}

/* ---------- Income tax ---------- */

export type TaxRegime = "new" | "old"

function taxOnSlabs(income: number, slabs: readonly TaxSlab[]) {
  let tax = 0
  let lower = 0
  for (const slab of slabs) {
    const upper = slab.upto ?? Infinity
    if (income > lower) {
      tax += ((Math.min(income, upper) - lower) * slab.rate) / 100
    }
    lower = upper
  }
  return tax
}

export function calculateIncomeTax(grossIncome: number, deductions: number, regime: TaxRegime) {
  const rules = regime === "new" ? INCOME_TAX.newRegime : INCOME_TAX.oldRegime
  const allowedDeductions = rules.allowsDeductions ? deductions : 0
  const taxableIncome = Math.max(grossIncome - rules.standardDeduction - allowedDeductions, 0)
  const slabTax = taxOnSlabs(taxableIncome, rules.slabs)
  const rebate = taxableIncome <= rules.rebateLimit ? Math.min(slabTax, rules.maxRebate) : 0
  const taxAfterRebate = slabTax - rebate
  const cess = (taxAfterRebate * INCOME_TAX.cessRate) / 100
  const totalTax = taxAfterRebate + cess
  return {
    regime,
    standardDeduction: rules.standardDeduction,
    deductions: allowedDeductions,
    taxableIncome: Math.round(taxableIncome),
    slabTax: Math.round(slabTax),
    rebate: Math.round(rebate),
    cess: Math.round(cess),
    totalTax: Math.round(totalTax),
    effectiveRate: grossIncome > 0 ? round2((totalTax / grossIncome) * 100) : 0,
  }
}

/* ---------- Invoice ---------- */

export type InvoiceLineInput = {
  quantity: number
  rate: number
  discount: number
  gstRate: number
}

export function calculateLine(line: InvoiceLineInput) {
  const gross = line.quantity * line.rate
  const discount = (gross * line.discount) / 100
  const taxable = gross - discount
  const tax = (taxable * line.gstRate) / 100
  return { gross, discount, taxable, tax, total: taxable + tax }
}

export function calculateInvoiceTotals(lines: InvoiceLineInput[], isInterState: boolean) {
  const totals = lines.reduce(
    (acc, line) => {
      const l = calculateLine(line)
      acc.subtotal += l.gross
      acc.discount += l.discount
      acc.taxable += l.taxable
      acc.tax += l.tax
      return acc
    },
    { subtotal: 0, discount: 0, taxable: 0, tax: 0 },
  )

  const exactTotal = totals.taxable + totals.tax
  const grandTotal = Math.round(exactTotal)

  return {
    subtotal: round2(totals.subtotal),
    discount: round2(totals.discount),
    taxable: round2(totals.taxable),
    cgst: isInterState ? 0 : round2(totals.tax / 2),
    sgst: isInterState ? 0 : round2(totals.tax / 2),
    igst: isInterState ? round2(totals.tax) : 0,
    totalTax: round2(totals.tax),
    roundOff: round2(grandTotal - exactTotal),
    grandTotal,
  }
}
