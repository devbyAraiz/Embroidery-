import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Al-Noor Embroidery | 20-Head Barudan Japan Menswear Embroidery Factory",
  description:
    "Exclusive B2B menswear industrial embroidery facility in Pakistan powered by imported Japanese 20-Head Barudan machinery. Export-quality bulk production for Men's Kurta, Waistcoat, Royal Sherwani, Punjabi cloth, and Denim garment panels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFFFF] text-[#0B1B2B] font-sans antialiased selection:bg-[#0B1B2B] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
