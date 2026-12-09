"use client"

import { useState } from "react"
import { Building, TrendingUp, Sparkles } from "lucide-react"

interface DemoDeal {
  id: string
  title: string
  company: string
  contact: string
  value: number
  stage: "LEAD" | "DEMO" | "PROPOSAL" | "WON"
  probability: number
  date: string
}

const INITIAL_DEALS: DemoDeal[] = [
  { id: "1", title: "Global Enterprise Billing Integration", company: "Stripe", contact: "Patrick Collison", value: 120000, stage: "PROPOSAL", probability: 75, date: "Oct 24" },
  { id: "2", title: "Linear Multi-Team Workspace Upgrade", company: "Linear", contact: "Karri Saarinen", value: 48000, stage: "DEMO", probability: 50, date: "Oct 18" },
  { id: "3", title: "Enterprise Cloud Automation Suite", company: "Vercel", contact: "Guillermo Rauch", value: 85000, stage: "WON", probability: 100, date: "Oct 12" },
  { id: "4", title: "Design System Ops Integration", company: "Figma", contact: "Dylan Field", value: 95000, stage: "LEAD", probability: 25, date: "Nov 02" },
]

const STAGES = [
  { key: "LEAD", label: "Lead Inbound", dot: "bg-amber-500" },
  { key: "DEMO", label: "Demo Scheduled", dot: "bg-blue-500" },
  { key: "PROPOSAL", label: "Proposal Sent", dot: "bg-purple-500" },
  { key: "WON", label: "Closed Won", dot: "bg-signal" },
] as const

export function LandingHeroDemo() {
  const [deals, setDeals] = useState<DemoDeal[]>(INITIAL_DEALS)
  const [activeDealId, setActiveDealId] = useState<string>("1")

  const totalValue = deals.reduce((sum, d) => sum + (d.stage !== "WON" ? d.value : 0), 0)
  const wonValue = deals.filter(d => d.stage === "WON").reduce((sum, d) => sum + d.value, 0)
  const weightedForecast = Math.round(
    deals.reduce((sum, d) => sum + (d.stage !== "WON" ? (d.value * d.probability) / 100 : 0), 0)
  )
  const activeDeal = deals.find(d => d.id === activeDealId) || deals[0]

  const moveDeal = (id: string, newStage: DemoDeal["stage"]) => {
    setDeals(prev =>
      prev.map(d => {
        if (d.id === id) {
          const prob = newStage === "WON" ? 100 : newStage === "PROPOSAL" ? 75 : newStage === "DEMO" ? 50 : 25
          return { ...d, stage: newStage, probability: prob }
        }
        return d
      })
    )
  }

  return (
    <div className="w-full rounded-2xl border border-border bg-paper shadow-2xl overflow-hidden text-left">
      {/* App Bar Simulation */}
      <div className="border-b border-border bg-ink/[0.02] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-alert/80 inline-block"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80 inline-block"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-signal/80 inline-block"></span>
          </div>
          <span className="text-[11px] font-mono text-muted ml-2">novaflow/workspace/deals</span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
            <Sparkles className="h-2.5 w-2.5" />
            Interactive Preview
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-muted">
            <span>Active Pipeline:</span>
            <span className="font-semibold text-ink font-mono">${(totalValue / 1000).toFixed(0)}k</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-muted">
            <span>Weighted:</span>
            <span className="font-semibold text-accent font-mono">${(weightedForecast / 1000).toFixed(1)}k</span>
          </div>
          <div className="flex items-center gap-1.5 text-signal bg-signal/10 border border-signal/20 px-2.5 py-0.5 rounded-full font-medium">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="font-mono font-semibold">Closed Won: ${(wonValue / 1000).toFixed(0)}k</span>
          </div>
        </div>
      </div>

      {/* Interactive Kanban Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 bg-[#FBF9F5]/60">
        {STAGES.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage.key)
          const stageTotal = stageDeals.reduce((s, d) => s + d.value, 0)

          return (
            <div key={stage.key} className="flex flex-col rounded-xl border border-border/80 bg-paper p-3 shadow-xs">
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-border/60">
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${stage.dot}`}></span>
                  <span className="text-xs font-semibold text-ink">{stage.label}</span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-muted">${(stageTotal / 1000).toFixed(0)}k</span>
              </div>

              <div className="flex flex-col gap-2.5 min-h-[132px]">
                {stageDeals.length === 0 && (
                  <button
                    type="button"
                    onClick={() => moveDeal(activeDeal.id, stage.key)}
                    className="h-full min-h-[120px] flex items-center justify-center text-[11px] text-muted/70 hover:text-ink hover:border-accent/50 border border-dashed border-border rounded-lg p-4 transition-colors"
                  >
                    Move &ldquo;{activeDeal.company}&rdquo; here →
                  </button>
                )}
                {stageDeals.map(deal => {
                  const isSelected = deal.id === activeDealId
                  return (
                    <button
                      type="button"
                      key={deal.id}
                      onClick={() => setActiveDealId(deal.id)}
                      className={`text-left cursor-pointer rounded-lg border p-3 transition-all ${
                        isSelected
                          ? "border-accent bg-accent/[0.04] ring-1 ring-accent/30 shadow-sm"
                          : "border-border hover:border-ink/30 bg-paper"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <span className="text-xs font-semibold text-ink line-clamp-1">{deal.title}</span>
                      </div>
                      <div className="text-[11px] text-muted flex items-center gap-1 mb-2">
                        <Building className="h-3 w-3 shrink-0" />
                        <span>{deal.company}</span>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1.5 border-t border-border/40 font-mono">
                        <span className="font-bold text-ink">${deal.value.toLocaleString()}</span>
                        <span className="text-[10px] text-muted">{deal.probability}% win</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Interactive Quick Controller */}
      <div className="border-t border-border bg-paper px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="h-9 w-9 rounded-lg bg-ink text-paper flex items-center justify-center text-sm font-display font-bold shrink-0">
            {activeDeal.company.slice(0, 1)}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-ink truncate">{activeDeal.title}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-ink/5 text-ink font-mono font-semibold">
                ${activeDeal.value.toLocaleString()}
              </span>
            </div>
            <p className="text-[11px] text-muted truncate">
              Stakeholder: {activeDeal.contact} • Close: {activeDeal.date} • Full CRM tracks all 7 stages
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto justify-start sm:justify-end">
          <span className="text-[11px] font-mono text-muted mr-1">Move Stage:</span>
          {STAGES.map(s => (
            <button
              type="button"
              key={s.key}
              onClick={() => moveDeal(activeDeal.id, s.key)}
              className={`text-[11px] font-medium px-2.5 py-1.5 rounded-lg border transition-all ${
                activeDeal.stage === s.key
                  ? "bg-ink text-paper border-ink shadow-xs"
                  : "bg-paper text-muted border-border hover:border-ink/30 hover:text-ink"
              }`}
            >
              {s.label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
