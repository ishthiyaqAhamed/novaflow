import Link from "next/link"
import {
  ShieldCheck,
  Users,
  KeyRound,
  Activity,
  ArrowRight,
  Database,
  Lock,
} from "lucide-react"

interface LandingSecurityAndFooterProps {
  isAuthenticated: boolean
}

const SECURITY_PILLARS = [
  {
    icon: Database,
    eyebrow: "Tenant Isolation",
    title: "Strict Workspace Boundaries",
    description:
      "Every Deal, Contact, Company, Task, and ActivityLog carries a required workspaceId foreign key with composite PostgreSQL indexes—preventing cross-tenant data leakage.",
  },
  {
    icon: Users,
    eyebrow: "Workspace RBAC",
    title: "Team Invites & Role Permissions",
    description:
      "Invite teammates by email via Resend and govern access with OWNER, ADMIN, and MEMBER roles directly inside your Workspace settings.",
  },
  {
    icon: KeyRound,
    eyebrow: "OTP & Session Auth",
    title: "6-Digit Verification & HTTP-Only Cookies",
    description:
      "bcryptjs password hashing paired with single-use 10-minute email OTP verification, password recovery codes, and HTTP-only SameSite session cookies.",
  },
  {
    icon: Activity,
    eyebrow: "Observability",
    title: "Isolated Super Admin Telemetry",
    description:
      "Dedicated /admin portal monitoring user registrations, live OTP dispatch and consumption rates, PostgreSQL latency, and Resend email health.",
  },
]

const STACK_BADGES = [
  "Next.js 16 App Router",
  "TypeScript Strict",
  "Supabase PostgreSQL",
  "Prisma ORM 7 + pg.Pool",
  "OpenAI GPT-4o Copilot",
  "Resend Email API",
  "Tailwind CSS v4",
]

export function LandingSecuritySection({ isAuthenticated }: LandingSecurityAndFooterProps) {
  return (
    <>
      {/* Security, Multi-Tenancy & Reliability Section */}
      <section id="security" className="scroll-mt-24 py-16 sm:py-24 border-t border-border">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink/[0.04] border border-border text-ink text-[11px] font-mono font-semibold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5 text-signal" />
            <span>Multi-Tenant Security &amp; Architecture</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Engineered for isolated SaaS workspaces from the database up.
          </h2>

          <p className="text-sm text-muted leading-relaxed">
            Built on Next.js 16 Server Components, Prisma ORM 7 with pooled PostgreSQL connections,
            and strict workspace-level authorization on every mutation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECURITY_PILLARS.map(pillar => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-paper p-6 shadow-xs hover:border-ink/25 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-[#FBF9F5] border border-border flex items-center justify-center text-ink">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-muted px-2.5 py-1 rounded-full bg-ink/[0.03] border border-border/80">
                    {pillar.eyebrow}
                  </span>
                </div>
                <h3 className="text-base font-bold text-ink mb-2">{pillar.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{pillar.description}</p>
              </div>
            )
          })}
        </div>

        {/* Verified Tech Stack Strip */}
        <div className="mt-10 rounded-2xl border border-border bg-[#FBF9F5]/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink shrink-0">
            <Lock className="h-4 w-4 text-signal" />
            <span>Production Infrastructure</span>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
            {STACK_BADGES.map(item => (
              <span
                key={item}
                className="text-[11px] font-mono text-ink bg-paper border border-border px-2.5 py-1 rounded-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Section */}
      <section className="pb-20">
        <div className="rounded-3xl bg-ink text-paper border border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center relative overflow-hidden shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-96 rounded-full bg-accent/20 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-accent">
              <span>NovaFlow CRM • Revenue Intelligence</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-paper leading-[1.1]">
              Run your sales pipeline with executive precision.
            </h2>

            <p className="text-sm text-paper/75 leading-relaxed">
              Spin up an isolated workspace with automatic OTP verification, invite your revenue team,
              and query your live deals with Nova AI in under a minute.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent/90 text-paper px-6 py-3 text-xs font-semibold transition-all shadow-md"
                >
                  <span>Go to Your Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/signup"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent/90 text-paper px-6 py-3 text-xs font-semibold transition-all shadow-md"
                  >
                    <span>Launch CRM Workspace</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/login"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-paper px-6 py-3 text-xs font-semibold transition-all"
                  >
                    <span>Sign In to Existing Workspace</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function LandingFooter() {
  return (
      <footer className="border-t border-border bg-[#FBF9F5]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Summary */}
            <div className="space-y-3">
              <Link href="/" className="inline-flex items-center gap-2">
                <span className="h-7 w-7 rounded-lg bg-ink text-paper flex items-center justify-center font-display font-bold text-sm">
                  N
                </span>
                <span className="font-display font-bold text-base text-ink">NovaFlow</span>
              </Link>
              <p className="text-xs text-muted leading-relaxed">
                Multi-tenant B2B SaaS CRM with 7-stage visual pipelines, RFC-4180 CSV sync,
                priority task queues, and a live OpenAI GPT-4o Copilot.
              </p>
            </div>

            {/* Modules */}
            <div>
              <h4 className="text-xs font-bold text-ink uppercase tracking-wider font-mono mb-3">
                Core Modules
              </h4>
              <ul className="space-y-2 text-xs text-muted">
                <li>
                  <a href="#module-pipeline" className="hover:text-ink transition-colors">
                    7-Stage Deal Pipeline
                  </a>
                </li>
                <li>
                  <a href="#module-accounts" className="hover:text-ink transition-colors">
                    Contacts &amp; CSV Sync
                  </a>
                </li>
                <li>
                  <a href="#module-operations" className="hover:text-ink transition-colors">
                    Tasks &amp; Activity Stream
                  </a>
                </li>
                <li>
                  <a href="#module-ai" className="hover:text-ink transition-colors">
                    Nova AI Copilot (GPT-4o)
                  </a>
                </li>
              </ul>
            </div>

            {/* Architecture */}
            <div>
              <h4 className="text-xs font-bold text-ink uppercase tracking-wider font-mono mb-3">
                Architecture
              </h4>
              <ul className="space-y-2 text-xs text-muted">
                <li>
                  <a href="#security" className="hover:text-ink transition-colors">
                    Tenant Data Isolation
                  </a>
                </li>
                <li>
                  <a href="#security" className="hover:text-ink transition-colors">
                    Workspace RBAC Teams
                  </a>
                </li>
                <li>
                  <a href="#roi-simulator" className="hover:text-ink transition-colors">
                    Revenue Velocity Simulator
                  </a>
                </li>
                <li>
                  <Link href="/admin/login" className="hover:text-ink transition-colors">
                    Super Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Access */}
            <div>
              <h4 className="text-xs font-bold text-ink uppercase tracking-wider font-mono mb-3">
                Workspace Access
              </h4>
              <ul className="space-y-2 text-xs text-muted">
                <li>
                  <Link href="/signup" className="hover:text-ink transition-colors font-medium text-ink">
                    Create Free Workspace →
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-ink transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/forgot-password" className="hover:text-ink transition-colors">
                    Reset Password via OTP
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-ink transition-colors">
                    Executive Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted">
            <span>NovaFlow CRM • Multi-Tenant B2B Pipeline &amp; Revenue Intelligence</span>
            <span className="font-mono">Next.js 16 • Supabase PostgreSQL • Prisma 7 • OpenAI</span>
          </div>
        </div>
      </footer>
  )
}
