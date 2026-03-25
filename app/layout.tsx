import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ridah E Fatima | Portfolio",
  description:
    "Full Stack Developer portfolio featuring Bubble, Webflow, API integrations, and no-code/low-code solutions."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-canvas">
          <Navbar />
          <main className="mx-auto w-full max-w-7xl px-5 pb-20 pt-24 md:px-8 lg:px-10">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
