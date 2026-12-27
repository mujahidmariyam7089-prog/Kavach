"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  className?: string;
  tone?: "sage" | "blush" | "auto";
}

export function ScoreRing({
  score,
  size = 168,
  strokeWidth = 10,
  label = "Protection score",
  sublabel,
  className,
  tone = "auto",
}: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const reduceMotion = useReducedMotion();
  const [displayScore, setDisplayScore] = useState(reduceMotion ? clamped : 0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    tone === "blush"
      ? "#C98D7E"
      : tone === "sage"
      ? "#5F7E6A"
      : clamped < 45
      ? "#C98D7E"
      : clamped < 70
      ? "#6F8F7A"
      : "#466350";

  const trackColor = clamped < 45 && tone === "auto" ? "#F0DFD9" : "#E3ECE5";

  useEffect(() => {
    if (reduceMotion) {
      setDisplayScore(clamped);
      return;
    }
    const startVal = displayScore;
    const diff = clamped - startVal;
    if (diff === 0) return;

    const duration = 650;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(startVal + diff * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clamped, reduceMotion]);

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${clamped} out of 100`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={reduceMotion ? false : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
        <span
          className="font-serif font-light text-[#23302B] tabular-nums leading-none"
          style={{ fontSize: Math.round(size * 0.28) }}
        >
          {displayScore}
        </span>
        {sublabel ? (
          <span className="mt-1.5 text-[11px] font-medium leading-tight text-[#52625A] max-w-[92px]">
            {sublabel}
          </span>
        ) : (
          <span className="mt-1 text-xs text-[#52625A]">/ 100</span>
        )}
      </div>
    </div>
  );
}
