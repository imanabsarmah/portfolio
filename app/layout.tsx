import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "Manabjyoti Sarmah — Examination In-Charge and IT & Communication Coordinator at Kaziranga English Academy, Guwahati. Designer, editor and digital solutions creator; author of The Dashavatara; building RENSIKANE, where the Northeast gathers.";

export const metadata: Metadata = {
  metadataBase: new URL("https://manab.vercel.app"),
  title: {
    default: "Manabjyoti Sarmah — Education Systems, Design & Stories from the Northeast",
    template: "%s · Manabjyoti Sarmah",
  },
  description,
  keywords: [
    "Manabjyoti Sarmah",
    "Kaziranga English Academy",
    "RENSIKANE",
    "The Dashavatara",
    "Guwahati",
    "Assam",
    "education systems",
    "designer",
    "editor",
    "digital solutions",
  ],
  authors: [{ name: "Manabjyoti Sarmah", url: "https://manab.vercel.app" }],
  creator: "Manabjyoti Sarmah",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://manab.vercel.app",
    siteName: "Manabjyoti Sarmah",
    title: "Manabjyoti Sarmah — Education Systems, Design & Stories from the Northeast",
    description,
    images: [
      {
        url: "/profile.jpg",
        width: 2769,
        height: 2769,
        alt: "Portrait of Manabjyoti Sarmah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manabjyoti Sarmah — Education Systems, Design & Stories from the Northeast",
    description,
    images: ["/profile.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#17120d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${fraunces.variable} ${plexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
