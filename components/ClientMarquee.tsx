"use client";

import React from "react";
import { CLIENT_MARQUEE_ITEMS } from "@/lib/site-config";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-12 sm:gap-16 pr-12 sm:pr-16"
      aria-hidden={hidden}
    >
      {CLIENT_MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="whitespace-nowrap font-serif text-xl sm:text-2xl font-normal tracking-[-0.01em] text-[#0B1B2B]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function ClientMarquee() {
  return (
    <section
      id="clients"
      aria-label="Trusted B2B Textile and Menswear Partners"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-6 sm:py-7"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:gap-10 lg:px-8">
        <div className="shrink-0">
          <p className="text-[10px] font-medium uppercase leading-tight tracking-[0.18em] text-[#94A3B8]">
            Trusted By
            <br />
            Leading Partners
          </p>
        </div>

        <div className="marquee-wrapper relative flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
          />

          <div className="animate-marquee">
            <MarqueeTrack />
            <MarqueeTrack hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
