import { FileDown, ShieldCheck, UserX } from "lucide-react"

const REASONS = [
  { icon: UserX, title: "No signup", body: "Open a tool and start. No account, email or phone number needed." },
  { icon: FileDown, title: "Instant PDF", body: "Print or save a clean, A4-ready invoice the moment you are done." },
  { icon: ShieldCheck, title: "Private by default", body: "Your invoice data stays in your browser on the free plan." },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-heading" className="border-y bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="why-heading" className="sr-only">
          Why use BillKit
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
