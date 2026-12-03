import React from "react";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandMarkProps {
  tone?: "light" | "dark";
  compact?: boolean;
}

export function BrandMark({
  tone = "light",
  compact = false,
}: BrandMarkProps) {
  const isDarkSurface = tone === "dark";

  return (
    <div className="inline-flex flex-col leading-none select-none">
      <span
        className={`font-serif text-xl sm:text-[1.35rem] font-medium tracking-[-0.01em] ${
          isDarkSurface ? "text-white" : "text-[#0B1B2B]"
        }`}
      >
        {SITE_CONFIG.brandName}
      </span>
      {!compact && (
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.2em] ${
            isDarkSurface ? "text-[#94A3B8]" : "text-[#64748B]"
          }`}
        >
          {SITE_CONFIG.brandTagline}
        </span>
      )}
    </div>
  );
}
