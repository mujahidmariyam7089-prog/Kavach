"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, RotateCcw, Users } from "lucide-react";
import { useKavach } from "@/lib/kavach-store";
import {
  formatIndianShort,
  formatINRSymbol,
} from "@/lib/format";
import type { CityTier, DependentKey, LifeStage } from "@/lib/kavach-math";
import { Button, buttonVariants } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { ScoreRing } from "@/components/ui/score-ring";
import { RunwayChart } from "@/components/simulate/runway-chart";
import { FadeRise } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "About you" },
  { id: 2, label: "Dependents" },
  { id: 3, label: "Loans & goals" },
  { id: 4, label: "What if?" },
];

const LIFE_STAGES: { id: LifeStage; title: string; hint: string }[] = [
  { id: "student", title: "Student", hint: "College, hostel, or internship" },
  { id: "first_job", title: "First job", hint: "0–2 years of regular salary" },
  { id: "early_career", title: "Early career", hint: "3+ years, growing commitments" },
];

const CITY_TIERS: { id: CityTier; title: string; sample: string }[] = [
  { id: "tier1", title: "Tier 1 metro", sample: "Mumbai, Bengaluru, Delhi NCR" },
  { id: "tier2", title: "Tier 2 city", sample: "Pune, Jaipur, Kochi, Indore" },
  { id: "tier3", title: "Tier 3 / town", sample: "Home town or regional hub" },
];

const DEPENDENTS: { id: DependentKey; title: string; note: string }[] = [
  { id: "parents", title: "Parents", note: "Monthly bills or medical cushion" },
  { id: "siblings", title: "Siblings", note: "College fees or hostel support" },
  { id: "spouse", title: "Spouse", note: "Shared rent and household plans" },
];

export default function SimulatePage() {
  const { inputs, updateInputs, metrics, policyActive, activeCoverAmount } = useKavach();
  const [step, setStep] = useState<number>(1);
  const [showResult, setShowResult] = useState<boolean>(false);

  const toggleDependent = (dep: DependentKey) => {
    const exists = inputs.dependents.includes(dep);
    if (exists) {
      updateInputs({ dependents: inputs.dependents.filter((d) => d !== dep) });
    } else {
      updateInputs({ dependents: [...inputs.dependents, dep] });
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setShowResult(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
    } else if (step > 1) {
      setStep(step - 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-[1040px] px-5 sm:px-8 py-10 sm:py-14">
      {/* Header & progress indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Pill tone="butter">Illustrative simulator</Pill>
          <h1 className="mt-3 font-serif font-light text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-[#23302B]">
            {showResult
              ? "Your family's quiet gap, in plain numbers."
              : "Check your protection gap in 90 seconds."}
          </h1>
        </div>
        {showResult && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setShowResult(false);
              setStep(1);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Edit answers
          </Button>
        )}
      </div>

      {!showResult && (
        <nav aria-label="Simulator steps" className="mt-8">
          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={cn(
                      "w-full text-left rounded-2xl border px-4 py-3 transition-colors min-h-[56px] cursor-pointer",
                      active && "bg-[#FDFBF8] border-[#466350]",
                      done && "bg-[#DCE7DE]/55 border-[#B8CEBD]",
                      !active && !done && "bg-[#F4EFE6]/60 border-[#E4DCCD] hover:bg-[#F4EFE6]"
                    )}
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-[#52625A]">
                      {done ? (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#466350] text-[#FBF8F3]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                      ) : (
                        <span
                          className={cn(
                            "inline-flex h-5 w-5 items-center justify-center rounded-full tabular-nums",
                            active
                              ? "bg-[#466350] text-[#FBF8F3]"
                              : "bg-[#E4DCCD] text-[#23302B]"
                          )}
                        >
                          {s.id}
                        </span>
                      )}
                      <span className={cn(active && "text-[#23302B]")}>{s.label}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {/* Main step card or result screen */}
      <div className="mt-8">
        {!showResult ? (
          <div className="rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-6 sm:p-10 shadow-[0_4px_16px_rgba(35,48,43,0.04)]">
            {step === 1 && (
              <FadeRise key="step1">
                <h2 className="font-serif text-2xl sm:text-[28px] font-light text-[#23302B] tracking-[-0.02em]">
                  Who are you right now?
                </h2>
                <p className="mt-2 text-[15px] text-[#52625A]">
                  Pick the stage closest to today. You can change everything later.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {LIFE_STAGES.map((stage) => {
                    const selected = inputs.lifeStage === stage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => updateInputs({ lifeStage: stage.id })}
                        className={cn(
                          "rounded-[20px] border p-5 text-left transition-colors min-h-[112px] cursor-pointer",
                          selected
                            ? "bg-[#DCE7DE]/60 border-[#466350]"
                            : "bg-[#FBF8F3] border-[#E4DCCD] hover:bg-[#F4EFE6]"
                        )}
                      >
                        <p className="font-serif text-xl text-[#23302B]">{stage.title}</p>
                        <p className="mt-1.5 text-sm text-[#52625A]">{stage.hint}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="sim-name" className="text-sm font-medium text-[#23302B]">
                        First name (for the summary)
                      </label>
                    </div>
                    <input
                      id="sim-name"
                      type="text"
                      value={inputs.name}
                      onChange={(e) => updateInputs({ name: e.target.value })}
                      placeholder="Aarav"
                      className="mt-2.5 w-full min-h-[48px] rounded-xl border border-[#E4DCCD] bg-[#FBF8F3] px-4 text-[15px] text-[#23302B] focus:border-[#466350]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="sim-age" className="text-sm font-medium text-[#23302B]">
                        Current age
                      </label>
                      <span className="font-serif text-2xl text-[#23302B] tabular-nums">
                        {inputs.age} years
                      </span>
                    </div>
                    <input
                      id="sim-age"
                      type="range"
                      min={18}
                      max={35}
                      step={1}
                      value={inputs.age}
                      onChange={(e) => updateInputs({ age: Number(e.target.value) })}
                      className="kavach-slider mt-5"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#52625A] tabular-nums">
                      <span>18</span>
                      <span>26</span>
                      <span>35</span>
                    </div>
                  </div>
                </div>

                <div className="mt-9">
                  <p className="text-sm font-medium text-[#23302B]">Where do you live?</p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CITY_TIERS.map((tier) => {
                      const selected = inputs.cityTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => updateInputs({ cityTier: tier.id })}
                          className={cn(
                            "rounded-2xl border px-4 py-3.5 text-left transition-colors min-h-[68px] cursor-pointer",
                            selected
                              ? "bg-[#E8EFF4] border-[#466350]"
                              : "bg-[#FBF8F3] border-[#E4DCCD] hover:bg-[#F4EFE6]"
                          )}
                        >
                          <p className="text-sm font-medium text-[#23302B]">{tier.title}</p>
                          <p className="mt-0.5 text-xs text-[#52625A]">{tier.sample}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </FadeRise>
            )}

            {step === 2 && (
              <FadeRise key="step2">
                <h2 className="font-serif text-2xl sm:text-[28px] font-light text-[#23302B] tracking-[-0.02em]">
                  Who depends on you?
                </h2>
                <p className="mt-2 text-[15px] text-[#52625A]">
                  Select everyone who would notice if your monthly contribution paused.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {DEPENDENTS.map((dep) => {
                    const checked = inputs.dependents.includes(dep.id);
                    return (
                      <button
                        key={dep.id}
                        type="button"
                        onClick={() => toggleDependent(dep.id)}
                        aria-pressed={checked}
                        className={cn(
                          "rounded-[20px] border p-5 text-left transition-colors min-h-[120px] flex flex-col justify-between cursor-pointer",
                          checked
                            ? "bg-[#F6E9E4]/80 border-[#466350]"
                            : "bg-[#FBF8F3] border-[#E4DCCD] hover:bg-[#F4EFE6]"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-xl text-[#23302B]">{dep.title}</span>
                          <span
                            className={cn(
                              "inline-flex h-6 w-6 items-center justify-center rounded-full border",
                              checked
                                ? "bg-[#466350] border-[#466350] text-[#FBF8F3]"
                                : "border-[#C9C0B0] bg-transparent"
                            )}
                          >
                            {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-[#52625A]">{dep.note}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-10 rounded-2xl bg-[#F4EFE6]/80 border border-[#E4DCCD] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <label
                      htmlFor="sim-monthly"
                      className="text-[15px] font-medium text-[#23302B]"
                    >
                      Estimated monthly household need
                    </label>
                    <span className="font-serif text-3xl font-light text-[#23302B] tabular-nums">
                      {formatINRSymbol(inputs.monthlyFamilyNeed)}
                      <span className="font-sans text-sm text-[#52625A]"> / month</span>
                    </span>
                  </div>
                  <input
                    id="sim-monthly"
                    type="range"
                    min={10000}
                    max={120000}
                    step={2000}
                    value={inputs.monthlyFamilyNeed}
                    onChange={(e) =>
                      updateInputs({ monthlyFamilyNeed: Number(e.target.value) })
                    }
                    className="kavach-slider mt-5"
                  />
                  <div className="mt-2 flex justify-between text-xs text-[#52625A] tabular-nums">
                    <span>₹10,000</span>
                    <span>₹60,000</span>
                    <span>₹1,20,000</span>
                  </div>
                  <p className="mt-4 text-sm text-[#52625A]">
                    Roughly {formatIndianShort(inputs.monthlyFamilyNeed * 12)} a year for
                    groceries, rent, utilities, and parents&apos; care.
                  </p>
                </div>
              </FadeRise>
            )}

            {step === 3 && (
              <FadeRise key="step3">
                <h2 className="font-serif text-2xl sm:text-[28px] font-light text-[#23302B] tracking-[-0.02em]">
                  What do you owe or plan?
                </h2>
                <p className="mt-2 text-[15px] text-[#52625A]">
                  Drag the sliders to reflect rough balances. Indian lakh/crore figures update
                  live.
                </p>

                <div className="mt-8 space-y-6">
                  <SliderRow
                    id="sim-edu-loan"
                    label="Education loan remaining"
                    hint="Often co-signed by parents."
                    value={inputs.educationLoan}
                    min={0}
                    max={3000000}
                    step={50000}
                    onChange={(v) => updateInputs({ educationLoan: v })}
                    minLabel="₹0"
                    maxLabel="₹30 lakh"
                  />
                  <SliderRow
                    id="sim-emi"
                    label="Other loans & EMIs"
                    hint="Two-wheeler, phone, or family borrowing."
                    value={inputs.otherEmi}
                    min={0}
                    max={2500000}
                    step={50000}
                    onChange={(v) => updateInputs({ otherEmi: v })}
                    minLabel="₹0"
                    maxLabel="₹25 lakh"
                  />
                  <SliderRow
                    id="sim-goals"
                    label="Planned goals (next 5 years)"
                    hint="Sibling's degree, wedding share, or home deposit."
                    value={inputs.plannedGoals}
                    min={0}
                    max={5000000}
                    step={100000}
                    onChange={(v) => updateInputs({ plannedGoals: v })}
                    minLabel="₹0"
                    maxLabel="₹50 lakh"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <SliderRow
                      id="sim-existing-cover"
                      label="Existing life cover"
                      hint="Employer or personal cover today."
                      value={inputs.existingCover}
                      min={0}
                      max={5000000}
                      step={100000}
                      onChange={(v) => updateInputs({ existingCover: v })}
                      minLabel="₹0"
                      maxLabel="₹50 lakh"
                      compact
                    />
                    <SliderRow
                      id="sim-savings"
                      label="Liquid savings cushion"
                      hint="Emergency fund your family can reach."
                      value={inputs.existingSavings}
                      min={0}
                      max={2000000}
                      step={20000}
                      onChange={(v) => updateInputs({ existingSavings: v })}
                      minLabel="₹0"
                      maxLabel="₹20 lakh"
                      compact
                    />
                  </div>
                </div>
              </FadeRise>
            )}

            {step === 4 && (
              <FadeRise key="step4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-[28px] font-light text-[#23302B] tracking-[-0.02em]">
                      What if your income paused?
                    </h2>
                    <p className="mt-2 text-[15px] text-[#52625A] max-w-xl">
                      A calm look at how your family&apos;s monthly runway behaves. Nothing here is
                      meant to frighten you, only to make the buffer visible.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={inputs.incomeStopped}
                    onClick={() => updateInputs({ incomeStopped: !inputs.incomeStopped })}
                    className={cn(
                      "inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-sm font-medium min-h-[44px] transition-colors cursor-pointer",
                      inputs.incomeStopped
                        ? "bg-[#F6E9E4] border-[#C98D7E] text-[#23302B]"
                        : "bg-[#F4EFE6] border-[#E4DCCD] text-[#52625A]"
                    )}
                  >
                    <span
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors",
                        inputs.incomeStopped ? "bg-[#B87A6A]" : "bg-[#C9C0B0]"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 rounded-full bg-[#FDFBF8] transform transition-transform mt-0.5",
                          inputs.incomeStopped ? "translate-x-[18px]" : "translate-x-0.5"
                        )}
                      />
                    </span>
                    If my income stopped for 5 years
                  </button>
                </div>

                <div className="mt-8 rounded-[20px] bg-[#FBF8F3] border border-[#E4DCCD] p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-[#23302B]">
                        Month-by-month family runway (Illustrative, ₹ lakh)
                      </p>
                      <p className="text-xs text-[#52625A]">
                        Assuming {formatINRSymbol(metrics.monthlyBurn)} monthly essentials.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#23302B]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#466350]" />
                        With starter cover
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B87A6A]" />
                        Savings alone
                      </span>
                    </div>
                  </div>

                  <RunwayChart data={metrics.runway} incomeStopped={inputs.incomeStopped} />

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F6E9E4]/75 border border-[#E5C5BB] p-4">
                      <p className="text-xs text-[#52625A]">With savings alone</p>
                      <p className="mt-1 font-serif text-2xl text-[#23302B] tabular-nums">
                        {metrics.monthsWithoutBuffer} months
                      </p>
                      <p className="mt-1 text-xs text-[#52625A]">
                        Before household reserves run low.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#DCE7DE]/65 border border-[#B8CEBD] p-4">
                      <p className="text-xs text-[#52625A]">With Kavach starter buffer</p>
                      <p className="mt-1 font-serif text-2xl text-[#23302B] tabular-nums">
                        {metrics.monthsWithBuffer} months
                      </p>
                      <p className="mt-1 text-xs text-[#52625A]">
                        Calm breathing room while plans adjust.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeRise>
            )}

            {/* Step footer controls */}
            <div className="mt-10 pt-6 border-t border-[#E4DCCD] flex items-center justify-between gap-4">
              <Button
                variant="secondary"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Button>
              <Button variant="primary" size="lg" onClick={handleNext}>
                {step === 4 ? "See my score" : "Continue"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : (
          <FadeRise key="result">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Primary result card */}
              <div className="lg:col-span-7 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-7 sm:p-10 shadow-[0_4px_16px_rgba(35,48,43,0.04)] flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center gap-7">
                  <ScoreRing
                    score={metrics.protectionScore}
                    size={164}
                    strokeWidth={11}
                    sublabel="Protection score"
                  />
                  <div>
                    <Pill tone={metrics.protectionScore >= 60 ? "sage" : "blush"}>
                      Illustrative result · {inputs.name || "Your profile"}
                    </Pill>
                    <p className="mt-4 text-sm text-[#52625A]">Estimated protection gap</p>
                    <p className="mt-1 font-serif font-light text-[clamp(2.4rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.025em] text-[#23302B] tabular-nums">
                      {formatIndianShort(metrics.gap)}
                    </p>
                    <p className="mt-1 text-xs text-[#52625A] tabular-nums">
                      Exact figure: {formatINRSymbol(metrics.gap)} (illustrative heuristic)
                    </p>
                  </div>
                </div>

                <p className="mt-7 text-[16px] leading-[1.7] text-[#52625A]">
                  {metrics.gap > 0 ? (
                    <>
                      Based on{" "}
                      <strong className="font-medium text-[#23302B]">
                        {formatINRSymbol(inputs.monthlyFamilyNeed)}/month
                      </strong>{" "}
                      for household expenses plus loans and planned goals, your family would need
                      roughly{" "}
                      <strong className="font-medium text-[#23302B]">
                        {formatIndianShort(metrics.recommendedCover)}
                      </strong>{" "}
                      in total cover. Right now, existing cover and savings reach{" "}
                      <strong className="font-medium text-[#23302B]">
                        {formatIndianShort(metrics.totalCurrentProtection)}
                      </strong>
                      .
                    </>
                  ) : (
                    <>
                      Your current buffer already matches the illustrative target for this stage.
                      You can review your milestone timeline in the Grow dashboard or share this
                      calm summary with your parents.
                    </>
                  )}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={policyActive && metrics.gap === 0 ? "/grow" : "/cover"}
                    className={buttonVariants({ variant: "primary", size: "lg" })}
                  >
                    {policyActive && metrics.gap === 0 ? "Open grow dashboard" : "Cover this gap"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/family"
                    className={buttonVariants({ variant: "secondary", size: "lg" })}
                  >
                    <Users className="h-4 w-4" aria-hidden="true" />
                    Share with my parents
                  </Link>
                </div>
              </div>

              {/* Side breakdown */}
              <div className="lg:col-span-5 rounded-[24px] bg-[#F4EFE6] border border-[#E4DCCD] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-light text-[#23302B]">
                    How we arrived here
                  </h2>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DCCD]">
                      <dt className="text-[#52625A]">
                        {inputs.incomeStopped ? "5-year" : "3-year"} household cushion
                      </dt>
                      <dd className="font-medium text-[#23302B] tabular-nums">
                        {formatIndianShort(
                          inputs.monthlyFamilyNeed * 12 * (inputs.incomeStopped ? 5 : 3)
                        )}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DCCD]">
                      <dt className="text-[#52625A]">Education loan &amp; EMIs</dt>
                      <dd className="font-medium text-[#23302B] tabular-nums">
                        {formatIndianShort(inputs.educationLoan + inputs.otherEmi)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DCCD]">
                      <dt className="text-[#52625A]">Weighted 5-year goals</dt>
                      <dd className="font-medium text-[#23302B] tabular-nums">
                        {formatIndianShort(inputs.plannedGoals * 0.65)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DCCD]">
                      <dt className="text-[#52625A]">Existing cover &amp; savings</dt>
                      <dd className="font-medium text-[#466350] tabular-nums">
                        − {formatIndianShort(inputs.existingCover + inputs.existingSavings)}
                      </dd>
                    </div>
                    {policyActive && activeCoverAmount > 0 && (
                      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DCCD]">
                        <dt className="text-[#52625A]">Active Kavach starter cover</dt>
                        <dd className="font-medium text-[#466350] tabular-nums">
                          − {formatIndianShort(activeCoverAmount)}
                        </dd>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between gap-4 pt-1">
                      <dt className="font-medium text-[#23302B]">Remaining gap</dt>
                      <dd className="font-serif text-xl text-[#23302B] tabular-nums">
                        {formatIndianShort(metrics.gap)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 rounded-2xl bg-[#FDFBF8] border border-[#E4DCCD] p-4 flex items-start gap-3">
                  <Info className="h-4 w-4 mt-0.5 text-[#466350] shrink-0" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-[#52625A]">
                    This uses a simplified educational rule of thumb, not actuarial pricing or
                    financial advice. All numbers are illustrative.
                  </p>
                </div>
              </div>
            </div>
          </FadeRise>
        )}
      </div>
    </div>
  );
}

function SliderRow({
  id,
  label,
  hint,
  value,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
  compact = false,
}: {
  id: string;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-[#FBF8F3] border border-[#E4DCCD]",
        compact ? "p-4" : "p-5"
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <label htmlFor={id} className="text-[15px] font-medium text-[#23302B]">
            {label}
          </label>
          <p className="text-xs text-[#52625A] mt-0.5">{hint}</p>
        </div>
        <span
          className={cn(
            "font-serif font-light text-[#23302B] tabular-nums",
            compact ? "text-xl" : "text-2xl"
          )}
        >
          {value === 0 ? "₹0" : formatIndianShort(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="kavach-slider mt-4"
      />
      <div className="mt-2 flex justify-between text-xs text-[#52625A] tabular-nums">
        <span>{minLabel}</span>
        <span>{value > 0 ? formatINRSymbol(value) : "None yet"}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
