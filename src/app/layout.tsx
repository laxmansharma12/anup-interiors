import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "500 700",
  display: "swap",
  variable: "--font-cormorant",
});

const avenir = localFont({
  src: [
    { path: "./fonts/AvenirNextLTPro-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/AvenirNextLTPro-It.otf", weight: "400", style: "italic" },
    { path: "./fonts/AvenirNextLTPro-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/AvenirNextLTPro-Demi.otf", weight: "600", style: "normal" },
    { path: "./fonts/AvenirNextLTPro-Bold.otf", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-avenir",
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
    <html lang="en" className={`${cormorant.variable} ${avenir.variable}`}>
      <body className="min-h-screen bg-ivory text-navy antialiased selection:bg-gold/20 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
