import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { Reveal } from "@/components/ui/motion-primitives";

const PILOT_METRICS = [
  {
    name: "Simulator-to-purchase conversion",
    target: "8–12%",
    note: "Share of students and first-job earners who finish the 4-step simulation and start a starter tier within 30 days.",
    tone: "bg-[#DCE7DE]/60 border-[#B8CEBD]",
  },
  {
    name: "Life-event step-up rate",
    target: "35%+",
    note: "Share of starter holders who accept at least one suggested cover increase within 18 months of their first salary jump.",
    tone: "bg-[#E8EFF4]/80 border-[#C2D4E1]",
  },
  {
    name: "12-month persistency",
    target: "80%+",
    note: "Policies still active a year after onboarding, supported by small monthly UPI autopay and calm parent visibility.",
    tone: "bg-[#F6E9E4]/80 border-[#E5C5BB]",
  },
];

const CHANNELS = [
  {
    channel: "Bancassurance",
    role: "Education loan & salary account desks",
    detail: "Bundle the 90-second gap check gently when a student signs a co-borrowed loan or opens a first salary account.",
  },
  {
    channel: "YONO digital flow",
    role: "Native mobile discovery",
    detail: "Surface a non-intrusive card showing illustrative family runway right next to recurring deposit and EMI summaries.",
  },
  {
    channel: "Agents & advisors",
    role: "Warm family follow-through",
    detail: "Let parents request a human conversation directly from the Hindi or English shared family view.",
  },
  {
    channel: "CSR campus ambassadors",
    role: "Trust-first financial literacy",
    detail: "Run calm placement-week workshops on budgeting, loans, and starter protection across 5 to 10 partner colleges.",
  },
];

const RISKS = [
  {
    risk: "Low early urgency among students",
    severity: "High",
    mitigation:
      "Lead with the education loan parents co-sign and the shared family view rather than abstract mortality framing.",
  },
  {
    risk: "UPI autopay drop-off in tight months",
    severity: "Medium",
    mitigation:
      "Keep starter tiers modest (illustrative ₹99–₹249), send a gentle 3-day reminder, and allow a calm grace pause.",
  },
  {
    risk: "Regulatory & mis-selling perception",
    severity: "High",
    mitigation:
      "Plain-language summaries, explicit opt-in on every step-up, zero hidden riders, and clear IRDAI-compliant disclosures.",
  },
  {
    risk: "Parents distrusting digital-only links",
    severity: "Medium",
    mitigation:
      "Read-only family page with larger type, Hindi/English switch, nominee clarity, and an option to speak with an advisor.",
  },
  {
    risk: "Model accuracy on illustrative gaps",
    severity: "Low",
    mitigation:
      "Label every estimate clearly as illustrative during the pilot and calibrate recommendations with underwriting teams before launch.",
  },
];

export default function PilotPage() {
  return (
    <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
      <div className="max-w-3xl">
        <Pill tone="butter">IdeationX judge brief · Illustrative plan</Pill>
        <h1 className="mt-4 font-serif font-light text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.025em] text-[#23302B]">
          Pilot plan and impact lens.
        </h1>
        <p className="mt-4 text-[17px] leading-[1.68] text-[#52625A]">
          Start focused with 5 to 10 Indian colleges and recent-grad cohorts, prove calm
          simulator-to-starter conversion, and measure whether life-event step-ups keep young
          households better protected over 12 months.
        </p>
      </div>

      {/* Pilot phasing */}
      <Reveal>
        <section className="mt-14 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-7 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#466350]">
            Six-month campus pilot
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#23302B]">
            5 to 10 colleges across Tier 1 and Tier 2 cities
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-6">
              <p className="text-xs font-medium text-[#466350] tabular-nums">Months 1–2</p>
              <h3 className="mt-2 font-serif text-xl text-[#23302B]">Listen &amp; seed</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
                Partner with 5 to 10 engineering, commerce, and MBA placement cells. Train CSR
                campus ambassadors and run short simulator sessions without sales pressure.
              </p>
            </div>
            <div className="rounded-2xl bg-[#DCE7DE]/50 border border-[#B8CEBD] p-6">
              <p className="text-xs font-medium text-[#466350] tabular-nums">Months 3–4</p>
              <h3 className="mt-2 font-serif text-xl text-[#23302B]">First-salary cohort</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
                Follow graduating students as joining letters arrive. Test the shared Hindi /
                English family view alongside modest starter tiers and UPI autopay flows.
              </p>
            </div>
            <div className="rounded-2xl bg-[#E8EFF4]/75 border border-[#C2D4E1] p-6">
              <p className="text-xs font-medium text-[#466350] tabular-nums">Months 5–6</p>
              <h3 className="mt-2 font-serif text-xl text-[#23302B]">Measure &amp; refine</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
                Review simulator completion, parent link opens, early persistency, and advisor
                callbacks. Prepare an underwriting-reviewed phase two proposal.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Core metrics */}
      <Reveal>
        <section className="mt-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#23302B]">
            Metrics to track (Illustrative targets)
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILOT_METRICS.map((m) => (
              <div
                key={m.name}
                className={`rounded-[24px] border p-7 flex flex-col justify-between ${m.tone}`}
              >
                <div>
                  <p className="text-sm font-medium text-[#23302B]">{m.name}</p>
                  <p className="mt-5 font-serif text-4xl font-light text-[#23302B] tabular-nums">
                    {m.target}
                  </p>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#52625A]">{m.note}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Distribution channels */}
      <Reveal>
        <section className="mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#23302B]">
            Distribution channels
          </h2>
          <p className="mt-2 text-[15px] text-[#52625A] max-w-2xl">
            Kavach complements existing touchpoints instead of asking young earners to download a
            standalone app.
          </p>
          <div className="mt-6 divide-y divide-[#E4DCCD] rounded-[24px] border border-[#E4DCCD] bg-[#FDFBF8] overflow-hidden">
            {CHANNELS.map((c) => (
              <div
                key={c.channel}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 p-6 sm:px-8 items-baseline"
              >
                <div className="md:col-span-3">
                  <p className="font-serif text-xl text-[#23302B]">{c.channel}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-sm font-medium text-[#466350]">{c.role}</p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-relaxed text-[#52625A]">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Risks & mitigations table */}
      <Reveal>
        <section className="mt-14">
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#23302B]">
            Risks and mitigations
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E4DCCD] bg-[#FDFBF8]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#F4EFE6] border-b border-[#E4DCCD]">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#52625A]">
                    Risk
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#52625A]">
                    Priority
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#52625A]">
                    Mitigation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DCCD]">
                {RISKS.map((row) => (
                  <tr key={row.risk}>
                    <td className="px-6 py-4 text-[15px] font-medium text-[#23302B] align-top">
                      {row.risk}
                    </td>
                    <td className="px-6 py-4 align-top">
                      <Pill
                        tone={
                          row.severity === "High"
                            ? "blush"
                            : row.severity === "Medium"
                            ? "butter"
                            : "blue"
                        }
                      >
                        {row.severity}
                      </Pill>
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-[#52625A] align-top">
                      {row.mitigation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Reveal>

      <div className="mt-14 rounded-[24px] bg-[#DCE7DE]/55 border border-[#B8CEBD] p-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl text-[#23302B]">Walk through the prototype</h2>
          <p className="mt-1 text-sm text-[#52625A]">
            Simulate a profile, choose an illustrative starter cover, and preview a step-up prompt.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/simulate" className={buttonVariants({ variant: "primary", size: "md" })}>
            Launch simulator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/grow" className={buttonVariants({ variant: "secondary", size: "md" })}>
            Grow dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
