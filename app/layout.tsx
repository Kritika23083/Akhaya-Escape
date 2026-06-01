import type { Metadata } from "next";
import { Noto_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SiteBackground } from "@/components/layout/SiteBackground";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "Akhaya Escapes | Beautiful stays. Verified for real life.",
  description: "Handpicked, verified escapes for weekends, celebrations, spiritual getaways, and slow travel.",
  openGraph: {
    title: "Akhaya Escapes | Beautiful stays. Verified for real life.",
    description: "Handpicked, verified escapes for weekends, celebrations, spiritual getaways, and slow travel.",
    url: "/",
    siteName: "Akhaya Escapes",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhaya Escapes",
    description: "Beautiful stays. Verified for real life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-full flex flex-col font-sans antialiased selection:bg-primary/20 selection:text-primary relative">
        <SiteBackground />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
