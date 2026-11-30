import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://7onyx7.vercel.app';

export const viewport: Viewport = {
  themeColor: "#06040b",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Romeo Shamoun | Founder and Software Developer",
  description:
    "I build websites, AI agents, and full-stack applications.",
  openGraph: {
    title: "Romeo Shamoun | Founder and Software Developer",
    description:
      "I build websites, AI agents, and full-stack applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
