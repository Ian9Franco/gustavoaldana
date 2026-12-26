import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { FluidCursor } from "@/components/motion/FluidCursor";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gustavo Aldana Propiedades",
    template: "%s · Gustavo Aldana Propiedades",
  },
  description:
    "Explorá propiedades seleccionadas, agendá tu visita y consultá directamente con nuestro equipo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-inverse selection:text-ink-inverse">
        <SmoothScrollProvider>
          <FluidCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
