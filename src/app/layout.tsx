import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProzessNova | KI-gestützte Prozessautomatisierung für Unternehmen",
  description:
    "Wir helfen Unternehmen, wiederkehrende Prozesse mit KI zu automatisieren und effizienter zu arbeiten. Kostenlose Erstberatung.",
  keywords: "KI, Automatisierung, Prozessautomatisierung, Unternehmen, Deutschland, B2B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
