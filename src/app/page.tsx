import Link from "next/link"
import { ArrowRight, Play, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react"
import { getCurrentUser } from "@/lib/session"
import { LandingNavbar } from "@/components/landing/LandingNavbar"
import { LandingHeroDemo } from "@/components/landing/LandingHeroDemo"
import { LandingModules } from "@/components/landing/LandingModules"
import { NovaAiShowcase } from "@/components/landing/NovaAiShowcase"
import { DealSimulator } from "@/components/landing/DealSimulator"
import { LandingSecuritySection, LandingFooter } from "@/components/landing/LandingSecurityAndFooter"

export const dynamic = "force-dynamic"

const HERO_PILLARS = [
  { metric: "7-Stage", label: "Visual Kanban Pipeline" },
  { metric: "GPT-4o", label: "Live Workspace RAG Copilot" },
  { metric: "RFC-4180", label: "CSV Bulk Import & Export" },
  { metric: "100%", label: "Workspace Tenant Isolation" },
]

export default async function HomePage() {
  const user = await getCurrentUser()
  const isAuthenticated = Boolean(user)

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-ink">
      <LandingNavbar isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-[#FBF9F5] via-[#FDFCFB] to-paper">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(169,113,31,0.08),transparent_65%)]"
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper border border-border shadow-xs text-[11px] font-mono font-semibold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>Multi-Tenant B2B Pipeline CRM &amp; Revenue AI</span>
              </div>

              {/* Hero Display Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06]">
                The Precision Revenue Engine for{" "}
                <span className="text-accent">Modern Sales Teams.</span>
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
                Unify your 7-stage visual deal pipeline, contact &amp; company graph, RFC-4180 CSV sync,
                priority follow-ups, and an embedded <strong className="text-ink font-semibold">Nova AI Copilot</strong>{" "}
                grounded in live PostgreSQL workspace telemetry.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                {isAuthenticated ? (
                  <Link
                    href="/dashboard"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-ink hover:bg-accent text-paper px-6 py-3 text-xs font-semibold transition-all shadow-md"
                  >
                    <span>Open Your CRM Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <Link
                    href="/signup"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-ink hover:bg-accent text-paper px-6 py-3 text-xs font-semibold transition-all shadow-md"
                  >
                    <span>Launch CRM Workspace</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <a
                  href="#live-demo"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-paper hover:border-ink/40 text-ink px-5 py-3 text-xs font-semibold transition-all shadow-xs"
                >
                  <Play className="h-3.5 w-3.5 text-accent" />
                  <span>Explore Interactive Demo</span>
                </a>
              </div>

              {!isAuthenticated && (
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-muted pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-signal" />
                    6-Digit Resend OTP Verification
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-signal" />
                    Dedicated Isolated Workspace
                  </span>
                  <Link href="/login" className="font-semibold text-accent hover:underline">
                    Sign in to existing workspace →
                  </Link>
                </div>
              )}
            </div>

            {/* Quick Telemetry Strip */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {HERO_PILLARS.map(pillar => (
                <div
                  key={pillar.label}
                  className="rounded-xl border border-border bg-paper/90 px-4 py-3 text-center shadow-xs"
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-ink font-mono">
                    {pillar.metric}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">{pillar.label}</div>
                </div>
              ))}
            </div>

            {/* Interactive Kanban Preview */}
            <div id="live-demo" className="mt-12 scroll-mt-24">
              <LandingHeroDemo />
            </div>
          </div>
        </section>

        {/* Deep-Dive Interactive Modules 01-03, Module 04 Nova AI, ROI Simulator, Security & Footer */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LandingModules />
          <NovaAiShowcase />

          {/* Revenue Velocity Simulator Section */}
          <section id="roi-simulator" className="scroll-mt-24 py-16 sm:py-20">
            <DealSimulator />
          </section>

          <LandingSecuritySection isAuthenticated={isAuthenticated} />
        </div>
      </main>

      <LandingFooter />
    </div>
  )
}
