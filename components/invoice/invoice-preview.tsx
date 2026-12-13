import { calculateInvoiceTotals, calculateLine } from "@/lib/calculations"
import { amountInWords, formatDate, formatINR } from "@/lib/format"
import { stateName, toNum, type InvoiceData, type Party } from "@/lib/invoice"

export function InvoicePreview({ invoice }: { invoice: InvoiceData }) {
  const sellerState = invoice.seller.state
  const supplyState = invoice.placeOfSupply || invoice.buyer.state
  const isInterState = Boolean(sellerState && supplyState && sellerState !== supplyState)

  const lines = invoice.items.map((item) => ({
    item,
    calc: calculateLine({
      quantity: toNum(item.quantity),
      rate: toNum(item.rate),
      discount: Math.min(toNum(item.discount), 100),
      gstRate: Number(item.gstRate),
    }),
  }))
  const totals = calculateInvoiceTotals(
    lines.map(({ item }) => ({
      quantity: toNum(item.quantity),
      rate: toNum(item.rate),
      discount: Math.min(toNum(item.discount), 100),
      gstRate: Number(item.gstRate),
    })),
    isInterState,
  )

  return (
    <div className="overflow-x-auto rounded-xl print:overflow-visible">
      <article
        id="invoice-print"
        aria-label="Invoice preview"
        className="invoice-paper mx-auto flex aspect-[1/1.414] min-w-[560px] flex-col gap-6 rounded-xl border p-8 text-[13px] leading-normal shadow-md print:aspect-auto print:min-w-0 print:rounded-none print:border-0 print:p-0 print:shadow-none"
      >
        <header className="flex items-start justify-between gap-6 border-b border-current/10 pb-5">
          <div className="flex flex-col gap-1">
            <p className="text-lg font-semibold">{invoice.seller.name || "Your business name"}</p>
            <p className="whitespace-pre-line opacity-70">{invoice.seller.address}</p>
            {invoice.seller.gstin && <p className="font-mono text-xs">GSTIN: {invoice.seller.gstin}</p>}
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--invoice-accent)] uppercase">Tax Invoice</p>
            <p className="font-semibold">{invoice.number || "—"}</p>
            <p className="opacity-70">Date: {invoice.date ? formatDate(invoice.date) : "—"}</p>
            <p className="opacity-70">Due: {invoice.dueDate ? formatDate(invoice.dueDate) : "—"}</p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-6">
          <PartyBlock title="Bill to" party={invoice.buyer} />
          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-semibold tracking-wider uppercase opacity-60">Place of supply</p>
            <p>{supplyState ? `${supplyState} · ${stateName(supplyState)}` : "—"}</p>
            <p className="text-xs opacity-70">{isInterState ? "Inter-state supply (IGST)" : "Intra-state supply (CGST + SGST)"}</p>
          </div>
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr className="border-y border-current/15 text-left text-[11px] tracking-wide uppercase opacity-70">
              <th scope="col" className="py-2 pr-2 font-semibold">#</th>
              <th scope="col" className="py-2 pr-2 font-semibold">Item</th>
              <th scope="col" className="py-2 pr-2 font-semibold">HSN/SAC</th>
              <th scope="col" className="py-2 pr-2 text-right font-semibold">Qty</th>
              <th scope="col" className="py-2 pr-2 text-right font-semibold">Rate</th>
              <th scope="col" className="py-2 pr-2 text-right font-semibold">Disc.</th>
              <th scope="col" className="py-2 pr-2 text-right font-semibold">GST</th>
              <th scope="col" className="py-2 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {lines.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-6 text-center opacity-60">
                  No line items
                </td>
              </tr>
            ) : (
              lines.map(({ item, calc }, i) => (
                <tr key={item.id} className="border-b border-current/10 align-top">
                  <td className="py-2 pr-2">{i + 1}</td>
                  <td className="py-2 pr-2">{item.description || "—"}</td>
                  <td className="py-2 pr-2 font-mono text-xs">{item.hsn || "—"}</td>
                  <td className="py-2 pr-2 text-right whitespace-nowrap">
                    {toNum(item.quantity)} {item.unit}
                  </td>
                  <td className="py-2 pr-2 text-right">{formatINR(toNum(item.rate))}</td>
                  <td className="py-2 pr-2 text-right">{Math.min(toNum(item.discount), 100)}%</td>
                  <td className="py-2 pr-2 text-right">{item.gstRate}%</td>
                  <td className="py-2 text-right">{formatINR(calc.taxable)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="grid grid-cols-[1fr_auto] gap-8">
          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-semibold tracking-wider uppercase opacity-60">Amount in words</p>
            <p className="font-medium">{amountInWords(totals.grandTotal)}</p>
          </div>
          <dl className="flex min-w-56 flex-col gap-1.5 tabular-nums">
            <TotalRow label="Subtotal" value={totals.subtotal} />
            {totals.discount > 0 && <TotalRow label="Discount" value={-totals.discount} />}
            <TotalRow label="Taxable value" value={totals.taxable} />
            {isInterState ? (
              <TotalRow label="IGST" value={totals.igst} />
            ) : (
              <>
                <TotalRow label="CGST" value={totals.cgst} />
                <TotalRow label="SGST" value={totals.sgst} />
              </>
            )}
            {totals.roundOff !== 0 && <TotalRow label="Round off" value={totals.roundOff} />}
            <div className="mt-1 flex justify-between gap-6 border-t border-current/15 pt-2 text-base font-semibold">
              <dt>Grand total</dt>
              <dd className="text-[var(--invoice-accent)]">{formatINR(totals.grandTotal)}</dd>
            </div>
          </dl>
        </div>

        <footer className="mt-auto grid grid-cols-2 gap-6 border-t border-current/10 pt-5">
          <div className="flex flex-col gap-3">
            {(invoice.bank.bankName || invoice.bank.accountNumber) && (
              <div className="flex flex-col gap-0.5">
                <p className="text-[11px] font-semibold tracking-wider uppercase opacity-60">Bank details</p>
                {invoice.bank.bankName && <p>{invoice.bank.bankName}</p>}
                {invoice.bank.accountName && <p className="opacity-80">A/c name: {invoice.bank.accountName}</p>}
                {invoice.bank.accountNumber && <p className="font-mono text-xs">A/c no: {invoice.bank.accountNumber}</p>}
                {invoice.bank.ifsc && <p className="font-mono text-xs">IFSC: {invoice.bank.ifsc}</p>}
              </div>
            )}
            {invoice.notes && <p className="opacity-80">{invoice.notes}</p>}
            {invoice.terms && (
              <div className="flex flex-col gap-0.5">
                <p className="text-[11px] font-semibold tracking-wider uppercase opacity-60">Terms</p>
                <p className="text-xs opacity-70">{invoice.terms}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col items-end justify-end gap-1 text-right">
            <p className="text-xs opacity-70">For {invoice.seller.name || "your business"}</p>
            <div className="mt-10 w-44 border-t border-current/40" aria-hidden="true" />
            <p className="font-medium">{invoice.signatory || "Authorised signatory"}</p>
            <p className="text-xs opacity-60">Authorised signatory</p>
          </div>
        </footer>
      </article>
    </div>
  )
}

function PartyBlock({ title, party }: { title: string; party: Party }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[11px] font-semibold tracking-wider uppercase opacity-60">{title}</p>
      <p className="font-semibold">{party.name || "Buyer name"}</p>
      <p className="whitespace-pre-line opacity-70">{party.address}</p>
      {party.gstin && <p className="font-mono text-xs">GSTIN: {party.gstin}</p>}
      {party.state && <p className="text-xs opacity-70">State: {stateName(party.state)}</p>}
    </div>
  )
}

function TotalRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="opacity-70">{label}</dt>
      <dd>{formatINR(value)}</dd>
    </div>
  )
}
