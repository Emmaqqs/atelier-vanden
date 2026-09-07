import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import "./compact.css";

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
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Vanden — Arquitectura e interiores para vivir y trabajar",
  description:
    "Arquitectura e interiorismo para casas y oficinas. Explora proyectos, descubre materiales y empieza a imaginar un espacio a tu medida.",
  keywords: [
    "arquitectura de lujo",
    "construcción integral",
    "interiorismo táctil",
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
