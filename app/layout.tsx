import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Popup from "@/Components/Popup"; // ⬅️ Added import

// Load Inter font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Load Montserrat font
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Continua Kids",
  description: "Safe and Caring Developmental Therapy for Your Child.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Popup /> {/* ⬅️ Popup component here so it shows on all pages */}
        <Footer />
      </body>
    </html>
  );
}
