import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SainikPath — India's Defence Mentorship Platform",
    template: "%s | SainikPath",
  },
  description:
    "Real mentorship from those who've cleared the SSB — recommended candidates, veterans, and academy alumni. India's first community-driven defence preparation platform.",
  keywords: ["SSB", "SSB preparation", "SSB mentorship", "Indian Army", "defence", "AFSB", "NSB", "NDA", "CDS"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SainikPath",
    title: "SainikPath — Find Your Guide. Serve Your Nation.",
    description:
      "Real mentorship from those who've cleared the SSB — recommended candidates, veterans, and academy alumni.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SainikPath — Find Your Guide. Serve Your Nation.",
    description: "Real mentorship from those who've cleared the SSB.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased" style={{ backgroundColor: '#F5F2EC', color: '#1B3A6B' }}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
