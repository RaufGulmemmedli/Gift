import type { Metadata } from "next";
import { Jost, Cormorant_Garamond, Caveat, Manrope } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-travel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LoveGift.az - Sevdikləriniz üçün Rəqəmsal Hədiyyə",
  description:
    "Sevdikləriniz üçün fərdiləşdirilmiş hədiyyə veb-səhifəsi yaradın. Foto, video, musiqi və xatirələri bir yerdə pRaufşın.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="az"
      className={`${jost.variable} ${cormorant.variable} ${caveat.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
