"use client"

import { useState } from "react"
import {
  Kanban,
  Building2,
  FileSpreadsheet,
  CheckCircle2,
  Circle,
  Clock,
  Phone,
  Mail,
  Calendar,
  ArrowRightLeft,
  Search,
  Check,
  TrendingUp,
  Layers,
} from "lucide-react"

const PIPELINE_STAGES = [
  { key: "LEAD", label: "Lead Inbound", count: 8, value: 142000, prob: 20, color: "bg-amber-500" },
  { key: "QUALIFIED", label: "Qualified", count: 6, value: 186000, prob: 40, color: "bg-blue-500" },
  { key: "DEMO", label: "Demo Scheduled", count: 5, value: 215000, prob: 55, color: "bg-indigo-500" },
  { key: "PROPOSAL", label: "Proposal Sent", count: 4, value: 248000, prob: 75, color: "bg-purple-500" },
  { key: "NEGOTIATION", label: "Negotiation", count: 3, value: 194000, prob: 90, color: "bg-pink-500" },
  { key: "WON", label: "Closed Won", count: 7, value: 365000, prob: 100, color: "bg-signal" },
]

const SAMPLE_CONTACTS = [
  { name: "Elena Vance", title: "VP Revenue Operations", company: "Northstar Cloud", email: "elena@northstar.io", status: "ACTIVE", arr: "$124,000" },
  { name: "Marcus Chen", title: "Head of IT & Security", company: "Vanguard Pay", email: "m.chen@vanguardpay.com", status: "ACTIVE", arr: "$92,000" },
  { name: "Priya Nadarajah", title: "Director of Procurement", company: "Apex Logistics", email: "priya@apexlogistics.co", status: "LEAD", arr: "$68,000" },
  { name: "Daniel Brooks", title: "Chief Operating Officer", company: "Helios Systems", email: "dbrooks@helios.dev", status: "LEAD", arr: "$54,000" },
]

const CSV_PREVIEW_ROWS = [
  { name: "Elena Vance", email: "elena@northstar.io", title: "VP Revenue Ops", company: "Northstar Cloud", status: "ACTIVE", action: "Matched Company" },
  { name: "Samir Perera", email: "samir@kestrel.ai", title: "Founder & CEO", company: "Kestrel Labs", status: "LEAD", action: "Auto-Created Company" },
  { name: "Hannah Okafor", email: "hannah@meridian.org", title: "Head of Finance", company: "Meridian Group", status: "ACTIVE", action: "Matched Company" },
]

interface DemoTask {
  id: string
  title: string
  deal: string
  priority: "URGENT" | "HIGH" | "MEDIUM"
  due: string
  done: boolean
}

interface DemoActivity {
  id: string
  type: "CALL" | "EMAIL" | "MEETING" | "STAGE_CHANGE"
  note: string
  time: string
}

const INITIAL_TASKS: DemoTask[] = [
  { id: "t1", title: "Send revised SLA & redlines to Northstar legal", deal: "Northstar Enterprise", priority: "URGENT", due: "Today, 4:00 PM", done: false },
  { id: "t2", title: "Follow up on security questionnaire sign-off", deal: "Vanguard Pay Rollout", priority: "HIGH", due: "Tomorrow", done: false },
  { id: "t3", title: "Prepare executive ROI deck for Q4 renewal call", deal: "Apex Logistics Suite", priority: "MEDIUM", due: "Fri, Oct 25", done: true },
]

const INITIAL_ACTIVITIES: DemoActivity[] = [
  { id: "a1", type: "STAGE_CHANGE", note: "Moved Northstar Enterprise from Proposal → Negotiation ($124,000)", time: "12 mins ago" },
  { id: "a2", type: "CALL", note: "Discovery call completed with Marcus Chen (Vanguard Pay)", time: "1 hr ago" },
  { id: "a3", type: "EMAIL", note: "Dispatched custom pricing breakdown to Apex Logistics", time: "3 hrs ago" },
]

export function LandingModules() {
  const [selectedStageKey, setSelectedStageKey] = useState<string>("PROPOSAL")
  const [accountsTab, setAccountsTab] = useState<"DIRECTORY" | "CSV">("DIRECTORY")
  const [contactFilter, setContactFilter] = useState<"ALL" | "ACTIVE" | "LEAD">("ALL")
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_TASKS)
  const [activities, setActivities] = useState<DemoActivity[]>(INITIAL_ACTIVITIES)

  const selectedStage = PIPELINE_STAGES.find(s => s.key === selectedStageKey) || PIPELINE_STAGES[0]
  const totalActiveValue = PIPELINE_STAGES.filter(s => s.key !== "WON").reduce((sum, s) => sum + s.value, 0)
  const weightedForecast = Math.round(
    PIPELINE_STAGES.filter(s => s.key !== "WON").reduce((sum, s) => sum + (s.value * s.prob) / 100, 0)
  )

  const filteredContacts = SAMPLE_CONTACTS.filter(
    c => contactFilter === "ALL" || c.status === contactFilter
  )

  const toggleTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== taskId) return t
        const nextDone = !t.done
        setActivities(actPrev => [
          {
            id: `act-${Date.now()}`,
            type: nextDone ? "STAGE_CHANGE" : "MEETING",
            note: nextDone
              ? `Completed task: "${t.title}" (${t.deal})`
              : `Reopened task: "${t.title}" (${t.deal})`,
            time: "Just now",
          },
          ...actPrev.slice(0, 3),
        ])
        return { ...t, done: nextDone }
      })
    )
  }

  return (
    <div className="space-y-24 py-16 sm:py-24">
      {/* MODULE 01: Visual Deal Pipeline & Stage Forecasting */}
      <section id="module-pipeline" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[11px] font-mono font-semibold uppercase tracking-wider">
              <Kanban className="h-3.5 w-3.5" />
              <span>Module 01 // Revenue Pipeline</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-[1.12]">
              Seven-stage Kanban built for deal velocity.
            </h2>

            <p className="text-sm text-muted leading-relaxed">
              Track every opportunity from inbound lead through negotiation and close across seven dedicated stages
              (<span className="font-mono text-xs text-ink">LEAD</span> to <span className="font-mono text-xs text-signal">WON</span> /{" "}
              <span className="font-mono text-xs text-alert">LOST</span>). NovaFlow computes real-time weighted forecasts and
              auto-creates missing company and contact records right from your deal modal.
            </p>

            <ul className="space-y-2.5 pt-2 text-xs text-ink">
              {[
                "Instant optimistic stage transitions with automatic activity logging",
                "Weighted win-probability math & expected close date tracking",
                "Inline company & stakeholder autocomplete with zero-friction creation",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-4 w-4 rounded-full bg-signal/10 text-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Mockup: Interactive Stage Distribution */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-paper shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-border bg-[#FBF9F5] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-ink">Pipeline Distribution &amp; Forecast</div>
                  <div className="text-[11px] text-muted">Click any stage row to inspect weighted probability</div>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <div className="px-2.5 py-1 rounded-lg bg-paper border border-border">
                    <span className="text-muted mr-1.5">Active:</span>
                    <span className="font-bold text-ink">${totalActiveValue.toLocaleString()}</span>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-signal/10 border border-signal/20 text-signal">
                    <span className="mr-1.5">Weighted:</span>
                    <span className="font-bold">${weightedForecast.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-3">
                {PIPELINE_STAGES.map(stage => {
                  const pct = Math.round((stage.value / 380000) * 100)
                  const isSelected = stage.key === selectedStageKey
                  return (
                    <button
                      type="button"
                      key={stage.key}
                      onClick={() => setSelectedStageKey(stage.key)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                        isSelected
                          ? "border-accent bg-accent/[0.03] ring-1 ring-accent/25"
                          : "border-transparent hover:border-border hover:bg-ink/[0.015]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${stage.color}`} />
                          <span className="font-semibold text-ink">{stage.label}</span>
                          <span className="text-[10px] font-mono text-muted">({stage.count} deals • {stage.prob}% win)</span>
                        </div>
                        <span className="font-mono font-bold text-ink">${stage.value.toLocaleString()}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-ink/[0.05] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${stage.color} transition-all duration-300`}
                          style={{ width: `${Math.max(8, Math.min(100, pct))}%` }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="px-5 py-3.5 border-t border-border bg-ink/[0.015] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-accent" />
                  <span className="text-muted">Selected Stage:</span>
                  <span className="font-semibold text-ink">{selectedStage.label}</span>
                </div>
                <div className="font-mono text-[11px] text-ink">
                  Weighted Contribution:{" "}
                  <span className="font-bold text-signal">
                    ${Math.round((selectedStage.value * selectedStage.prob) / 100).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODULE 02: Enterprise Graph & RFC-4180 CSV Sync */}
      <section id="module-accounts" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Mockup (Order 2 on mobile, 1 on desktop) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-2xl border border-border bg-paper shadow-xl overflow-hidden">
              {/* Interactive Tab Switcher */}
              <div className="px-5 py-3.5 border-b border-border bg-[#FBF9F5] flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-lg border border-border bg-paper p-0.5">
                  <button
                    type="button"
                    onClick={() => setAccountsTab("DIRECTORY")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      accountsTab === "DIRECTORY"
                        ? "bg-ink text-paper shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Stakeholders</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountsTab("CSV")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      accountsTab === "CSV"
                        ? "bg-ink text-paper shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    <span>RFC-4180 CSV Import</span>
                  </button>
                </div>

                {accountsTab === "DIRECTORY" ? (
                  <div className="flex items-center gap-1 text-[11px] font-mono">
                    {(["ALL", "ACTIVE", "LEAD"] as const).map(status => (
                      <button
                        type="button"
                        key={status}
                        onClick={() => setContactFilter(status)}
                        className={`px-2 py-1 rounded-md border transition-colors ${
                          contactFilter === status
                            ? "border-accent bg-accent/10 text-accent font-semibold"
                            : "border-transparent text-muted hover:text-ink"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] font-mono text-signal bg-signal/10 border border-signal/20 px-2.5 py-1 rounded-full">
                    Schema Validated • 3 Rows Ready
                  </span>
                )}
              </div>

              {accountsTab === "DIRECTORY" ? (
                <div className="divide-y divide-border/70">
                  {filteredContacts.map(contact => (
                    <div
                      key={contact.email}
                      className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-ink/[0.015] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-full bg-accent/15 text-accent font-bold text-xs flex items-center justify-center shrink-0">
                          {contact.name
                            .split(" ")
                            .map(n => n[0])
                            .join("")}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-ink">{contact.name}</span>
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                                contact.status === "ACTIVE"
                                  ? "bg-signal/10 text-signal"
                                  : "bg-amber-500/10 text-amber-700"
                              }`}
                            >
                              {contact.status}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted truncate">
                            {contact.title} • <span className="text-ink font-medium">{contact.company}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right font-mono">
                        <div className="text-xs font-bold text-ink">{contact.arr}</div>
                        <div className="text-[10px] text-muted">{contact.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-5 space-y-4">
                  <div className="rounded-lg border border-border bg-ink/[0.02] p-3 font-mono text-[11px] text-muted overflow-x-auto">
                    <div className="text-ink font-semibold mb-1">novaflow-enterprise-leads.csv</div>
                    <div>name,email,title,company,status</div>
                    <div>&quot;Elena Vance&quot;,elena@northstar.io,&quot;VP Revenue Ops&quot;,&quot;Northstar Cloud&quot;,ACTIVE</div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-border text-[11px] text-muted font-mono">
                          <th className="pb-2 font-medium">Contact</th>
                          <th className="pb-2 font-medium">Company</th>
                          <th className="pb-2 font-medium text-right">Resolution</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {CSV_PREVIEW_ROWS.map(row => (
                          <tr key={row.email}>
                            <td className="py-2.5 pr-3">
                              <div className="font-semibold text-ink">{row.name}</div>
                              <div className="text-[10px] font-mono text-muted">{row.email}</div>
                            </td>
                            <td className="py-2.5 pr-3 text-ink font-medium">{row.company}</td>
                            <td className="py-2.5 text-right">
                              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-signal bg-signal/10 px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="h-3 w-3" />
                                {row.action}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="px-5 py-3 border-t border-border bg-[#FBF9F5]/60 flex items-center justify-between text-[11px] text-muted">
                <span className="flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5" />
                  Relational Company ↔ Contact ↔ Deal graph
                </span>
                <span className="font-mono">1-Click Export &amp; Import</span>
              </div>
            </div>
          </div>

          {/* Right Narrative (Order 1 on mobile, 2 on desktop) */}
          <div className="lg:col-span-5 space-y-5 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/10 border border-signal/20 text-signal text-[11px] font-mono font-semibold uppercase tracking-wider">
              <Building2 className="h-3.5 w-3.5" />
              <span>Module 02 // Contacts &amp; Accounts</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-[1.12]">
              Unified B2B graph with lossless CSV sync.
            </h2>

            <p className="text-sm text-muted leading-relaxed">
              Connect decision-makers, job titles, and lifecycle statuses (<span className="font-mono text-xs text-ink">ACTIVE</span>,{" "}
              <span className="font-mono text-xs text-ink">LEAD</span>, <span className="font-mono text-xs text-ink">CHURNED</span>) directly
              to company accounts with domains, industries, and ARR telemetry. Migrate spreadsheets in seconds using our RFC-4180 CSV parser.
            </p>

            <ul className="space-y-2.5 pt-2 text-xs text-ink">
              {[
                "Live CSV upload preview with schema validation before committing rows",
                "Automatic company resolution and creation when importing new contacts",
                "One-click filtered CSV spreadsheet exports for Contacts & Companies",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-4 w-4 rounded-full bg-signal/10 text-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MODULE 03: Priority Task Queue & Immutable Activity Log */}
      <section id="module-operations" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alert/10 border border-alert/20 text-alert text-[11px] font-mono font-semibold uppercase tracking-wider">
              <Layers className="h-3.5 w-3.5" />
              <span>Module 03 // Execution &amp; Audit</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-[1.12]">
              Never drop a follow-up. Audit every touchpoint.
            </h2>

            <p className="text-sm text-muted leading-relaxed">
              Tie urgent action items (<span className="font-mono text-xs text-alert">URGENT</span>,{" "}
              <span className="font-mono text-xs text-accent">HIGH</span>, <span className="font-mono text-xs text-ink">MEDIUM</span>,{" "}
              <span className="font-mono text-xs text-muted">LOW</span>) directly to deals and contacts with due-date tracking. Every call,
              meeting, email, note, and stage change writes into your workspace&apos;s chronological activity ledger.
            </p>

            <ul className="space-y-2.5 pt-2 text-xs text-ink">
              {[
                "Priority-ranked task queue surfaced on your executive dashboard",
                "Timestamped ActivityLog recording calls, emails, meetings & stage shifts",
                "Interactive preview: click a task on the right to see live audit logging",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-4 w-4 rounded-full bg-signal/10 text-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Mockup: Interactive Task Queue + Live Activity Stream */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-paper shadow-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-border bg-[#FBF9F5] flex items-center justify-between">
                <span className="text-xs font-bold text-ink">Task Queue &amp; Live Activity Stream</span>
                <span className="text-[11px] font-mono text-muted">
                  {tasks.filter(t => !t.done).length} Pending • Click to toggle
                </span>
              </div>

              <div className="p-5 space-y-2.5">
                {tasks.map(task => (
                  <button
                    type="button"
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                      task.done
                        ? "border-border/60 bg-ink/[0.015] opacity-70"
                        : "border-border bg-paper hover:border-accent/50"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {task.done ? (
                        <CheckCircle2 className="h-4 w-4 text-signal shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className={`text-xs font-semibold ${task.done ? "line-through text-muted" : "text-ink"}`}>
                          {task.title}
                        </div>
                        <div className="text-[11px] text-muted flex flex-wrap items-center gap-2 mt-0.5">
                          <span>Deal: {task.deal}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                            <Clock className="h-3 w-3" />
                            {task.due}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase shrink-0 ${
                        task.priority === "URGENT"
                          ? "bg-alert/10 text-alert"
                          : task.priority === "HIGH"
                          ? "bg-accent/10 text-accent"
                          : "bg-ink/5 text-muted"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </button>
                ))}
              </div>

              {/* Live Activity Log Strip */}
              <div className="border-t border-border bg-[#FCFAF6] px-5 py-4 space-y-2.5">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted">
                  Recent Workspace ActivityLog
                </div>
                {activities.map(act => (
                  <div key={act.id} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="h-5 w-5 rounded-md bg-paper border border-border flex items-center justify-center shrink-0">
                        {act.type === "CALL" && <Phone className="h-3 w-3 text-blue-600" />}
                        {act.type === "EMAIL" && <Mail className="h-3 w-3 text-signal" />}
                        {act.type === "MEETING" && <Calendar className="h-3 w-3 text-purple-600" />}
                        {act.type === "STAGE_CHANGE" && <ArrowRightLeft className="h-3 w-3 text-accent" />}
                      </span>
                      <span className="text-ink truncate">{act.note}</span>
                    </div>
                    <span className="text-[10px] font-mono text-muted shrink-0">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
