import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import BoticAIFab from "@/components/BoticAIFab";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Botica Guaraní | Ecossistema de Saúde Magistral",
  description: "Plataforma de saúde personalizada baseada em protocolos e acompanhamento contínuo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Footer />
        <BoticAIFab />
      </body>
    </html>
  );
}
