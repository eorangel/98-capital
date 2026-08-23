import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "98' Capital | Asset Management & Financial Consulting",
  description:
    "Institutional-grade asset management and financial consulting for entrepreneurs and business owners. Building lasting wealth through disciplined investing and personalized strategy.",
  keywords: [
    "asset management",
    "financial consulting",
    "wealth management",
    "small business",
    "investment advisory",
    "98 capital",
  ],
  openGraph: {
    title: "98' Capital | Asset Management & Financial Consulting",
    description:
      "Accessible, transparent, and data-driven asset management for entrepreneurs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
