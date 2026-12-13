import Link from "next/link"
import { Logo } from "@/components/logo"
import { ALL_TOOLS, SITE } from "@/lib/config"

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/pricing", label: "Pricing" },
  { href: "/sitemap.xml", label: "Sitemap" },
]

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
]

export function SiteFooter() {
  return (
    <footer className="border-t bg-card print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{SITE.tagline}.</p>
        </div>
        <FooterColumn title="Tools" links={ALL_TOOLS.map((t) => ({ href: t.href, label: t.title }))} />
        <FooterColumn title="Company" links={COMPANY_LINKS} />
        <FooterColumn title="Legal" links={LEGAL_LINKS} />
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs leading-relaxed text-muted-foreground md:flex-row md:justify-between">
          <p className="max-w-2xl text-pretty">
            Disclaimer: Calculators on {SITE.name} provide estimates for general information only and are not
            financial, legal or tax advice. Please consult a qualified professional before making decisions.
          </p>
          <p>
            © <CopyrightYear /> {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

async function CopyrightYear() {
  "use cache"
  return <>{new Date().getFullYear()}</>
}
