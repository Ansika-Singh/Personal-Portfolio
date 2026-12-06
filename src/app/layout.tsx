import type { Metadata, Viewport } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Ansika Singh | Portfolio",
  description: "Interactive Portfolio Web Application",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#140A0E",
};

import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import ButterflyCursor from "@/components/ui/ButterflyCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className={`${inter.className} bg-[#140A0E] text-[#1E1216] antialiased overflow-x-clip`}>
        <ButterflyCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
