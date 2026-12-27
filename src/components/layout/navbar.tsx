"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/family", label: "For families" },
  { href: "/#faq", label: "FAQ" },
  { href: "/pilot", label: "Pilot plan" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF8F3]/95 border-b border-[#E4DCCD]/80">
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 text-[#23302B] group"
          onClick={() => setOpen(false)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2.5L4.5 5.8V11.2C4.5 16.2 7.7 20.1 12 21.5C16.3 20.1 19.5 16.2 19.5 11.2V5.8L12 2.5Z"
              fill="#DCE7DE"
              stroke="#466350"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 8.2C10.5 9.8 10 11.5 10.6 13.4C11.1 14.8 12 15.6 12 15.6C12 15.6 12.9 14.8 13.4 13.4C14 11.5 13.5 9.8 12 8.2Z"
              fill="#6F8F7A"
            />
          </svg>
          <span className="font-serif text-[22px] font-normal tracking-[-0.025em] leading-none">
            Kavach
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== "/#how-it-works" &&
              link.href !== "/#faq" &&
              pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[15px] min-h-[44px] inline-flex items-center transition-colors",
                  isActive
                    ? "text-[#23302B] font-medium underline underline-offset-8 decoration-[#6F8F7A] decoration-2"
                    : "text-[#52625A] hover:text-[#23302B]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {pathname !== "/" && pathname !== "/simulate" && (
            <Link
              href="/grow"
              className="text-sm font-medium text-[#52625A] hover:text-[#23302B] min-h-[44px] inline-flex items-center px-2"
            >
              Dashboard
            </Link>
          )}
          <Link
            href="/simulate"
            className={buttonVariants({ variant: "primary", size: "sm", className: "px-5" })}
          >
            Check my gap
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-[#E4DCCD] text-[#23302B] hover:bg-[#F4EFE6] cursor-pointer"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E4DCCD] bg-[#FBF8F3] px-5 pb-6 pt-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center rounded-xl px-3 text-base text-[#23302B] hover:bg-[#F4EFE6]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/grow"
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center rounded-xl px-3 text-base text-[#23302B] hover:bg-[#F4EFE6]"
            >
              Grow dashboard
            </Link>
            <div className="pt-3">
              <Link
                href="/simulate"
                onClick={() => setOpen(false)}
                className={buttonVariants({ variant: "primary", size: "lg", className: "w-full" })}
              >
                Check my gap
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
