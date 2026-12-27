"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { COVER_TIERS, computeProtection, type CoverTier } from "@/lib/kavach-math";
import { useKavach } from "@/lib/kavach-store";
import { formatIndianShort, formatINRSymbol } from "@/lib/format";
import { Button, buttonVariants } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { ScoreRing } from "@/components/ui/score-ring";
import { FadeRise } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

type Stage = "select" | "autopay" | "confirmed";

export default function CoverPage() {
  const {
    inputs,
    metrics,
    selectedTierId,
    policyActive,
    baselineScoreBeforeBuy,
    upiHandle,
    setUpiHandle,
    activateStarterCover,
    scoreTasks,
  } = useKavach();

  const defaultChoice = selectedTierId ?? metrics.recommendedTierId;
  const [pickedTierId, setPickedTierId] = useState<CoverTier["id"]>(defaultChoice);
  const [stage, setStage] = useState<Stage>(policyActive && selectedTierId ? "select" : "select");
  const [consentChecked, setConsentChecked] = useState(true);
  const [processing, setProcessing] = useState(false);

  const pickedTier = COVER_TIERS.find((t) => t.id === pickedTierId) ?? COVER_TIERS[1];
  const taskBonus = scoreTasks.filter((t) => t.completed).reduce((s, t) => s + t.points, 0);

  const scoreBefore =
    baselineScoreBeforeBuy ?? computeProtection(inputs, 0, taskBonus).protectionScore;
  const scoreAfter = policyActive
    ? metrics.protectionScore
    : computeProtection(inputs, pickedTier.coverAmount, taskBonus).protectionScore;

  const handleConfirmAutopay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    window.setTimeout(() => {
      activateStarterCover(pickedTier.id);
      setProcessing(false);
      setStage("confirmed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 550);
  };

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8 py-10 sm:py-14">
      <Link
        href="/simulate"
        className="inline-flex items-center gap-1.5 text-sm text-[#52625A] hover:text-[#23302B] min-h-[44px]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to simulator
      </Link>

      {stage === "select" && (
        <FadeRise key="select">
          <div className="mt-2 max-w-2xl">
            <Pill tone="butter">Illustrative starter tiers</Pill>
            <h1 className="mt-3 font-serif font-light text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.1] tracking-[-0.025em] text-[#23302B]">
              Start small, with room to grow later.
            </h1>
            <p className="mt-3 text-[16px] leading-[1.68] text-[#52625A]">
              Pick an illustrative monthly starter cover based on your gap of{" "}
              <strong className="font-medium text-[#23302B] tabular-nums">
                {formatIndianShort(metrics.gap)}
              </strong>
              . Every tier steps up smoothly at life milestones.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {COVER_TIERS.map((tier) => {
              const isPicked = pickedTierId === tier.id;
              const isRec = metrics.recommendedTierId === tier.id;
              return (
                <div
                  key={tier.id}
                  className={cn(
                    "rounded-[24px] border p-7 flex flex-col justify-between transition-colors",
                    tier.accentBg,
                    isPicked
                      ? "border-[#466350] shadow-[0_8px_24px_rgba(35,48,43,0.06)]"
                      : "border-[#E4DCCD]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 min-h-[28px]">
                      <span className="text-sm font-medium text-[#23302B]">{tier.name}</span>
                      {isRec && (
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium border border-[#D9C789]",
                            tier.accentTag
                          )}
                        >
                          Suggested for you
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-[#52625A]">{tier.subtitle}</p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-serif font-light text-4xl tracking-[-0.025em] text-[#23302B] tabular-nums">
                        {formatINRSymbol(tier.monthlyPremium)}
                      </span>
                      <span className="text-sm text-[#52625A]">/ month</span>
                    </div>
                    <p className="mt-1 text-xs text-[#52625A]">
                      Illustrative · {formatIndianShort(tier.coverAmount)} cover
                    </p>

                    <p className="mt-5 text-[15px] leading-relaxed text-[#23302B]">
                      {tier.plainSummary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#52625A]">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 mt-0.5 text-[#466350] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-[#23302B]/10">
                      <p className="text-xs leading-relaxed text-[#52625A]">
                        <strong className="font-medium text-[#23302B]">How it grows: </strong>
                        {tier.growthLine}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7">
                    <Button
                      variant={isPicked ? "primary" : "secondary"}
                      className="w-full"
                      onClick={() => {
                        setPickedTierId(tier.id);
                        setStage("autopay");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      {isPicked ? `Choose ${tier.name}` : `Select ${tier.name}`}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-[#52625A] max-w-2xl">
            Illustrative pricing only. Actual starter term cover eligibility, age bands, and
            premiums depend on IRDAI-approved products and underwriting rules.
          </p>
        </FadeRise>
      )}

      {stage === "autopay" && (
        <FadeRise key="autopay">
          <div className="mt-4 max-w-2xl rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-7 sm:p-10 shadow-[0_4px_16px_rgba(35,48,43,0.04)]">
            <Pill tone="blue">Mock autopay step · No real charge</Pill>
            <h1 className="mt-4 font-serif font-light text-3xl text-[#23302B] tracking-[-0.02em]">
              Set up monthly UPI autopay
            </h1>
            <p className="mt-2 text-[15px] text-[#52625A]">
              This is a generic prototype preview. Enter any demo UPI handle below to see the
              confirmation screen.
            </p>

            <div className="mt-7 rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#52625A]">Selected starter tier (Illustrative)</p>
                <p className="font-serif text-xl text-[#23302B] mt-0.5">
                  {pickedTier.name} · {formatIndianShort(pickedTier.coverAmount)} cover
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-[#52625A]">Monthly mandate cap</p>
                <p className="font-serif text-2xl text-[#23302B] tabular-nums mt-0.5">
                  {formatINRSymbol(pickedTier.monthlyPremium)}/mo
                </p>
              </div>
            </div>

            <form onSubmit={handleConfirmAutopay} className="mt-7 space-y-5">
              <div>
                <label htmlFor="upi-handle" className="block text-sm font-medium text-[#23302B]">
                  Generic UPI handle (demo only)
                </label>
                <input
                  id="upi-handle"
                  type="text"
                  required
                  value={upiHandle}
                  onChange={(e) => setUpiHandle(e.target.value)}
                  placeholder="name@okbank"
                  className="mt-2 w-full min-h-[48px] rounded-xl border border-[#E4DCCD] bg-[#FBF8F3] px-4 text-[15px] text-[#23302B] focus:border-[#466350]"
                />
                <p className="mt-1.5 text-xs text-[#52625A]">
                  No real bank, app, or payment gateway is contacted.
                </p>
              </div>

              <label className="flex items-start gap-3 rounded-2xl bg-[#FBF8F3] border border-[#E4DCCD] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#466350]"
                />
                <span className="text-sm leading-relaxed text-[#52625A]">
                  I understand this is a concept prototype with illustrative numbers and I want to
                  simulate activating monthly protection.
                </span>
              </label>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={!consentChecked || processing}
                >
                  {processing ? "Confirming..." : "Confirm demo autopay"}
                </Button>
                <Button variant="secondary" size="lg" onClick={() => setStage("select")}>
                  Change tier
                </Button>
              </div>
            </form>
          </div>
        </FadeRise>
      )}

      {stage === "confirmed" && (
        <FadeRise key="confirmed">
          <div className="mt-4 max-w-2xl rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-8 sm:p-11 shadow-[0_8px_24px_rgba(35,48,43,0.06)]">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#DCE7DE] text-[#466350]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-serif font-light text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-[#23302B]">
              You&apos;re protected. Your score moved from{" "}
              <span className="tabular-nums">{scoreBefore}</span> to{" "}
              <span className="tabular-nums text-[#466350]">{scoreAfter}</span>.
            </h1>

            <p className="mt-3 text-[16px] leading-[1.68] text-[#52625A]">
              Your illustrative <strong className="font-medium text-[#23302B]">{pickedTier.name}</strong>{" "}
              plan ({formatIndianShort(pickedTier.coverAmount)} cover at{" "}
              {formatINRSymbol(pickedTier.monthlyPremium)}/month) is saved in this browser demo.
            </p>

            <div className="mt-8 rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-6 flex flex-col sm:flex-row items-center gap-6">
              <ScoreRing score={scoreAfter} size={132} strokeWidth={9} sublabel="New score" />
              <div className="space-y-2 text-sm text-[#52625A] text-center sm:text-left">
                <p className="text-[#23302B] font-medium">
                  Next gentle steps in your Grow dashboard
                </p>
                <p>1. Review upcoming life-event step-ups on your timeline.</p>
                <p>2. Add a nominee and complete light KYC to raise your score further.</p>
                <p>3. Share the calm Hindi or English summary with your parents.</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/grow"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                Open grow dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/family"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Open family view
              </Link>
            </div>
          </div>
        </FadeRise>
      )}
    </div>
  );
}
