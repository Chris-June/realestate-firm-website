import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { SmoothScroll } from "@/components/SmoothScroll";
import Scene from "@/components/canvas/Scene";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Real Estate | Perspective & Space",
  description: "Aspirational living defined by light and environment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={clsx(
          inter.variable,
          playfair.variable,
          "antialiased bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden"
        )}
      >
        <SmoothScroll>
          <Scene />
          <main className="relative z-10 w-full min-h-screen">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
