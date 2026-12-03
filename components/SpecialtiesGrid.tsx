"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { QuoteCategory } from "@/lib/site-config";

interface SpecialtyCard {
  id: string;
  title: string;
  tag: string;
  categoryValue: QuoteCategory;
  description: string;
  image: string;
  imageAlt: string;
}

const SPECIALTIES: readonly SpecialtyCard[] = [
  {
    id: "kurta",
    title: "Kurta",
    tag: "PLACKETS & COLLARS",
    categoryValue: "Men's Kurta & Plackets",
    description:
      "Precision collar, cuff & placket embroidery on fine cotton and Punjabi cloth.",
    image: "/images/card-kurta.jpg",
    imageAlt:
      "Warm cream Pakistani men's cotton-silk kurta band collar and placket with tonal embroidery",
  },
  {
    id: "sherwani",
    title: "Sherwani",
    tag: "ROYAL MOTIFS",
    categoryValue: "Waistcoat & Sherwani Motifs",
    description:
      "Dense zari, antique bronze & tonal motifs for formal menswear outerwear.",
    image: "/images/card-sherwani.jpg",
    imageAlt:
      "Royal midnight-navy Pakistani menswear sherwani collar and chest with antique gold ornamental embroidery",
  },
  {
    id: "denim",
    title: "Denim",
    tag: "HEAVY PANELS",
    categoryValue: "Denim & Heavy Garment Embroidery",
    description:
      "Reinforced heavy-gauge stitching on raw indigo pockets, jackets & cut panels.",
    image: "/images/card-denim.jpg",
    imageAlt:
      "Heavyweight dark indigo selvedge denim pocket corner with crisp industrial bar-tack and double-row stitching",
  },
  {
    id: "export",
    title: "Export",
    tag: "BULK PRODUCTION",
    categoryValue: "Export-Ready Bulk Production",
    description:
      "AQL 2.5 verified panel consistency for Style Textile, Master Textile & global brands.",
    image: "/images/card-export.jpg",
    imageAlt:
      "Neatly folded oatmeal-beige woven menswear fabric panels with crisp repeating dark geometric embroidery motifs",
  },
];

interface SpecialtiesGridProps {
  onSelectCategory: (category: QuoteCategory) => void;
}

export function SpecialtiesGrid({ onSelectCategory }: SpecialtiesGridProps) {
  const handleSelect = (category: QuoteCategory) => {
    onSelectCategory(category);
    const quoteEl = document.getElementById("quote");
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="specialties"
      className="scroll-mt-20 border-t border-[#E5E7EB] bg-[#F6F7F9] py-20 lg:py-28"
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
              03 · Specialties
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.1] tracking-[-0.015em] text-[#0B1B2B]">
              Embroidery by fabric and finish
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#5A6577]">
            Four specialized menswear tracks calibrated across fine cotton,
            royal silk-velvet, raw denim, and export-scale runs.
          </p>
        </motion.div>

        {/* 2x2 Clean Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {SPECIALTIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="group"
            >
              <button
                type="button"
                onClick={() => handleSelect(item.categoryValue)}
                className="w-full text-left cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E7EB]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#0B1B2B] transition-colors group-hover:text-[#1E3A5F]">
                    {item.title}
                  </h3>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
                    {item.tag}
                  </span>
                </div>

                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5A6577]">
                  {item.description}
                </p>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
