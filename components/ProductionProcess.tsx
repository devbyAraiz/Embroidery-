"use client";

import React from "react";
import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    step: "STEP 01",
    title: "Digitizing",
    description:
      "In-house menswear CAD digitizers convert your artwork into balanced stitch files tuned for GSM, pull compensation, and tension.",
  },
  {
    step: "STEP 02",
    title: "Sample",
    description:
      "We execute rapid strike-offs on your exact fabric swatch (kurta, sherwani, or denim) for density and colorway approval.",
  },
  {
    step: "STEP 03",
    title: "20-Head Run",
    description:
      "Once approved, designs lock onto synchronized 20-Head Japanese Barudan machines operating 24-hour commercial shifts.",
  },
  {
    step: "STEP 04",
    title: "QC & Dispatch",
    description:
      "Every lot passes AQL 2.5 inspection, clean stabilizer trimming, and bundle-numbered packing ready for stitching or export.",
  },
] as const;

export function ProductionProcess() {
  return (
    <section
      id="process"
      className="scroll-mt-20 bg-[#1C2127] text-white py-20 lg:py-24"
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
              04 · Production Pipeline
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.015em] text-white">
              From artwork to dispatch
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
            Predictable four-step commercial manufacturing workflow from initial
            DST punch file to sealed export cartons.
          </p>
        </motion.div>

        {/* 4 Clean Editorial Columns */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="flex flex-col"
            >
              <div className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
                <span className="h-1.5 w-1.5 bg-white" aria-hidden="true" />
                <span>{item.step}</span>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-serif text-2xl font-normal text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
