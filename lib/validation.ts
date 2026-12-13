import { GSTIN_REGEX } from "@/lib/config"

export type ParsedNumber = { value: number; error: string | null }

export function parseAmount(
  raw: string,
  { min = 0, max = Infinity, label = "Value", required = true }: { min?: number; max?: number; label?: string; required?: boolean } = {},
): ParsedNumber {
  const trimmed = raw.trim()
  if (trimmed === "") {
    return { value: 0, error: required ? `${label} is required` : null }
  }
  const value = Number(trimmed)
  if (!Number.isFinite(value)) return { value: 0, error: `${label} must be a number` }
  if (value < 0) return { value: 0, error: `${label} cannot be negative` }
  if (value < min) return { value: min, error: `${label} must be at least ${min.toLocaleString("en-IN")}` }
  if (value > max) return { value: max, error: `${label} must be at most ${max.toLocaleString("en-IN")}` }
  return { value, error: null }
}

export function validateGstin(raw: string, { required = false } = {}) {
  const value = raw.trim().toUpperCase()
  if (!value) return required ? "GSTIN is required" : null
  if (value.length !== 15) return "GSTIN must be exactly 15 characters"
  if (!GSTIN_REGEX.test(value)) return "GSTIN format looks incorrect"
  return null
}
