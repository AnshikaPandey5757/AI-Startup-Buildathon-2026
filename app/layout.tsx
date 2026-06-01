import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | GlowBook Mumbai",
    default: "GlowBook — Mumbai's Premier Beauty Booking Platform",
  },
  description:
    "Discover and instantly book hair, bridal, grooming, spa, and nail services at the best salons across Bandra, Juhu, Andheri, Colaba, Worli and more.",
  keywords:
    "salon booking Mumbai, beauty services Mumbai, hair salon, bridal makeup, spa Mumbai, nail art Mumbai, grooming",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ backgroundColor: "#FAF6F1" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
