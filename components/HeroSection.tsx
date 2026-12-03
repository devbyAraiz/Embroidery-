"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  HERO_SLIDES,
  buildWhatsAppUrl,
} from "@/lib/site-config";

const SLIDE_INTERVAL_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="bg-[#0B1B2B] text-white pt-14 pb-8 lg:pt-18 lg:pb-10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Auto-Rotating 3-Slide Switcher */}
          <div className="lg:col-span-6">
            <div className="min-h-[250px] sm:min-h-[270px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
                    {currentSlide.eyebrow}
                  </p>

                  <h1 className="font-serif text-[2.35rem] sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.06] tracking-[-0.015em] text-white">
                    {currentSlide.headline}
                  </h1>

                  <p className="mt-5 max-w-md text-xs sm:text-sm leading-relaxed text-[#A8B6C8]">
                    {currentSlide.subcopy}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sharp Rectangular CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-[2px] bg-white px-5 py-3 text-xs font-medium text-[#0B1B2B] transition-colors duration-200 hover:bg-[#F1F5F9]"
              >
                Request Bulk Quote
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 bg-transparent px-5 py-3 text-xs font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5"
              >
                WhatsApp Direct
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Sharp White-Framed Machinery Media Box */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-white shadow-2xl">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#112336]">
                <Image
                  src="/images/hero-barudan-floor.jpg"
                  alt="Imported Japanese 20-Head Barudan industrial embroidery machines on factory floor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster="/images/hero-barudan-floor.jpg"
                  onCanPlay={() => setVideoReady(true)}
                  onError={() => setVideoReady(false)}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <source src="/videos/hero-barudan.mp4" type="video/mp4" />
                </video>
              </div>

              <div className="flex items-center justify-between bg-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#475569]">
                <span>Barudan Japan · 20-Head Series</span>
                <span className="text-[#0B1B2B]">
                  0{activeIndex + 1} / 03 · Export Floor
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Slide Indicator & Location Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-[10px] font-medium uppercase tracking-[0.18em]">
          <div
            role="tablist"
            aria-label="Hero headline slides"
            className="flex flex-wrap items-center gap-6"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative pb-1 transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[#64748B] hover:text-[#A8B6C8]"
                  }`}
                >
                  {slide.tabLabel}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[1px] bg-white" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-[#64748B]">
            100% Menswear Only · Lahore / Faisalabad
          </span>
        </div>
      </div>
    </section>
  );
}
