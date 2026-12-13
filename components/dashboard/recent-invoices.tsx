import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, formatINR } from "@/lib/format"
import { MOCK_INVOICES, type InvoiceStatus } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const STATUS_STYLES: Record<InvoiceStatus, string> = {
  Paid: "border-success/30 bg-success/10 text-success",
  Pending: "border-warning/40 bg-warning/10 text-foreground",
  Overdue: "border-destructive/30 bg-destructive/10 text-destructive",
}

export function RecentInvoices() {
  return (
    <Card className="min-w-0 shadow-sm">
      <CardHeader>
        <CardTitle>
          <h2 className="text-base">Recent invoices</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {MOCK_INVOICES.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">No invoices yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead className="hidden sm:table-cell">Due</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_INVOICES.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs">{inv.number}</TableCell>
                  <TableCell className="max-w-40 truncate">{inv.client}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">{formatDate(inv.dueDate)}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatINR(inv.amount, { whole: true })}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={cn(STATUS_STYLES[inv.status])}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
