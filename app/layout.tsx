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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#CC0000",
};

export const metadata: Metadata = {
  title: "Fan Navigator — FIFA WC26 Toronto",
  description: "Your match guide, Fan Fest finder, and visit planner",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Fan Navigator",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* TODO Phase 2: Add multi-language support — i18next with EN/FR/ES/AR/DE/PT */}
        {children}
      </body>
    </html>
  );
}
