"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, PhoneCall } from "lucide-react";
import { useKavach } from "@/lib/kavach-store";
import { FAMILY_COPY, type FamilyLang } from "@/lib/i18n";
import { formatIndianShort, formatINRSymbol } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { ScoreRing } from "@/components/ui/score-ring";
import { FadeRise } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

export default function FamilyViewPage() {
  const [lang, setLang] = useState<FamilyLang>("en");
  const [noteSent, setNoteSent] = useState(false);
  const { inputs, policyActive, activeCoverAmount, activeMonthlyPremium, metrics } = useKavach();

  const copy = FAMILY_COPY[lang];
  const rawName = inputs.name?.trim();
  const displayName =
    lang === "hi"
      ? !rawName || rawName.toLowerCase() === "aarav"
        ? "आरव"
        : rawName
      : rawName || "Aarav";

  return (
    <div className="mx-auto max-w-[1040px] px-5 sm:px-8 py-10 sm:py-14">
      {/* Top bar with back link and Hindi / English toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/grow"
          className="inline-flex items-center gap-1.5 text-[15px] text-[#52625A] hover:text-[#23302B] min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.backLink}
        </Link>

        <div
          className="inline-flex items-center rounded-full border border-[#E4DCCD] bg-[#F4EFE6] p-1"
          role="group"
          aria-label={copy.toggleLabel}
        >
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "min-h-[40px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer",
              lang === "en" ? "bg-[#FDFBF8] text-[#23302B] shadow-[0_2px_8px_rgba(35,48,43,0.06)]" : "text-[#52625A] hover:text-[#23302B]"
            )}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("hi")}
            className={cn(
              "min-h-[40px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer",
              lang === "hi" ? "bg-[#FDFBF8] text-[#23302B] shadow-[0_2px_8px_rgba(35,48,43,0.06)]" : "text-[#52625A] hover:text-[#23302B]"
            )}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Larger-text warm editorial header */}
      <FadeRise>
        <div className="mt-8 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] overflow-hidden shadow-[0_4px_16px_rgba(35,48,43,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-7 p-8 sm:p-11">
              <Pill tone={policyActive ? "sage" : "butter"}>
                {policyActive ? copy.statusActive : copy.statusPending}
              </Pill>
              <h1 className="mt-4 font-serif font-light text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.02em] text-[#23302B]">
                {copy.title}
              </h1>
              <p className="mt-4 text-[18px] leading-[1.7] text-[#52625A]">
                {copy.subtitle}
              </p>
            </div>
            <div className="md:col-span-5 h-full">
              <Image
                src="/images/balcony-home.webp"
                alt="Gouache illustration of two warm ceramic mugs of tea on a calm sunlit Indian apartment balcony at dusk"
                width={960}
                height={720}
                className="w-full h-full object-cover min-h-[240px]"
              />
            </div>
          </div>
        </div>
      </FadeRise>

      {/* Main parent summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 rounded-[24px] bg-[#DCE7DE]/55 border border-[#B8CEBD] p-8 flex flex-col items-center justify-center text-center">
          <ScoreRing
            score={metrics.protectionScore}
            size={168}
            strokeWidth={11}
            label={copy.scoreHeading}
            sublabel={copy.scoreOutOf}
          />
          <h2 className="mt-5 font-serif text-2xl text-[#23302B]">{copy.scoreHeading}</h2>
        </div>

        <div className="md:col-span-7 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-8 sm:p-9">
          <h2 className="font-serif text-2xl sm:text-[26px] text-[#23302B]">
            {copy.summaryTitle}
          </h2>
          <p className="mt-3 text-[18px] leading-[1.72] text-[#52625A]">
            <strong className="font-medium text-[#23302B]">{displayName}</strong>{" "}
            {policyActive ? copy.summaryBody : copy.summaryBodyPending}
          </p>

          <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-5">
              <dt className="text-sm text-[#52625A]">{copy.coverLabel}</dt>
              <dd className="mt-2 font-serif text-3xl text-[#23302B] tabular-nums">
                {policyActive
                  ? formatIndianShort(activeCoverAmount, lang)
                  : lang === "hi"
                  ? "₹25 लाख"
                  : "₹25 lakh"}
              </dd>
            </div>
            <div className="rounded-2xl bg-[#F4EFE6] border border-[#E4DCCD] p-5">
              <dt className="text-sm text-[#52625A]">{copy.monthlyLabel}</dt>
              <dd className="mt-2 font-serif text-3xl text-[#23302B] tabular-nums">
                {policyActive ? formatINRSymbol(activeMonthlyPremium) : "₹149"}
              </dd>
            </div>
            <div className="rounded-2xl bg-[#E8EFF4]/75 border border-[#C2D4E1] p-5">
              <dt className="text-sm text-[#52625A]">{copy.nomineeLabel}</dt>
              <dd className="mt-2 text-lg font-medium text-[#23302B]">{copy.nomineeValue}</dd>
            </div>
            <div className="rounded-2xl bg-[#F6E9E4]/75 border border-[#E5C5BB] p-5">
              <dt className="text-sm text-[#52625A]">{copy.runwayLabel}</dt>
              <dd className="mt-2 font-serif text-3xl text-[#23302B] tabular-nums">
                {metrics.monthsWithBuffer} {copy.runwayUnit}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Three calm notes + callback request */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 rounded-[24px] bg-[#F4EFE6] border border-[#E4DCCD] p-8">
          <h2 className="font-serif text-2xl text-[#23302B]">{copy.reassuranceTitle}</h2>
          <ul className="mt-5 space-y-4">
            {copy.reassurancePoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[17px] leading-[1.6] text-[#23302B]">
                <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE7DE] text-[#466350]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 rounded-[24px] bg-[#FDFBF8] border border-[#E4DCCD] p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-2xl text-[#23302B]">{copy.contactTitle}</h2>
            <p className="mt-3 text-[17px] leading-[1.65] text-[#52625A]">
              {copy.contactBody}
            </p>
          </div>
          <div className="mt-6">
            {noteSent ? (
              <div className="rounded-2xl bg-[#DCE7DE]/65 border border-[#B8CEBD] p-4 text-[15px] text-[#23302B] flex items-start gap-2.5">
                <Check className="h-5 w-5 text-[#466350] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{copy.callMockDone}</span>
              </div>
            ) : (
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setNoteSent(true)}
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                {copy.callMockBtn}
              </Button>
            )}
          </div>
        </div>
      </div>

      <p className="mt-8 text-sm text-[#52625A]">{copy.disclaimer}</p>
    </div>
  );
}
