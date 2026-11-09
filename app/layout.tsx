import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import FoundationSection from "./components/FoundationSection";
import TransitionProvider from "./transitions/TransitionProvider";
import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import CookieConsent from "./components/CookieConsent";
import AnalyticsLoader from "./components/AnalyticsLoader";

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

const neutralSans = localFont({
  src: [
    {
      path: "../public/fonts/NeutralSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-neutral-sans",
  display: "swap",
});

const neutralSansBold = localFont({
  src: [
    {
      path: "../public/fonts/NeutralSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neutral-sans-bold",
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
    <html lang="en" style={{ backgroundColor: '#F8F4E8' }}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preload" href="/Cancer call.webp" as="image" fetchPriority="high" />
      </head>
      <body className={`${powerGrotesque.variable} ${neutralSans.variable} ${neutralSansBold.variable} antialiased`} style={{ fontFamily: 'var(--font-power-grotesque)', backgroundColor: '#F8F4E8' }}>
        <Preloader />
        <SmoothScroll />
        <Navigation />
        <main className="min-h-screen">
          <TransitionProvider>
            {children}
          </TransitionProvider>
        </main>
        <FoundationSection />
        <Footer />
        <CookieConsent />
        <AnalyticsLoader />
      </body>
    </html>
  );
}
