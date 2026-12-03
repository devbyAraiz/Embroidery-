"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import {
  DEFAULT_WHATSAPP_MESSAGE,
  QUOTE_CATEGORIES,
  type QuoteCategory,
  buildWhatsAppUrl,
} from "@/lib/site-config";

interface BulkQuoteSectionProps {
  selectedCategory?: QuoteCategory | "";
}

interface FormState {
  company: string;
  name: string;
  category: string;
  quantity: string;
  notes: string;
}

interface FormErrors {
  company?: string;
  name?: string;
  category?: string;
  quantity?: string;
}

const TRUST_ROWS = [
  "20-head synchronized Japanese Barudan machinery",
  "24–48 hour physical swatch sampling turnaround",
  "Dedicated production desk for Lahore, Faisalabad & export units",
] as const;

export function BulkQuoteSection({
  selectedCategory = "",
}: BulkQuoteSectionProps) {
  const [form, setForm] = useState<FormState>({
    company: "",
    name: "",
    category: selectedCategory || "",
    quantity: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      setForm((prev) => ({ ...prev, category: selectedCategory }));
      setErrors((prev) => ({ ...prev, category: undefined }));
    }
  }, [selectedCategory]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.company.trim()) {
      nextErrors.company = "Please enter your company or brand name.";
    }
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!form.category.trim()) {
      nextErrors.category = "Please select a product category.";
    }
    const qtyTrimmed = form.quantity.trim();
    const qtyNum = Number(qtyTrimmed.replace(/,/g, ""));
    if (!qtyTrimmed || Number.isNaN(qtyNum) || qtyNum <= 0) {
      nextErrors.quantity = "Please enter a valid positive piece count.";
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      "*B2B BULK EMBROIDERY QUOTE INQUIRY*",
      `Company / Brand: ${form.company.trim()}`,
      `Name: ${form.name.trim()}`,
      `Category: ${form.category.trim()}`,
      `Estimated Quantity: ${form.quantity.trim()} pieces`,
      `Notes: ${form.notes.trim() || "None specified"}`,
    ];

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBaseClass =
    "w-full rounded-[2px] border bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-1";

  return (
    <section
      id="quote"
      className="scroll-mt-20 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading, Description, Hairline Trust List, Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="lg:col-span-5"
          >
            <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
              05 · Commercial Desk
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.015em] text-[#0B1B2B]">
              Request a bulk quote
            </h2>
            <p className="mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-[#5A6577]">
              Share your garment category, fabric, and estimated quantity. Our
              Barudan production planners will respond promptly with head
              capacity and stitch rate pricing.
            </p>

            {/* Hairline-Divided Trust Rows */}
            <ul className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {TRUST_ROWS.map((row) => (
                <li
                  key={row}
                  className="flex items-center gap-3 py-3.5 text-xs text-[#475569]"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#0B1B2B]"
                    aria-hidden="true"
                  />
                  <span>{row}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#DCE1E8] bg-white px-4 py-2.5 text-xs font-medium text-[#0B1B2B] transition-colors hover:border-[#0B1B2B] hover:bg-[#F6F7F9]"
              >
                Direct via WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Light Gray Production Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2px] border border-[#E5E7EB] bg-[#F6F7F9] p-7 sm:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                <h3 className="font-serif text-2xl font-normal text-[#0B1B2B]">
                  Production inquiry
                </h3>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
                  B2B Bulk Only
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Company / Brand */}
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="mb-1.5 block text-[11px] font-medium text-[#0B1B2B]"
                    >
                      Company / Brand <span className="text-[#64748B]">*</span>
                    </label>
                    <input
                      id="quote-company"
                      name="company"
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) =>
                        handleFieldChange("company", e.target.value)
                      }
                      placeholder="e.g. Style Textile / Menswear Brand"
                      aria-invalid={Boolean(errors.company)}
                      className={`${inputBaseClass} ${
                        errors.company
                          ? "border-rose-600 focus:border-rose-600 focus:ring-rose-500/30"
                          : "border-[#DCE1E8] focus:border-[#0B1B2B] focus:ring-[#0B1B2B]/20"
                      }`}
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-600">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Your Name */}
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="mb-1.5 block text-[11px] font-medium text-[#0B1B2B]"
                    >
                      Your Name <span className="text-[#64748B]">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      aria-invalid={Boolean(errors.name)}
                      className={`${inputBaseClass} ${
                        errors.name
                          ? "border-rose-600 focus:border-rose-600 focus:ring-rose-500/30"
                          : "border-[#DCE1E8] focus:border-[#0B1B2B] focus:ring-[#0B1B2B]/20"
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Product Category */}
                  <div>
                    <label
                      htmlFor="quote-category"
                      className="mb-1.5 block text-[11px] font-medium text-[#0B1B2B]"
                    >
                      Product Category <span className="text-[#64748B]">*</span>
                    </label>
                    <select
                      id="quote-category"
                      name="category"
                      required
                      value={form.category}
                      onChange={(e) =>
                        handleFieldChange("category", e.target.value)
                      }
                      aria-invalid={Boolean(errors.category)}
                      className={`${inputBaseClass} ${
                        !form.category ? "text-[#94A3B8]" : "text-[#0B1B2B]"
                      } ${
                        errors.category
                          ? "border-rose-600 focus:border-rose-600 focus:ring-rose-500/30"
                          : "border-[#DCE1E8] focus:border-[#0B1B2B] focus:ring-[#0B1B2B]/20"
                      }`}
                    >
                      <option value="" disabled>
                        Select category
                      </option>
                      {QUOTE_CATEGORIES.map((category) => (
                        <option
                          key={category}
                          value={category}
                          className="text-[#0B1B2B]"
                        >
                          {category}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-600">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  {/* Estimated Quantity */}
                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="mb-1.5 block text-[11px] font-medium text-[#0B1B2B]"
                    >
                      Estimated Quantity{" "}
                      <span className="text-[#64748B]">*</span>
                    </label>
                    <input
                      id="quote-quantity"
                      name="quantity"
                      type="number"
                      min={1}
                      required
                      value={form.quantity}
                      onChange={(e) =>
                        handleFieldChange("quantity", e.target.value)
                      }
                      placeholder="e.g. 2,500 pcs"
                      aria-invalid={Boolean(errors.quantity)}
                      className={`${inputBaseClass} ${
                        errors.quantity
                          ? "border-rose-600 focus:border-rose-600 focus:ring-rose-500/30"
                          : "border-[#DCE1E8] focus:border-[#0B1B2B] focus:ring-[#0B1B2B]/20"
                      }`}
                    />
                    {errors.quantity && (
                      <p role="alert" className="mt-1 text-[11px] text-rose-600">
                        {errors.quantity}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Notes */}
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="mb-1.5 block text-[11px] font-medium text-[#0B1B2B]"
                  >
                    Project Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => handleFieldChange("notes", e.target.value)}
                    placeholder="Fabric type, stitch count, placement, sampling window..."
                    className={`${inputBaseClass} resize-y border-[#DCE1E8] focus:border-[#0B1B2B] focus:ring-[#0B1B2B]/20`}
                  />
                </div>

                {/* Bottom Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#0B1B2B] px-6 py-3 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#152D45] cursor-pointer"
                  >
                    Request Bulk Quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                    Opens WhatsApp inquiry
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-3 rounded-[2px] border border-[#DCE1E8] bg-white p-4 text-xs text-[#0B1B2B]"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1B2B]"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="font-medium">
                          Your pre-filled WhatsApp quote message is ready.
                        </p>
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#0B1B2B] underline underline-offset-4 hover:text-[#152D45]"
                        >
                          Open WhatsApp Inquiry
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
