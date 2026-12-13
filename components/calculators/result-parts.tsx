import { AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function InputsCard({ children, title = "Your details" }: { children: React.ReactNode; title?: string }) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{children}</CardContent>
    </Card>
  )
}

export function ResultCard({ children, title = "Result" }: { children: React.ReactNode; title?: string }) {
  return (
    <Card className="shadow-sm" aria-live="polite">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">{children}</CardContent>
    </Card>
  )
}

export function ResultStat({
  label,
  value,
  emphasis,
  swatch,
}: {
  label: string
  value: string
  emphasis?: boolean
  swatch?: string
}) {
  return (
    <div className={cn("flex flex-col gap-1 rounded-lg border p-4", emphasis && "border-primary/30 bg-secondary")}>
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        {swatch && <span className="size-2.5 rounded-full" style={{ background: swatch }} aria-hidden="true" />}
        {label}
      </dt>
      <dd className={cn("text-xl font-semibold tabular-nums", emphasis && "text-2xl text-primary")}>{value}</dd>
    </div>
  )
}

export function InvalidInputState() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
      <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
      Fix the highlighted fields above to see your result.
    </div>
  )
}
