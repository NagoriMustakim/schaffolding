import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LocalBizSchema from "./components/LocalBizSchema";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vmenterprisescaffolding.in"),
  title: "VM Enterprise - Scaffolding Rental in Mundra, Gujarat",
  description: "Reliable scaffolding rental in Mundra, Gujarat. Cuplock & H-frame systems, shuttering plates, jacks. Fast delivery, professional setup, and fully safety-compliant scaffolding solutions. Call +91-9913831984.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://vmenterprisescaffolding.in/",
    title: "Scaffolding Rental Service in Mundra | VM Enterprise",
    description: "Premium scaffolding materials for rent in Mundra, Gujarat, catering to construction, industrial, and maintenance projects. Safe, reliable, and cost-effective solutions.",
    siteName: "VM Enterprise",
  },
  robots: { index: true, follow: true },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header/>
        {children}
        <LocalBizSchema/>
        <Footer/>
      </body>
    </html>
  );
}
