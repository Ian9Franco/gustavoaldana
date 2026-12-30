import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { FluidCursor } from "@/components/motion/FluidCursor";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  getSiteUrl,
} from "@/lib/site";
import { brandInfo } from "@/lib/tokens";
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

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: HOME_TITLE,
    template: `%s · ${brandInfo.name}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: brandInfo.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: brandInfo.name,
    url: siteUrl,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-inverse selection:text-ink-inverse">
        <SmoothScrollProvider>
          <FluidCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
