import * as React from "react";
import { cn } from "@/lib/utils";

type PillTone = "butter" | "sage" | "blush" | "blue" | "cream";

export function Pill({
  children,
  tone = "cream",
  className,
}: {
  children: React.ReactNode;
  tone?: PillTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-[0.01em] border",
        tone === "butter" && "bg-[#F8F1DA] border-[#E8D7A1] text-[#23302B]",
        tone === "sage" && "bg-[#DCE7DE] border-[#B8CEBD] text-[#23302B]",
        tone === "blush" && "bg-[#F6E9E4] border-[#E5C5BB] text-[#23302B]",
        tone === "blue" && "bg-[#E8EFF4] border-[#C2D4E1] text-[#23302B]",
        tone === "cream" && "bg-[#F4EFE6] border-[#E4DCCD] text-[#52625A]",
        className
      )}
    >
      {children}
    </span>
  );
}
