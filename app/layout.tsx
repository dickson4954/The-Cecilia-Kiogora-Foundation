import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import FoundationSection from "./components/FoundationSection";
import TransitionProvider from "./transitions/TransitionProvider";
import SmoothScroll from "./components/SmoothScroll";
import Image from "next/image";
import Preloader from "./components/Preloader";

const powerGrotesque = localFont({
  src: [
    {
      path: "./fonts/PowerGrotesk-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-power-grotesque",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Cecilia Kiogora Foundation",
  description: "Making a difference in our community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${powerGrotesque.variable} antialiased`} style={{ fontFamily: 'var(--font-power-grotesque)' }}>
        <Preloader />
        <div className="fixed inset-0 -z-10">
          <Image
            src="/cosmos 1.webp"
            alt="Cosmos background"
            fill
            className="object-cover hero-img"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <SmoothScroll />
        <Navigation />
        <main className="min-h-screen pt-12 sm:pt-16 md:pt-20">
          <TransitionProvider>
            {children}
          </TransitionProvider>
        </main>
        <FoundationSection />
        <Footer />
      </body>
    </html>
  );
}
