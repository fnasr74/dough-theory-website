import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, JetBrains_Mono } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Cold-fermented, hand-glazed donuts baked once a day in Cairo. Signature boxes, a seasonal counter and catering.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dough Theory — Donuts, the long way",
    template: "%s — Dough Theory",
  },
  description,
  applicationName: "Dough Theory",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Dough Theory",
    locale: "en_EG",
    url: "/",
    title: "Dough Theory — Donuts, the long way",
    description,
    images: [
      {
        url: "/images/hero-box.jpg",
        width: 1248,
        height: 832,
        alt: "An open box of six glazed donuts on a cream table",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dough Theory — Donuts, the long way",
    description,
    images: ["/images/hero-box.jpg"],
  },
  formatDetection: { telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f0e4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
