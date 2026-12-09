"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Menu, X, LayoutDashboard } from "lucide-react"

interface LandingNavbarProps {
  isAuthenticated: boolean
  userName?: string | null
}

const NAV_LINKS = [
  { href: "#module-pipeline", label: "Pipeline" },
  { href: "#module-accounts", label: "Accounts & CSV" },
  { href: "#module-operations", label: "Tasks & Logs" },
  { href: "#module-ai", label: "Nova AI" },
  { href: "#security", label: "Architecture" },
]

export function LandingNavbar({ isAuthenticated, userName }: LandingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="h-8 w-8 rounded-lg bg-ink text-paper flex items-center justify-center font-display font-bold text-base shadow-xs group-hover:bg-accent transition-colors">
            N
          </span>
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-ink tracking-tight">NovaFlow</span>
            <span className="hidden sm:inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-ink/[0.04] border border-border text-muted">
              CRM Suite
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-muted hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Auth / Workspace Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-ink hover:bg-accent text-paper px-4 py-2 text-xs font-semibold transition-all shadow-xs"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>{userName ? `Open Workspace (${userName.split(" ")[0]})` : "Open Dashboard"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-border bg-paper hover:border-ink/40 px-3.5 py-2 text-xs font-semibold text-ink transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink hover:bg-accent text-paper px-4 py-2 text-xs font-semibold transition-all shadow-xs"
              >
                <span>Launch Workspace</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(prev => !prev)}
          className="md:hidden p-2 rounded-lg border border-border text-ink hover:bg-ink/[0.04] transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-paper px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-xs font-medium text-muted hover:text-ink hover:bg-ink/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-border flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-ink text-paper px-4 py-2.5 text-xs font-semibold"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>Open Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center rounded-lg border border-border bg-paper px-4 py-2.5 text-xs font-semibold text-ink"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink text-paper px-4 py-2.5 text-xs font-semibold"
                >
                  <span>Launch Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
