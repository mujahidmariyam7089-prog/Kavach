import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { KavachProvider } from "@/lib/kavach-store";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kavach — Protection, at the pace of your life",
  description:
    "A life-stage protection prototype for young Indians. Simulate your family's income gap, start modestly, and grow cover at real life events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#23302B] font-sans antialiased">
        <MotionConfig reducedMotion="user">
          <KavachProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#466350] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FBF8F3]"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </KavachProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
