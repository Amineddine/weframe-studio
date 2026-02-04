import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FrameNavigation from "@/components/layout/FrameNavigation";
import Footer from "@/components/layout/Footer";
import Noise from "@/components/ui/noise";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WeFrame Studio | Premium Podcast Production",
  description: "WeFrame Studio is the premier podcast and audio production annex of WeFrame Media. Where conversations become legends.",
  keywords: ["podcast production", "audio studio", "video podcast", "weframe media", "recording studio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          <Noise />
        </div>
        <FrameNavigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
