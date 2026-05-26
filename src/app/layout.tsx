import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DubaiNest — Rooms, Bed Spaces & Partitions in Dubai Marina",
  description:
    "Find verified bed spaces, partition rooms, and full rooms in Dubai Marina, JBR & JLT. No broker fees. Direct owner contact. Flexible monthly terms. Ideal for bachelors, couples & expats.",
  keywords: "bed space dubai marina, partition room dubai, bachelor room dubai, rent room dubai, expat housing dubai",
  openGraph: {
    title: "DubaiNest — Find Your Perfect Room in Dubai",
    description: "Verified rooms & bed spaces in Dubai Marina. No broker fees. WhatsApp-first contact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
