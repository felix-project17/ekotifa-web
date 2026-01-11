// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // <--- Import Footer

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "EKOTIFA | Edukasi & Konservasi",
  description: "Menghubungkan manusia dengan alam melalui perjalanan berkelanjutan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#FDFCF8]`}>
        <Navbar />
        {children}
        <Footer /> {/* <--- Pasang Footer di sini */}
      </body>
    </html>
  );
}