"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronDown, FilePlus2, Menu } from "lucide-react"
import { Logo } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CALCULATOR_TOOLS, INVOICE_TOOL } from "@/lib/config"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const navLink = (href: string) =>
    cn(
      "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
      pathname === href && "text-foreground",
    )

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70 print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              Tools
              <ChevronDown className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72">
              <DropdownMenuItem asChild>
                <Link href={INVOICE_TOOL.href} className="flex flex-col items-start gap-0.5">
                  <span className="font-medium">{INVOICE_TOOL.title}</span>
                  <span className="text-xs text-muted-foreground">{INVOICE_TOOL.description}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Calculators</DropdownMenuLabel>
              {CALCULATOR_TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.href} asChild>
                  <Link href={tool.href}>{tool.title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/pricing" className={navLink("/pricing")}>
            Pricing
          </Link>
          <Link href="/dashboard" className={navLink("/dashboard")}>
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="ghost" size="lg" className="hidden md:inline-flex">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="lg" className="hidden bg-cta text-cta-foreground hover:bg-cta/85 sm:inline-flex">
            <Link href={INVOICE_TOOL.href}>
              <FilePlus2 data-icon="inline-start" aria-hidden="true" />
              Create Invoice
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Open menu">
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pb-6" onClick={() => setOpen(false)}>
                <p className="px-3 pt-2 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Tools</p>
                <Link href={INVOICE_TOOL.href} className={navLink(INVOICE_TOOL.href)}>
                  {INVOICE_TOOL.title}
                </Link>
                {CALCULATOR_TOOLS.map((tool) => (
                  <Link key={tool.href} href={tool.href} className={navLink(tool.href)}>
                    {tool.title}
                  </Link>
                ))}
                <p className="px-3 pt-4 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Account
                </p>
                <Link href="/pricing" className={navLink("/pricing")}>
                  Pricing
                </Link>
                <Link href="/dashboard" className={navLink("/dashboard")}>
                  Dashboard
                </Link>
                <Link href="/login" className={navLink("/login")}>
                  Login
                </Link>
                <Button asChild size="lg" className="mt-4 h-10 bg-cta text-cta-foreground hover:bg-cta/85">
                  <Link href={INVOICE_TOOL.href}>Create Invoice</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
