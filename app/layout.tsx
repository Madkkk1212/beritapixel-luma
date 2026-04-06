import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import { PixelNavbar } from "@/components/layout/PixelNavbar";
import { PixelCursor } from "@/components/layout/PixelCursor";
import { KonamiCode } from "@/components/features/KonamiCode";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const pixelFont = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LumaBerita — Portofolio & Platform Berita Teknologi",
  description: "LumaBerita — platform berita teknologi Indonesia premium. Menjelajahi dunia pengembangan web modern, AI, dan desain mutakhir.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${pixelFont.variable} antialiased bg-primary-bg text-primary-fg`}
      >
        <div className="fixed inset-0 bg-grid z-[-1] opacity-50 pointer-events-none" />
        <div className="crt" />
        <PixelCursor />
        <PixelNavbar />
        <main className="pt-20 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
