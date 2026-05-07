import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VoiceStore — Speak your shop into a website",
    template: "%s | VoiceStore",
  },
  description:
    "Tell us about your business in your own language. We turn it into a live storefront in under five minutes — no typing, no forms, no designer needed.",
  keywords: [
    "website builder India",
    "voice website",
    "kirana store website",
    "small business website India",
    "Hindi website builder",
  ],
  authors: [{ name: "VoiceStore" }],
  creator: "VoiceStore",
  metadataBase: new URL("https://voicestore.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://voicestore.in",
    title: "VoiceStore — Speak your shop into a website",
    description:
      "Any shop owner in India should be able to describe their business in their own words and have a professional website live before they finish their chai.",
    siteName: "VoiceStore",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoiceStore — Speak your shop into a website",
    description:
      "Voice-to-website in under 5 minutes. No typing, no forms. Built for Indian shopkeepers.",
    creator: "@voicestore_in",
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
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
