import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatINR } from "@/lib/format"
import { MOCK_CLIENTS } from "@/lib/mock-data"

export function ClientList() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>
          <h2 className="text-base">Clients</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y">
          {MOCK_CLIENTS.map((c) => (
            <li key={c.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground"
                aria-hidden="true"
              >
                {c.name
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="truncate font-mono text-xs text-muted-foreground">{c.gstin}</p>
              </div>
              <div className="text-right">
                <p className="text-sm tabular-nums">{c.outstanding > 0 ? formatINR(c.outstanding, { whole: true }) : "Settled"}</p>
                <p className="text-xs text-muted-foreground">{c.invoices} invoices</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
