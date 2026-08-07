import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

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
      <body className={`${powerGrotesque.variable} antialiased`} style={{ fontFamily: 'var(--font-power-grotesque)' }}>
        <Navigation />
        <main className="min-h-screen pt-16 sm:pt-20 bg-[#5F8F3A]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
