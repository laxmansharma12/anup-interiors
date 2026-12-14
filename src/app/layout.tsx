import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Anup Interiors — Design · Build · Furnish",
  description:
    "Bespoke residential interiors, modular kitchens, wardrobes, and turnkey home execution across Bengaluru, Mysuru, Hyderabad, Chennai, and Pune.",
  icons: {
    icon: "/images/anup-logo-icon-only.png",
    shortcut: "/images/anup-logo-icon-only.png",
    apple: "/images/anup-logo-icon-only.png",
  },
  keywords: [
    "Anup Interiors",
    "Modular Kitchen",
    "Wardrobe Design",
    "Interior Designers Bengaluru",
    "Custom Home Interiors",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-navy antialiased selection:bg-gold/20 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
