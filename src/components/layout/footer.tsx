import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E4DCCD] bg-[#F4EFE6] mt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#23302B]">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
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
              <span className="font-serif text-xl tracking-[-0.02em]">Kavach</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#52625A]">
              A calm life-stage protection concept built for young Indians moving from campus to
              their first paycheck and family responsibilities.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#23302B]">Prototype screens</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52625A]">
              <li>
                <Link href="/simulate" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Gap simulator
                </Link>
              </li>
              <li>
                <Link href="/cover" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Starter cover tiers
                </Link>
              </li>
              <li>
                <Link href="/grow" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Grow dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#23302B]">Shared views &amp; plan</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52625A]">
              <li>
                <Link href="/family" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Family view (English / हिन्दी)
                </Link>
              </li>
              <li>
                <Link href="/pilot" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Pilot and impact plan
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#23302B] inline-flex items-center min-h-[36px]">
                  Common questions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E4DCCD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13px] leading-relaxed text-[#52625A] max-w-2xl">
            Concept prototype. Figures are illustrative. Insurance is subject to terms and IRDAI
            regulations. Built for the IdeationX business challenge and not a live product offer.
          </p>
          <p className="text-[13px] text-[#52625A] shrink-0">
            Kavach · IdeationX Prototype
          </p>
        </div>
      </div>
    </footer>
  );
}
