"use client"

import { useState } from "react"
import { Sparkles, Bot, Send, Code2, Check, Terminal } from "lucide-react"

interface SimulatedAnswer {
  key: string
  label: string
  prompt: string
  reply: string[]
}

const AI_SCENARIOS: SimulatedAnswer[] = [
  {
    key: "pipeline",
    label: "Pipeline Summary",
    prompt: "Give me a full summary of my active deals pipeline and revenue breakdown.",
    reply: [
      "Active Pipeline: $263,000 across 3 open opportunities (Stripe $120k, Figma $95k, Linear $48k).",
      "Closed Won ARR: $85,000 (Vercel Enterprise Cloud Automation Suite).",
      "Weighted Stage Health: 75% win probability on Stripe Proposal ($90,000 weighted contribution). Focusing on Stripe + Linear pushes Q4 ARR past $250k.",
    ],
  },
  {
    key: "tasks",
    label: "Urgent Tasks",
    prompt: "What pending tasks or follow-ups do I have due soon?",
    reply: [
      "1. [URGENT] Send revised MSA & redlines to Patrick Collison (Stripe — $120,000 Proposal) • Due Today.",
      "2. [HIGH] Confirm technical architecture review agenda with Karri Saarinen (Linear — $48,000 Demo) • Due Tomorrow.",
      "Recommendation: Clear the Stripe legal redline today before 4:00 PM to keep the Oct 24 close date locked.",
    ],
  },
  {
    key: "hot",
    label: "Hot Deals",
    prompt: "Which are my highest value deals right now and what stage are they in?",
    reply: [
      "Top Opportunity #1: Global Enterprise Billing Integration (Stripe) — $120,000 in PROPOSAL (75% win rate).",
      "Top Opportunity #2: Design System Ops Integration (Figma) — $95,000 in LEAD (25% win rate).",
      "Top Opportunity #3: Linear Multi-Team Workspace Upgrade (Linear) — $48,000 in DEMO (50% win rate).",
    ],
  },
  {
    key: "strategy",
    label: "Closing Strategy",
    prompt: "Give me actionable advice on moving my negotiation & proposal deals to WON.",
    reply: [
      "Stripe ($120k Proposal): Pair legal review with a mutual close plan targeting Oct 24 onboarding kickoff.",
      "Figma ($95k Lead): Schedule stakeholder discovery with Dylan Field's ops lead and attach a 2-week pilot scope.",
      "Linear ($48k Demo): Share the Vercel automation case study immediately after tomorrow's technical demo.",
    ],
  },
]

const SAMPLE_RAG_JSON = `{
  "workspaceName": "Acme Revenue HQ",
  "metrics": {
    "activeDealsCount": 3,
    "totalPipelineValue": 263000,
    "wonDealsCount": 1,
    "totalWonValue": 85000,
    "pendingTasksCount": 2
  },
  "topDeals": [
    { "title": "Global Enterprise Billing", "value": "$120,000", "stage": "PROPOSAL", "probability": "75%" },
    { "title": "Design System Ops", "value": "$95,000", "stage": "LEAD", "probability": "25%" }
  ]
}`

export function NovaAiShowcase() {
  const [activeKey, setActiveKey] = useState<string>("pipeline")
  const [customInput, setCustomInput] = useState<string>("")
  const [customReply, setCustomReply] = useState<string[] | null>(null)
  const [customPromptShown, setCustomPromptShown] = useState<string>("")
  const [showRagJson, setShowRagJson] = useState<boolean>(false)

  const currentScenario = AI_SCENARIOS.find(s => s.key === activeKey) || AI_SCENARIOS[0]

  const handleSelectScenario = (key: string) => {
    setActiveKey(key)
    setCustomReply(null)
  }

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = customInput.trim()
    if (!q) return
    setCustomPromptShown(q)
    const lower = q.toLowerCase()
    if (lower.includes("task") || lower.includes("due") || lower.includes("urgent")) {
      setCustomReply(AI_SCENARIOS[1].reply)
    } else if (lower.includes("close") || lower.includes("won") || lower.includes("strategy")) {
      setCustomReply(AI_SCENARIOS[3].reply)
    } else if (lower.includes("hot") || lower.includes("top") || lower.includes("stripe")) {
      setCustomReply(AI_SCENARIOS[2].reply)
    } else {
      setCustomReply([
        `Analyzed live workspace telemetry for "${q}":`,
        "Your top active opportunity is Stripe ($120,000 at 75% win probability), backed by $85,000 Closed Won ARR from Vercel.",
        "Sign up or sign in to run live OpenAI GPT-4o queries directly against your own PostgreSQL workspace records.",
      ])
    }
    setCustomInput("")
  }

  const displayedPrompt = customReply ? customPromptShown : currentScenario.prompt
  const displayedReply = customReply || currentScenario.reply

  return (
    <section id="module-ai" className="scroll-mt-24 py-8">
      <div className="rounded-3xl bg-ink text-paper border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden relative">
        {/* Subtle Warm Accent Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-[11px] font-mono font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Module 04 // Nova AI Copilot</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-paper tracking-tight leading-[1.12]">
              An AI Revenue Copilot grounded in live CRM data.
            </h2>

            <p className="text-sm text-paper/75 leading-relaxed">
              Unlike generic chat wrappers, Nova AI runs a live PostgreSQL telemetry sweep across your{" "}
              <span className="font-mono text-xs text-paper">Deal</span>,{" "}
              <span className="font-mono text-xs text-paper">Task</span>,{" "}
              <span className="font-mono text-xs text-paper">Contact</span>, and{" "}
              <span className="font-mono text-xs text-paper">ActivityLog</span> tables before every response,
              injecting exact workspace JSON into OpenAI <span className="font-mono text-xs text-accent">gpt-4o-mini</span>.
            </p>

            <ul className="space-y-2.5 pt-1 text-xs text-paper/90">
              {[
                "Quotes exact deal dollar figures, win probabilities, and close dates",
                "Highlights urgent due-soon tasks & stalled negotiation opportunities",
                "Floating availability across every authenticated CRM workspace view",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-4 w-4 rounded-full bg-signal/20 text-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowRagJson(prev => !prev)}
                className="inline-flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-paper transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 text-accent" />
                <span>{showRagJson ? "Hide RAG Telemetry Payload" : "Inspect Live RAG Context JSON"}</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Copilot Simulator */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-[#121922] shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-lg bg-accent/20 border border-accent/40 text-accent flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-paper">Nova AI Copilot</span>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-accent/20 text-accent">
                        GPT-4o RAG
                      </span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-signal flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" />
                  Interactive Simulation
                </span>
              </div>

              {showRagJson ? (
                <div className="p-5 font-mono text-[11px] text-paper/85 bg-[#0D131A] overflow-x-auto leading-relaxed">
                  <div className="flex items-center gap-1.5 text-accent mb-2 text-[10px] uppercase tracking-wider">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>getWorkspaceCrmContext(workspaceId)</span>
                  </div>
                  <pre>{SAMPLE_RAG_JSON}</pre>
                </div>
              ) : (
                <div className="p-5 space-y-4">
                  {/* User Prompt Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-xs bg-accent text-paper px-3.5 py-2.5 text-xs font-medium shadow-xs">
                      {displayedPrompt}
                    </div>
                  </div>

                  {/* Assistant Output Card */}
                  <div className="flex items-start gap-2.5">
                    <div className="h-7 w-7 rounded-lg bg-white/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 rounded-2xl rounded-tl-xs border border-white/10 bg-white/[0.04] p-4 space-y-2 text-xs text-paper/90 leading-relaxed">
                      {displayedReply.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Action Chips */}
              <div className="px-4 py-2.5 border-t border-white/10 flex flex-wrap gap-1.5 bg-white/[0.02]">
                {AI_SCENARIOS.map(scenario => (
                  <button
                    type="button"
                    key={scenario.key}
                    onClick={() => handleSelectScenario(scenario.key)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${
                      !customReply && activeKey === scenario.key
                        ? "bg-accent text-paper border-accent"
                        : "bg-white/5 text-paper/75 border-white/10 hover:text-paper hover:border-white/25"
                    }`}
                  >
                    {scenario.label}
                  </button>
                ))}
              </div>

              {/* Prompt Input Simulator */}
              <form
                onSubmit={handleCustomSubmit}
                className="p-3 border-t border-white/10 bg-[#0F151D] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={customInput}
                  onChange={e => setCustomInput(e.target.value)}
                  placeholder="Try asking: Which hot deal should I close first?"
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-paper placeholder:text-paper/40 focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="h-8 w-8 rounded-xl bg-accent hover:bg-accent/90 text-paper flex items-center justify-center transition-colors shrink-0"
                  aria-label="Run simulated query"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
