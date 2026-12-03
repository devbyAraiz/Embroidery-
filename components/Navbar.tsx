"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  NAV_LINKS,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          aria-label="Scroll to top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B]"
        >
          <BrandMark tone="light" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.02em] text-[#475569] transition-colors duration-200 hover:text-[#0B1B2B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#quote"
            className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#0B1B2B] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#152D45]"
          >
            Request Bulk Quote
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#E5E7EB] bg-white text-[#0B1B2B] transition-colors hover:bg-[#F6F7F9] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
            className="overflow-hidden border-t border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="flex items-center justify-between border-b border-[#F1F5F9] py-3 text-sm font-medium text-[#0B1B2B] transition-colors hover:text-[#475569]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                </a>
              ))}

              <div className="mt-4 flex flex-col gap-2.5 pt-2">
                <a
                  href="#quote"
                  onClick={closeMobile}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-[#0B1B2B] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#152D45]"
                >
                  Request Bulk Quote
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-[#E5E7EB] bg-white px-5 py-3 text-xs font-medium text-[#0B1B2B] transition-colors hover:bg-[#F6F7F9]"
                >
                  WhatsApp Direct
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
