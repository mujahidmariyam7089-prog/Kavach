"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, Users } from "lucide-react";
import { useKavach } from "@/lib/kavach-store";
import { formatIndianShort, formatINRSymbol } from "@/lib/format";
import type { LifeEventItem } from "@/lib/kavach-math";
import { Button, buttonVariants } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { ScoreRing } from "@/components/ui/score-ring";
import { Modal } from "@/components/ui/modal";
import { FadeRise } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

export default function GrowDashboardPage() {
  const {
    inputs,
    policyActive,
    selectedTier,
    activeCoverAmount,
    activeMonthlyPremium,
    metrics,
    lifeEvents,
    scoreTasks,
    acceptLifeEventStepUp,
    toggleScoreTask,
    resetPrototype,
  } = useKavach();

  const [activeModalEvent, setActiveModalEvent] = useState<LifeEventItem | null>(null);

  const effectiveCurrentCover = policyActive ? activeCoverAmount : 0;
  const effectiveCurrentPremium = policyActive ? activeMonthlyPremium : 0;

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Pill tone={policyActive ? "sage" : "butter"}>
            {policyActive ? "Starter cover active (Illustrative)" : "Dashboard preview (Illustrative)"}
          </Pill>
          <h1 className="mt-3 font-serif font-light text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.1] tracking-[-0.025em] text-[#23302B]">
            Welcome back, {inputs.name || "friend"}.
          </h1>
          <p className="mt-2 text-[15px] text-[#52625A]">
            Track how your cover keeps pace with real life events. Nothing changes without your tap.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/family"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            Family view
          </Link>
          <Button variant="ghost" size="sm" onClick={resetPrototype}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset demo
          </Button>
        </div>
      </div>

      {/* Top overview row */}
      <FadeRise>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-7 flex flex-col sm:flex-row items-center gap-6">
            <ScoreRing
              score={metrics.protectionScore}
              size={148}
              strokeWidth={10}
              sublabel="Protection score"
            />
            <div className="text-center sm:text-left">
              <p className="text-xs font-medium text-[#52625A]">Current status</p>
              <p className="mt-1 font-serif text-2xl text-[#23302B]">
                {metrics.protectionScore >= 70
                  ? "Steady cushion"
                  : metrics.protectionScore >= 50
                  ? "Off to a good start"
                  : "Needs starter cover"}
              </p>
              <p className="mt-2 text-sm text-[#52625A] leading-relaxed">
                Remaining gap:{" "}
                <strong className="font-medium text-[#23302B] tabular-nums">
                  {formatIndianShort(metrics.gap)}
                </strong>
              </p>
              {!policyActive && (
                <div className="mt-4">
                  <Link
                    href="/cover"
                    className={buttonVariants({ variant: "primary", size: "sm" })}
                  >
                    Start from ₹99/mo
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-[24px] bg-[#DCE7DE]/60 border border-[#B8CEBD] p-6 flex flex-col justify-between">
              <p className="text-xs font-medium text-[#52625A]">Active cover (Illustrative)</p>
              <p className="mt-5 font-serif text-3xl font-light text-[#23302B] tabular-nums">
                {effectiveCurrentCover > 0 ? formatIndianShort(effectiveCurrentCover) : "₹0"}
              </p>
              <p className="mt-2 text-xs text-[#52625A]">
                {selectedTier ? `${selectedTier.name} tier + step-ups` : "No starter tier yet"}
              </p>
            </div>

            <div className="rounded-[24px] bg-[#F4EFE6] border border-[#E4DCCD] p-6 flex flex-col justify-between">
              <p className="text-xs font-medium text-[#52625A]">Monthly contribution</p>
              <p className="mt-5 font-serif text-3xl font-light text-[#23302B] tabular-nums">
                {effectiveCurrentPremium > 0 ? formatINRSymbol(effectiveCurrentPremium) : "₹0"}
              </p>
              <p className="mt-2 text-xs text-[#52625A]">Illustrative · pause any month</p>
            </div>

            <div className="rounded-[24px] bg-[#E8EFF4]/80 border border-[#C2D4E1] p-6 flex flex-col justify-between">
              <p className="text-xs font-medium text-[#52625A]">Household buffer</p>
              <p className="mt-5 font-serif text-3xl font-light text-[#23302B] tabular-nums">
                {metrics.monthsWithBuffer} mo
              </p>
              <p className="mt-2 text-xs text-[#52625A]">
                At {formatINRSymbol(metrics.monthlyBurn)}/mo burn
              </p>
            </div>
          </div>
        </div>
      </FadeRise>

      {/* Main split: Life-event timeline + Ways to raise your score */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-light text-[#23302B] tracking-[-0.02em]">
                Life-event step-up timeline
              </h2>
              <p className="mt-1 text-sm text-[#52625A]">
                Cover only rises when you approve a milestone.
              </p>
            </div>
            <Pill tone="butter">One-tap consent</Pill>
          </div>

          <ol className="mt-8 space-y-5 relative before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[1px] before:bg-[#E4DCCD]">
            {lifeEvents.map((event) => {
              const isDone = event.status === "completed";
              const isReady = event.status === "ready";
              return (
                <li key={event.id} className="relative pl-11">
                  <span
                    className={cn(
                      "absolute left-0 top-1.5 flex h-[31px] w-[31px] items-center justify-center rounded-full border text-xs font-medium",
                      isDone && "bg-[#466350] border-[#466350] text-[#FBF8F3]",
                      isReady && "bg-[#F8F1DA] border-[#D9C789] text-[#23302B]",
                      !isDone && !isReady && "bg-[#F4EFE6] border-[#E4DCCD] text-[#52625A]"
                    )}
                    aria-hidden="true"
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" /> : isReady ? "•" : "◦"}
                  </span>

                  <div
                    className={cn(
                      "rounded-2xl border p-5 transition-colors",
                      isReady
                        ? "bg-[#F8F1DA]/45 border-[#E2D29B]"
                        : isDone
                        ? "bg-[#DCE7DE]/35 border-[#C4D7C8]"
                        : "bg-[#FBF8F3] border-[#E4DCCD]"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-[#52625A]">{event.ageHint}</p>
                        <h3 className="mt-1 font-serif text-xl text-[#23302B]">{event.title}</h3>
                      </div>
                      {isDone ? (
                        <Pill tone="sage">Stepped up</Pill>
                      ) : isReady ? (
                        <Pill tone="butter">Ready to review</Pill>
                      ) : (
                        <Pill tone="cream">Planned</Pill>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#52625A]">
                      {event.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#23302B]/8">
                      <p className="text-xs text-[#23302B] tabular-nums">
                        Suggested step-up:{" "}
                        <span className="font-medium">+{formatIndianShort(event.coverIncrease)}</span>{" "}
                        <span className="text-[#52625A]">
                          (+{formatINRSymbol(event.premiumIncrease)}/mo illustrative)
                        </span>
                      </p>

                      {!isDone && (
                        <Button
                          variant={isReady ? "primary" : "secondary"}
                          size="sm"
                          onClick={() => setActiveModalEvent(event)}
                        >
                          Review step-up
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Ways to raise your score */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-[24px] bg-[#F4EFE6] border border-[#E4DCCD] p-7">
            <h2 className="font-serif text-2xl font-light text-[#23302B] tracking-[-0.02em]">
              Ways to raise your score
            </h2>
            <p className="mt-1.5 text-sm text-[#52625A]">
              Tick off each task below to see your score respond immediately.
            </p>

            <ul className="mt-6 space-y-3">
              {scoreTasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggleScoreTask(task.id)}
                    aria-pressed={task.completed}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-colors flex items-start gap-3.5 min-h-[76px] cursor-pointer",
                      task.completed
                        ? "bg-[#DCE7DE]/60 border-[#B8CEBD]"
                        : "bg-[#FDFBF8] border-[#E4DCCD] hover:bg-[#FBF8F3]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                        task.completed
                          ? "bg-[#466350] border-[#466350] text-[#FBF8F3]"
                          : "border-[#B9B0A1] bg-transparent"
                      )}
                    >
                      {task.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={cn(
                            "text-[15px] font-medium",
                            task.completed ? "text-[#466350]" : "text-[#23302B]"
                          )}
                        >
                          {task.title}
                        </span>
                        <span className="text-xs font-medium text-[#466350] tabular-nums shrink-0">
                          +{task.points} pts
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#52625A]">
                        {task.detail}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] bg-[#F6E9E4]/75 border border-[#E5C5BB] p-7">
            <h3 className="font-serif text-xl text-[#23302B]">Keep parents in the loop</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52625A]">
              Share a simple Hindi or English view of what is covered, with larger text and no
              noisy charts.
            </p>
            <div className="mt-5">
              <Link
                href="/family"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                Open family view
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Step-up consent modal with before/after comparison */}
      <Modal
        open={Boolean(activeModalEvent)}
        onClose={() => setActiveModalEvent(null)}
        title={activeModalEvent ? `Step up for: ${activeModalEvent.title}` : "Step up cover"}
        description="Illustrative before-and-after comparison. Approve only if the monthly amount feels calm."
      >
        {activeModalEvent && (
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-4">
                <p className="text-xs text-[#52625A]">Before</p>
                <p className="mt-2 font-serif text-2xl text-[#23302B] tabular-nums">
                  {effectiveCurrentCover > 0 ? formatIndianShort(effectiveCurrentCover) : "₹0"}
                </p>
                <p className="mt-1 text-xs text-[#52625A] tabular-nums">
                  {formatINRSymbol(effectiveCurrentPremium)} / month
                </p>
              </div>
              <div className="rounded-2xl bg-[#DCE7DE]/70 border border-[#A9C1AE] p-4">
                <p className="text-xs text-[#466350] font-medium">After step-up</p>
                <p className="mt-2 font-serif text-2xl text-[#23302B] tabular-nums">
                  {formatIndianShort(
                    (policyActive ? effectiveCurrentCover : 2500000) +
                      activeModalEvent.coverIncrease
                  )}
                </p>
                <p className="mt-1 text-xs text-[#23302B] tabular-nums">
                  {formatINRSymbol(
                    (policyActive ? effectiveCurrentPremium : 149) +
                      activeModalEvent.premiumIncrease
                  )}{" "}
                  / month
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#52625A]">
              {activeModalEvent.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  acceptLifeEventStepUp(activeModalEvent.id);
                  setActiveModalEvent(null);
                }}
              >
                Approve step-up
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setActiveModalEvent(null)}
              >
                Not now
              </Button>
            </div>
            <p className="mt-4 text-xs text-[#52625A]">
              Concept prototype: approving updates your local dashboard only. No real policy or
              autopay mandate is modified.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
