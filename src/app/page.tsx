import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { ScoreRing } from "@/components/ui/score-ring";
import { FaqAccordion, type FaqItem } from "@/components/ui/accordion";
import { FadeRise, Reveal } from "@/components/ui/motion-primitives";

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Why start before marriage or a home loan?",
    answer:
      "Most education loans are co-signed by parents, and many young earners already help with household bills. Starting small keeps monthly cost gentle and locks in a habit before commitments pile up.",
  },
  {
    question: "Are the rupees and premiums shown here real quotes?",
    answer:
      "No. Every figure inside this prototype is illustrative. Actual life insurance terms, eligibility, underwriting, and premiums depend on IRDAI-approved products and individual assessment.",
  },
  {
    question: "How does automatic growth work at life events?",
    answer:
      "You stay in control. When you mark a milestone such as your first full-time salary, a new loan, or marriage, Kavach drafts a suggested step-up and shows the before-and-after numbers for one-tap consent.",
  },
  {
    question: "What do parents see in the shared family view?",
    answer:
      "Only what brings clarity: whether starter cover is active, how many months of household buffer exist, who is listed as nominee, and a clean switch between English and Hindi.",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-[#FBF8F3]">
      {/* Hero section — asymmetric editorial layout */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <FadeRise>
              <Pill tone="butter">Concept prototype · Illustrative figures</Pill>
            </FadeRise>

            <FadeRise delay={0.06}>
              <h1 className="mt-6 font-serif font-light text-[#23302B] text-[clamp(2.6rem,5.2vw,4.3rem)] leading-[1.06] tracking-[-0.03em]">
                Protection, at the pace of your life.
              </h1>
            </FadeRise>

            <FadeRise delay={0.12}>
              <p className="mt-6 max-w-[500px] text-[17px] leading-[1.68] text-[#52625A]">
                See how long your family&apos;s savings would last if your income stopped. Start
                with a modest cover today and let it step up calmly at each milestone.
              </p>
            </FadeRise>

            <FadeRise delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/simulate"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  Check my gap in 90 seconds
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/family"
                  className={buttonVariants({ variant: "secondary", size: "lg" })}
                >
                  View family screen
                </Link>
              </div>
              <p className="mt-4 text-[13px] text-[#52625A]">
                Takes about 90 seconds. No documents needed.
              </p>
            </FadeRise>
          </div>

          <div className="lg:col-span-6 relative">
            <FadeRise delay={0.1} y={18}>
              <div className="relative rounded-[24px] overflow-hidden border border-[#E4DCCD] bg-[#F4EFE6]">
                <Image
                  src="/images/hero-desk.webp"
                  alt="Warm gouache illustration of a young Indian graduate studying at a desk beside a sunlit window and money plant"
                  width={960}
                  height={720}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Quiet floating Protection Score card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 lg:-left-10 rounded-[20px] bg-[#FDFBF8] border border-[#E4DCCD] p-4 sm:p-5 shadow-[0_8px_24px_rgba(35,48,43,0.06)] flex items-center gap-4 max-w-[300px]">
                <ScoreRing
                  score={34}
                  size={76}
                  strokeWidth={6}
                  tone="blush"
                  sublabel="score"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#52625A]">
                    Illustrative starter check
                  </p>
                  <p className="mt-1 font-serif text-lg leading-snug text-[#23302B] tabular-nums">
                    Gap of ₹22 lakh
                  </p>
                  <p className="mt-0.5 text-xs text-[#52625A]">
                    Rises to 61 with starter cover
                  </p>
                </div>
              </div>
            </FadeRise>
          </div>
        </div>
      </section>

      {/* The quiet gap — asymmetric editorial stats (varied layout, not identical cards) */}
      <section className="border-t border-b border-[#E4DCCD] bg-[#F4EFE6]/70">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#466350]">
                  The quiet gap
                </p>
                <h2 className="mt-3 font-serif font-light text-[#23302B] text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.1] tracking-[-0.025em]">
                  Young Indians already read about insurance. Most just keep putting it off.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[16px] leading-[1.68] text-[#52625A] max-w-[500px]">
                  Between a first salary in Pune or Bengaluru and family expectations back home,
                  big policies feel confusing and heavy. The result is a quiet shortfall that goes
                  unnoticed until something unexpected happens.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Lead wide stat */}
            <Reveal delay={0.05} className="md:col-span-6">
              <div className="h-full rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <span className="font-serif font-light text-[clamp(3rem,5vw,4.25rem)] leading-none tracking-[-0.03em] text-[#23302B] tabular-nums">
                      83%
                    </span>
                    <span className="text-sm text-[#52625A]">research insurance</span>
                    <span className="text-[#52625A]">→</span>
                    <span className="font-serif font-light text-[clamp(2.25rem,3.8vw,3.25rem)] leading-none tracking-[-0.025em] text-[#8E5D52] tabular-nums">
                      36%
                    </span>
                    <span className="text-sm text-[#52625A]">own a policy</span>
                  </div>
                  <div className="mt-7 space-y-2.5" aria-hidden="true">
                    <div className="h-2.5 w-full rounded-full bg-[#EFE9DD] overflow-hidden">
                      <div className="h-full w-[83%] rounded-full bg-[#A9C1AE]" />
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EFE9DD] overflow-hidden">
                      <div className="h-full w-[36%] rounded-full bg-[#EBCFC6]" />
                    </div>
                  </div>
                </div>
                <p className="mt-6 text-[15px] leading-relaxed text-[#52625A]">
                  Among 21–30 year olds, awareness is high while follow-through drops by more than
                  half before the first policy is bought.
                </p>
              </div>
            </Reveal>

            {/* Stacked smaller editorial stats */}
            <Reveal delay={0.12} className="md:col-span-3">
              <div className="h-full rounded-[24px] bg-[#E8EFF4]/75 border border-[#D4DFE8] p-7 flex flex-col justify-between">
                <span className="font-serif font-light text-[clamp(2.35rem,3.6vw,3.1rem)] leading-none tracking-[-0.025em] text-[#23302B] tabular-nums">
                  30–50%
                </span>
                <div className="mt-8">
                  <p className="font-medium text-[15px] text-[#23302B]">Underinsured</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
                    Many insured people still carry 30–50% less cover than their household needs.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="md:col-span-3">
              <div className="h-full rounded-[24px] bg-[#F6E9E4]/85 border border-[#E5C5BB] p-7 flex flex-col justify-between">
                <span className="font-serif font-light text-[clamp(2.35rem,3.6vw,3.1rem)] leading-none tracking-[-0.025em] text-[#23302B]">
                  ~2 in 3
                </span>
                <div className="mt-8">
                  <p className="font-medium text-[15px] text-[#23302B]">
                    &ldquo;It can wait&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
                    Nearly two-thirds of young adults say insurance can wait for a later year.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <p className="mt-6 text-[13px] text-[#52625A]">
            Source: Bajaj Capital Suraksha Kavach Report 2025; Business Standard.
          </p>
        </div>
      </section>

      {/* Simulate -> Start -> Grow staggered editorial bands */}
      <section
        id="how-it-works"
        className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-24 sm:py-28 scroll-mt-20"
      >
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#466350]">
              How Kavach works
            </p>
            <h2 className="mt-3 font-serif font-light text-[#23302B] text-[clamp(2rem,3.5vw,2.85rem)] leading-[1.12] tracking-[-0.025em]">
              Simulate, start small, then grow when life shifts.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-24">
          {/* Step 1: Simulate */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 rounded-[24px] overflow-hidden border border-[#E4DCCD] bg-[#F4EFE6]">
                <Image
                  src="/images/step-simulate.webp"
                  alt="Overhead gouache still life of a blank linen notebook, pencil, ceramic tea cup, compass, and sage envelope"
                  width={960}
                  height={720}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <span className="text-sm font-medium text-[#466350] tabular-nums">01 · Simulate</span>
                <h3 className="mt-2 font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] font-light tracking-[-0.02em] text-[#23302B] leading-[1.18]">
                  See the gap in plain rupees, not policy codes.
                </h3>
                <p className="mt-4 text-[16px] leading-[1.68] text-[#52625A]">
                  Enter who relies on you, any education loan or EMI, and what your family spends
                  each month. Toggle a five-year income pause to watch the monthly runway appear
                  calmly in front of you.
                </p>
                <div className="mt-6">
                  <Link
                    href="/simulate"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[#466350] hover:text-[#23302B] min-h-[44px]"
                  >
                    Try the simulator
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Step 2: Start (reversed asymmetry) */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <span className="text-sm font-medium text-[#466350] tabular-nums">02 · Start</span>
                <h3 className="mt-2 font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] font-light tracking-[-0.02em] text-[#23302B] leading-[1.18]">
                  Begin with a starter cover that fits a first paycheck.
                </h3>
                <p className="mt-4 text-[16px] leading-[1.68] text-[#52625A]">
                  Instead of pushing a heavy ten-year commitment on day one, Kavach offers three
                  illustrative starter tiers from ₹99 to ₹249 a month. Clear what-if wording, no
                  jargon, and a gentle UPI autopay step.
                </p>
                <div className="mt-6">
                  <Link
                    href="/cover"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[#466350] hover:text-[#23302B] min-h-[44px]"
                  >
                    Compare starter tiers
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 rounded-[24px] overflow-hidden border border-[#E4DCCD] bg-[#F4EFE6]">
                <Image
                  src="/images/step-start.webp"
                  alt="Soft gouache illustration of two hands gently holding a terracotta pot with a young sapling"
                  width={960}
                  height={720}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Step 3: Grow */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 rounded-[24px] overflow-hidden border border-[#E4DCCD] bg-[#F4EFE6]">
                <Image
                  src="/images/step-grow.webp"
                  alt="Gouache illustration of a flourishing young potted tree beside a sunlit Indian apartment windowsill"
                  width={960}
                  height={720}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <span className="text-sm font-medium text-[#466350] tabular-nums">03 · Grow</span>
                <h3 className="mt-2 font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] font-light tracking-[-0.02em] text-[#23302B] leading-[1.18]">
                  Step up cover only when your life actually changes.
                </h3>
                <p className="mt-4 text-[16px] leading-[1.68] text-[#52625A]">
                  First salary, education loan, marriage, or a child arriving. Each milestone
                  opens a quiet step-up card showing the exact before and after cover. You approve
                  with one tap, never by surprise.
                </p>
                <div className="mt-6">
                  <Link
                    href="/grow"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[#466350] hover:text-[#23302B] min-h-[44px]"
                  >
                    Open grow dashboard
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* For families section */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pb-20">
        <Reveal>
          <div className="rounded-[24px] bg-[#F6E9E4]/65 border border-[#E4DCCD] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14">
                <Pill tone="cream">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  For families
                </Pill>
                <h2 className="mt-5 font-serif font-light text-[#23302B] text-[clamp(1.9rem,3.1vw,2.65rem)] leading-[1.12] tracking-[-0.025em]">
                  A calmer page you can share over Sunday dinner.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.68] text-[#52625A]">
                  Parents should not have to decode fine print to feel assured. Invite them to a
                  shared summary with larger type, plain words, and a one-tap switch between
                  English and Hindi.
                </p>
                <ul className="mt-6 space-y-2.5 text-[15px] text-[#23302B]">
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 mt-1 text-[#466350] shrink-0" aria-hidden="true" />
                    <span>Larger, readable layout built for phones and tablets</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 mt-1 text-[#466350] shrink-0" aria-hidden="true" />
                    <span>Full English and हिन्दी toggle across main summaries</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 mt-1 text-[#466350] shrink-0" aria-hidden="true" />
                    <span>Shows nominee name and months of household buffer</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link
                    href="/family"
                    className={buttonVariants({ variant: "primary", size: "md" })}
                  >
                    Preview family view
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 h-full">
                <Image
                  src="/images/family-dinner.webp"
                  alt="Warm gouache illustration of an Indian father, mother, and adult daughter sharing evening dinner under a pendant lamp"
                  width={960}
                  height={720}
                  className="w-full h-full object-cover min-h-[300px]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Early-career editorial note + Pilot link */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pb-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-[24px] overflow-hidden border border-[#E4DCCD] bg-[#E8EFF4]">
              <Image
                src="/images/commute-metro.webp"
                alt="Editorial gouache illustration of a young Indian woman sitting peacefully by a sunlit metro window"
                width={960}
                height={720}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="lg:col-span-7 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-8 sm:p-11">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#466350]">
                For IdeationX judges
              </p>
              <h2 className="mt-3 font-serif font-light text-[#23302B] text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.02em]">
                Built to pilot across 5 to 10 Indian colleges first.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#52625A] max-w-xl">
                Review the full distribution hypothesis covering bancassurance, YONO-style digital
                journeys, agents, and CSR campus ambassadors, along with pilot conversion metrics
                and a risks and mitigations table.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/pilot"
                  className={buttonVariants({ variant: "secondary", size: "md" })}
                >
                  Read pilot plan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/simulate"
                  className={buttonVariants({ variant: "ghost", size: "md" })}
                >
                  Start simulator
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ section */}
      <section
        id="faq"
        className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pb-8 scroll-mt-20"
      >
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#466350]">
                Common questions
              </p>
              <h2 className="mt-3 font-serif font-light text-[#23302B] text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.025em]">
                Honest answers before you click around.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
