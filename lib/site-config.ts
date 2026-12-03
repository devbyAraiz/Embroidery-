export const SITE_CONFIG = {
  // Factory brand placeholder — update with your official factory name
  brandName: "Al-Noor Embroidery",
  brandTagline: "20-HEAD BARUDAN · PAKISTAN",
  // Digits-only international WhatsApp number placeholder (without + or spaces)
  whatsappNumber: "923001234567",
  phoneDisplay: "+92 300 123 4567",
  email: "export@alnoor-embroidery.pk",
  location: "Lahore / Faisalabad Desk",
  locationSub: "Industrial Export Zone · Sampling, swatch dispatch & bulk inquiry.",
  hours: "Mon – Sat · 24-Hour Bulk Shift Operations",
} as const;

export const NAV_LINKS = [
  { label: "Machinery", href: "#machinery" },
  { label: "Specialties", href: "#specialties" },
  { label: "Process", href: "#process" },
  { label: "Clients", href: "#clients" },
] as const;

export interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "bulk-export",
    tabLabel: "01 EXPORT BULK",
    eyebrow: "01 · PRODUCTION FLOOR · PAKISTAN",
    headline:
      "Bulk Export-Quality Stitching for Leading Pakistani Menswear Brands",
    subcopy:
      "Specialized in precision needlecraft for Pakistani menswear labels — engineered on Japanese Barudan 20-head systems with calibrated stitch registration for export apparel.",
  },
  {
    id: "barudan-machinery",
    tabLabel: "02 BARUDAN 20-HEAD",
    eyebrow: "02 · JAPANESE BARUDAN FLEET · PAKISTAN",
    headline:
      "20-Head Barudan Japan Machinery — Precision Embroidery for Men's Traditional Wear",
    subcopy:
      "Synchronized Japanese industrial needlecraft engineered exclusively for Pakistani men's fashion houses, denim makers, and export garment units.",
  },
  {
    id: "art-of-needle",
    tabLabel: "03 MENSWEAR CRAFT",
    eyebrow: "03 · MENSWEAR SPECIALIST · PAKISTAN",
    headline:
      "The Art of Needle & Thread — Dedicated to Men's Kurta, Waistcoat & Sherwani",
    subcopy:
      "Calibrated metallic, silk, and tonal stitch registration across plackets, royal motifs, Punjabi cloth, and structured collars.",
  },
] as const;

export const CLIENT_MARQUEE_ITEMS = [
  "Style Textile",
  "Master Textile",
  "Export Houses",
  "Denim Makers",
  "Leading Menswear Brands",
] as const;

export const QUOTE_CATEGORIES = [
  "Men's Kurta & Plackets",
  "Waistcoat & Sherwani Motifs",
  "Punjabi Cloth Embroidery",
  "Denim & Heavy Garment Embroidery",
  "Export-Ready Bulk Production",
] as const;

export type QuoteCategory = (typeof QUOTE_CATEGORIES)[number];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Assalam-o-Alaikum, we are interested in bulk menswear embroidery production on your 20-Head Barudan Japan machines. Please share capacity and rate details.";
