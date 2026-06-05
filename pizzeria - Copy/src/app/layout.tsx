import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import "./globals.css";
import CursorFollower from "@/components/ui/CursorFollower";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingProvider from "@/components/providers/LoadingProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

// Handwritten script for Italian flourishes (signatures, taglines).
const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rosso Mille Miglia · Italienische Küche in München seit 1970",
  description:
    "Pizza, Pasta, Fisch & Fleisch vom Lavastein — authentische italienische Küche aus München. Pizzen benannt nach Rennlegenden. Jetzt online bestellen.",
  keywords: ["Pizza", "Italiener München", "Restaurant München", "Lieferung", "Mille Miglia"],
  openGraph: {
    title: "Rosso Mille Miglia",
    description: "Authentische italienische Küche aus München — seit 1970.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${lato.variable} ${dancing.variable}`}>
      <body className="bg-charcoal text-cream antialiased">
        <LoadingProvider>
          <CursorFollower />
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </LoadingProvider>
      </body>
    </html>
  );
}
