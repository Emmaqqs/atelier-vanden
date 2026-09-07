import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATELIER VANDEN — Arquitectura Táctil & Construcción Integral",
  description: "Estudio de arquitectura e interiorismo de gama alta. Diseño riguroso y ejecución de obra completa sin fragmentación. La indivisibilidad del lápiz y el martillo.",
  keywords: [
    "arquitectura de lujo",
    "construcción integral",
    "interiorismo táctil",
    "Norm Architects style",
    "obra llave en mano",
    "diseño arquitectónico",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth antialiased selection:bg-[#9d7e53] selection:text-[#0d0d0e]`}
    >
      <body className="min-h-screen bg-[#0d0d0e] text-[#e8e4dc] font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
