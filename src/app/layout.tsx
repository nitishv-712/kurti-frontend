import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Kurti Pajama — Joyful Pop Ethnic Wear",
    template: "%s | Kurti Pajama",
  },
  description:
    "Discover vibrant Indian ethnic fashion at Kurti Pajama. Shop fun, colorful kurtis, pajamas, and matching sets. Free shipping on orders above ₹1500.",
  keywords: [
    "kurti", "pajama", "Indian ethnic fashion", "kurta sets",
    "matching sets", "festive wear", "ethnic wear online",
    "colorful kurtis", "women ethnic fashion", "Indian clothing",
    "vibrant ethnic wear", "joyful pop",
  ],
  authors: [{ name: "Kurti Pajama" }],
  creator: "Kurti Pajama",
  publisher: "Kurti Pajama",
  metadataBase: new URL("https://kurtipajama.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kurtipajama.com",
    siteName: "Kurti Pajama",
    title: "Kurti Pajama — Joyful Pop Ethnic Wear",
    description:
      "Discover vibrant Indian ethnic fashion. Colorful kurtis, pajamas, and matching sets in joyful pop style.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Kurti Pajama — Joyful Pop Ethnic Wear" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kurti Pajama — Joyful Pop Ethnic Wear",
    description: "Discover vibrant Indian ethnic fashion. Colorful kurtis, pajamas, and matching sets.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-full flex flex-col text-[#2e1a28]"
        style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#fef7ff" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#2e1a28",
              color: "#fef7ff",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              borderRadius: "9999px",
              padding: "12px 20px",
              letterSpacing: "0.02em",
              boxShadow: "0 4px 16px rgba(224,64,160,0.3)",
            },
            success: {
              iconTheme: { primary: "#e040a0", secondary: "#fef7ff" },
            },
          }}
        />
      </body>
    </html>
  );
}
