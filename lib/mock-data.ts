/**
 * MOCK DATA — used only for UI previews. Replace with real data sources
 * once a backend is connected.
 */

export type InvoiceStatus = "Paid" | "Pending" | "Overdue"

export type MockInvoice = {
  id: string
  number: string
  client: string
  date: string
  dueDate: string
  amount: number
  status: InvoiceStatus
}

export type MockClient = {
  id: string
  name: string
  gstin: string
  state: string
  invoices: number
  outstanding: number
}

export const MOCK_INVOICES: MockInvoice[] = [
  { id: "1", number: "INV-2026-042", client: "Sharma Textiles Pvt Ltd", date: "2026-12-10", dueDate: "2026-12-25", amount: 84960, status: "Pending" },
  { id: "2", number: "INV-2026-041", client: "Kaveri Foods LLP", date: "2026-12-06", dueDate: "2026-12-21", amount: 23600, status: "Paid" },
  { id: "3", number: "INV-2026-040", client: "Mehta & Sons Traders", date: "2026-12-02", dueDate: "2026-12-12", amount: 141600, status: "Overdue" },
  { id: "4", number: "INV-2026-039", client: "Nilgiri Design Studio", date: "2026-11-28", dueDate: "2026-12-13", amount: 59000, status: "Paid" },
  { id: "5", number: "INV-2026-038", client: "Sharma Textiles Pvt Ltd", date: "2026-11-21", dueDate: "2026-12-06", amount: 35400, status: "Paid" },
  { id: "6", number: "INV-2026-037", client: "Coastal Logistics Co.", date: "2026-11-15", dueDate: "2026-11-30", amount: 97350, status: "Overdue" },
]

export const MOCK_CLIENTS: MockClient[] = [
  { id: "c1", name: "Sharma Textiles Pvt Ltd", gstin: "27AAECS1234F1Z5", state: "Maharashtra", invoices: 14, outstanding: 84960 },
  { id: "c2", name: "Kaveri Foods LLP", gstin: "29AALFK5678K1ZQ", state: "Karnataka", invoices: 9, outstanding: 0 },
  { id: "c3", name: "Mehta & Sons Traders", gstin: "24AAKFM9012L1Z2", state: "Gujarat", invoices: 6, outstanding: 141600 },
  { id: "c4", name: "Nilgiri Design Studio", gstin: "33ABCPN3456M1ZX", state: "Tamil Nadu", invoices: 4, outstanding: 0 },
  { id: "c5", name: "Coastal Logistics Co.", gstin: "32AAHFC7890N1ZD", state: "Kerala", invoices: 3, outstanding: 97350 },
]

export const MOCK_STATS = {
  invoicesThisMonth: 3,
  totalBilled: 250160,
  pendingPayments: 323910,
}
