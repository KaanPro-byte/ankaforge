import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { Navbar } from "@/components/layout/Navbar";

// ─── FONTLAR ──────────────────────────────────────────────────────────────
// Inter: Ana font — modern, temiz, Apple hissiyatı
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Geist Mono: Kod blokları, monospace vurgular
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

// ─── METADATA (VİRAL SEO & OG) ───────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://ankaforge.com"),
  // ─ Temel Başlık & Açıklama ─
  title: {
    default: "AnkaForge | Yapay Zeka Destekli Premium Tasarımlar",
    template: "%s | AnkaForge",
  },
  description:
    "Sadece birkaç kelimeyle eşsiz yapay zeka sanat eserleri yaratın ve yüksek kaliteli tişörtlere bastırın. Tasarım yeteneği gereksiz — AI sizin için çizer.",
  keywords: [
    "yapay zeka tişört",
    "AI sanat",
    "kişiye özel tişört",
    "print on demand",
    "AI tasarım",
    "cyberpunk sanat",
    "evcil hayvan portresi",
    "gaming tişört",
    "custom t-shirt",
    "AI art generator",
    "personalized gifts",
    "AnkaForge",
  ],
  authors: [{ name: "AnkaForge", url: "https://ankaforge.com" }],
  creator: "AnkaForge",
  publisher: "AnkaForge",
  generator: "Next.js",
  applicationName: "AnkaForge",
  referrer: "origin-when-cross-origin",
  category: "E-commerce",

  // ─ OpenGraph (Facebook, LinkedIn, WhatsApp) ─
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    url: "https://ankaforge.com",
    siteName: "AnkaForge",
    title: "AnkaForge | Yapay Zeka ile Premium Tişört Tasarla",
    description:
      "Birkaç kelime yaz, yapay zeka senin için eşsiz sanat eseri yaratsın. Premium tişörtlere bastır, kapına gelsin.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AnkaForge — Yapay Zeka Destekli Premium Tasarımlar",
        type: "image/png",
      },
    ],
  },

  // ─ Twitter Card ─
  twitter: {
    card: "summary_large_image",
    site: "@ankaforge",
    creator: "@ankaforge",
    title: "AnkaForge — AI ile Tişört Tasarla 🎨",
    description:
      "Hayal et. Forge'la. Giyin. Yapay zeka sanat eserlerini premium tişörtlere dönüştür.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AnkaForge AI Art Platform",
      },
    ],
  },

  // ─ Robots & Indexing ─
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ─ Verification & Icons ─
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",

  // ─ Alternatif URL'ler ─
  alternates: {
    canonical: "https://ankaforge.com",
    languages: {
      "tr-TR": "https://ankaforge.com",
      "en-US": "https://ankaforge.com/en",
    },
  },

  // ─ Diğer Meta Etiketler ─
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

// ─── ROOT LAYOUT ──────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans bg-abyss text-ghost-light antialiased`}
      >
        {/* Navigasyon — Glassmorphic, scroll-aware */}
        <Navbar />

        {/* Ana İçerik */}
        <main className="relative min-h-screen">
          {children}
        </main>

        {/* Başparmak Mimarisi — Sadece mobilde görünür */}
        <MobileBottomBar />
      </body>
    </html>
  );
}
