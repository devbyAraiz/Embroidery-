import React from "react";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  NAV_LINKS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1B2B] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-block focus:outline-none"
            >
              <BrandMark tone="dark" compact />
            </a>
            <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
              Dedicated exclusively to bulk menswear embroidery on imported
              Japanese 20-Head Barudan systems.
            </p>
          </div>

          {/* Center Index Column */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#64748B]">
              Index
            </h3>
            <ul className="space-y-2.5 text-xs text-[#A8B6C8]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  className="transition-colors hover:text-white"
                >
                  Bulk Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Right Trade Desk Column */}
          <div className="md:col-span-4">
            <h3 className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#64748B]">
              Trade Desk · Pakistan
            </h3>
            <p className="font-serif text-xl font-normal text-white">
              {SITE_CONFIG.location}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              {SITE_CONFIG.locationSub}
            </p>
            <div className="mt-4 flex flex-col gap-1 text-xs text-[#A8B6C8]">
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {SITE_CONFIG.phoneDisplay} (WhatsApp)
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="transition-colors hover:text-white"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline Bar */}
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-7 text-[10px] font-medium uppercase tracking-[0.18em] text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} {SITE_CONFIG.brandName}</p>
          <p>Barudan Japan · Menswear Export Unit</p>
        </div>
      </div>
    </footer>
  );
}
