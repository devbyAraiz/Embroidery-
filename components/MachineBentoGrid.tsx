"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const STAT_CARDS = [
  {
    eyebrow: "MACHINE CAPACITY",
    specCode: "SPEC · 01",
    metric: "20-Head",
    title: "Synchronized Barudan Japan units",
    description:
      "Parallel stitching across 20 heads for uniform register, zero drift, and high-volume daily output.",
  },
  {
    eyebrow: "QUALITY STANDARD",
    specCode: "SPEC · 02",
    metric: "AQL 2.5",
    title: "Export-grade defect inspection",
    description:
      "Multi-stage checks on thread tension, clean backing trim, placement accuracy, and 100% menswear focus.",
  },
] as const;

export function MachineBentoGrid() {
  return (
    <section
      id="machinery"
      className="scroll-mt-20 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Top Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
              02 · Machinery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.015em] text-[#0B1B2B]">
              Built for the bulk run.
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#5A6577]">
            Industrial capacity and strict export inspection built exclusively
            around imported Japanese 20-Head Barudan infrastructure.
          </p>
        </motion.div>

        {/* Row 1: Two Soft Gray Bordered Stat Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STAT_CARDS.map((card, idx) => (
            <motion.article
              key={card.specCode}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="rounded-[2px] border border-[#E5E7EB] bg-[#F6F7F9] p-7 sm:p-9"
            >
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
                <span>{card.eyebrow}</span>
                <span>{card.specCode}</span>
              </div>

              <div className="mt-6 font-serif text-4xl sm:text-[2.85rem] font-normal leading-none tracking-[-0.015em] text-[#0B1B2B]">
                {card.metric}
              </div>

              <h3 className="mt-5 text-xs font-semibold text-[#0B1B2B]">
                {card.title}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#5A6577]">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Row 2: Two Editorial Photographs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12"
        >
          <div className="relative aspect-[16/8] overflow-hidden bg-[#F6F7F9] md:col-span-7">
            <Image
              src="/images/machinery-hoop.jpg"
              alt="Industrial embroidery needles stitching tonal beige motif inside hoop"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="relative aspect-[16/8] overflow-hidden bg-[#F6F7F9] md:col-span-5 md:aspect-auto md:h-full">
            <Image
              src="/images/machinery-cones.jpg"
              alt="Aligned industrial thread cones in cream, taupe, charcoal, and navy on machine rack"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Bottom Tiny Figure Captions */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
          <span>FIG 01 · SYNCHRONIZED NEEDLE HEADS</span>
          <span>FIG 02 · EXPORT COLORFAST CONES</span>
        </div>
      </div>
    </section>
  );
}
