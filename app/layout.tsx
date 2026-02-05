import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Puertas y Armarios Rodil | Carpintería a Medida en Alcalá de Henares",
    template: "%s | Puertas Rodil"
  },
  description: "Somos fabricantes e instaladores de puertas de interior y exterior, frentes e interiores de armarios y tarimas en Alcalá de Henares. Calidad y profesionalismo desde hace años.",
  keywords: ["puertas", "armarios", "tarimas", "carpintería", "Alcalá de Henares", "armarios a medida", "puertas interior", "puertas exterior", "parquet"],
  authors: [{ name: "Puertas y Armarios Rodil" }],
  creator: "Puertas y Armarios Rodil",
  publisher: "Puertas y Armarios Rodil",
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  manifest: '/site.webmanifest',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://puertasrodil.sedinfo.es'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://puertasrodil.sedinfo.es',
    title: 'Puertas y Armarios Rodil | Carpintería a Medida',
    description: 'Especialistas en carpintería personalizada en Alcalá de Henares. Diseñamos e instalamos puertas, armarios y tarimas con materiales de primera calidad.',
    siteName: 'Puertas Rodil',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Puertas y Armarios Rodil',
    description: 'Carpintería a medida en Alcalá de Henares',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
