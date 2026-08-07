import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Winicius Ronan | Personal Fight & Treinamento de Alta Performance",
  description: "Transforme seu corpo e fortaleça sua mente com Winicius Ronan. Especialista em Boxe e Condicionamento Físico de Alto Padrão.",
  openGraph: {
    title: "Winicius Ronan | Personal Fight",
    description: "Transforme seu corpo e fortaleça sua mente com Winicius Ronan. Especialista em Boxe e Condicionamento Físico.",
    type: "website",
    locale: "pt_BR",
    siteName: "Winicius Ronan Personal Fight",
  },
  twitter: {
    card: "summary_large_image",
    title: "Winicius Ronan | Personal Fight",
    description: "Treinamento de Alta Performance, Boxe e Condicionamento Físico.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased bg-bg-dark text-text-primary min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
