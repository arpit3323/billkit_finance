const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
})

const inrWholeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 })

export function formatINR(value: number, opts: { whole?: boolean } = {}) {
  const safe = Number.isFinite(value) ? value : 0
  return opts.whole ? inrWholeFormatter.format(safe) : inrFormatter.format(safe)
}

export function formatNumber(value: number) {
  return numberFormatter.format(Number.isFinite(value) ? value : 0)
}

/** Compact Indian notation for chart axes: 1.2L, 3.4Cr. */
export function formatCompactINR(value: number) {
  const abs = Math.abs(value)
  if (abs >= 1e7) return `₹${(value / 1e7).toFixed(1)}Cr`
  if (abs >= 1e5) return `₹${(value / 1e5).toFixed(1)}L`
  if (abs >= 1e3) return `₹${(value / 1e3).toFixed(0)}K`
  return `₹${Math.round(value)}`
}

export function formatDate(iso: string) {
  if (!iso) return "—"
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
}

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
]
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]

function belowHundred(n: number) {
  if (n < 20) return ONES[n]
  return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ""}`
}

function belowThousand(n: number) {
  const hundreds = Math.floor(n / 100)
  const rest = n % 100
  const parts: string[] = []
  if (hundreds) parts.push(`${ONES[hundreds]} Hundred`)
  if (rest) parts.push(belowHundred(rest))
  return parts.join(" ")
}

/** Converts a whole number to words using the Indian system (thousand, lakh, crore). */
function integerToIndianWords(n: number): string {
  if (n === 0) return "Zero"
  const crore = Math.floor(n / 1e7)
  const lakh = Math.floor((n % 1e7) / 1e5)
  const thousand = Math.floor((n % 1e5) / 1e3)
  const rest = n % 1e3
  const parts: string[] = []
  if (crore) parts.push(`${integerToIndianWords(crore)} Crore`)
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`)
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`)
  if (rest) parts.push(belowThousand(rest))
  return parts.join(" ")
}

export function amountInWords(amount: number) {
  if (!Number.isFinite(amount) || amount < 0) return ""
  const rupees = Math.floor(amount)
  const paise = Math.round((amount - rupees) * 100)
  let words = `Indian Rupees ${integerToIndianWords(rupees)}`
  if (paise > 0) words += ` and ${belowHundred(paise)} Paise`
  return `${words} Only`
}
