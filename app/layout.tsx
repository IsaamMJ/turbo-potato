import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "OSTAR Group — Engineered Flanges, Fittings & Pipe",
    template: "%s — OSTAR Group",
  },
  description:
    "OSTAR Group manufactures high-pressure flanges and pipe fittings to ANSI, ASME, DIN, BS and JIS standards. ISO, TÜV and CE certified. Forging Oil & Gas, Petrochemical, Marine and Power infrastructure since 1998.",
  keywords: [
    "OSTAR Group",
    "forged flanges",
    "pipe fittings",
    "ANSI B16.5",
    "ASME B16.47",
    "DIN flanges",
    "BS 4504",
    "JIS B2220",
    "butt weld fittings",
    "oil and gas supplier UAE",
    "Dubai flange supplier",
  ],
  authors: [{ name: "OSTAR Group" }],
  openGraph: {
    title: "OSTAR Group — Engineered Flanges, Fittings & Pipe",
    description:
      "High-pressure flanges and fittings to ANSI, ASME, DIN, BS and JIS. ISO, TÜV and CE certified. Dubai sales hub for worldwide industrial buyers.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0B0D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <Header />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
