import type { Metadata } from "next";
import { Inter, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

// Primary UI font via Google Fonts (replaces orphaned public/fonts/Inter-Bold.*)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",   // ← paint with system font immediately; swap when loaded
  preload: true,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  preload: false,    // secondary font; not on critical path
});

export const metadata: Metadata = {
  title: "OPEXN-Online exhibition hosting platform",
  description: "Shift Exhibition's Online",
  icons: [
    {
      url: "icon_opexn.png",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts origin so the font requests start ASAP */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
