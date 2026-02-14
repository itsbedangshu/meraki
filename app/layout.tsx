import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif_JP, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SakuraCanvas from "@/components/SakuraCanvas";
import CustomCursor from "@/components/CustomCursor";
import ScrollToTop from "@/components/ScrollToTop";
import PageLoader from "@/components/PageLoader";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const notoSerifJp = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Beaded Meraki | Handcrafted with Soul, Worn with Magic",
  description: "Experience the magic of handcrafted jewellery inspired by Studio Ghibli aesthetics. Unique, emotional, and dreamy pieces for your soul.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${notoSerifJp.variable} ${cormorantGaramond.variable} antialiased bg-[#FFF8F0] text-[#2E2E2E]`}
      >
        <PageLoader />
        <CustomCursor />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
