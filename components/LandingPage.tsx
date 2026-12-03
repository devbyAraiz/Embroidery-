"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { QuoteCategory } from "@/lib/site-config";
import { BulkQuoteSection } from "./BulkQuoteSection";
import { ClientMarquee } from "./ClientMarquee";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { MachineBentoGrid } from "./MachineBentoGrid";
import { Navbar } from "./Navbar";
import { ProductionProcess } from "./ProductionProcess";
import { SpecialtiesGrid } from "./SpecialtiesGrid";

export function LandingPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuoteCategory | "">(
    ""
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#0B1B2B]">
        <Navbar />
        <main>
          <HeroSection />
          <ClientMarquee />
          <MachineBentoGrid />
          <SpecialtiesGrid onSelectCategory={setSelectedCategory} />
          <ProductionProcess />
          <BulkQuoteSection selectedCategory={selectedCategory} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
