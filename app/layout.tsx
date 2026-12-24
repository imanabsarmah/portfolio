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
    // og:image / twitter:image come from app/opengraph-image.tsx and
    // app/twitter-image.tsx (1200×630 share card).
  },
  twitter: {
    card: "summary_large_image",
    title: "Manabjyoti Sarmah — Education Systems, Design & Stories from the Northeast",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#17120d",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://manab.vercel.app/#person",
      name: "Manabjyoti Sarmah",
      url: "https://manab.vercel.app",
      jobTitle:
        "Examination In-Charge and IT & Communication Coordinator",
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guwahati",
        addressRegion: "Assam",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Kaziranga English Academy",
      },
      sameAs: [
        "https://github.com/imanabsarmah",
        "https://instagram.com/manabsarmah",
        "https://x.com/manabsays",
        "https://linkedin.com/in/manabsarmah",
      ],
    },
    {
      "@type": "Book",
      "@id": "https://manab.vercel.app/#the-dashavatara",
      name: "The Dashavatara – The Complete Guide to Vishnu’s Ten Avatars: History, Mythology, Philosophy, and Cultural Legacy",
      author: { "@id": "https://manab.vercel.app/#person" },
      isbn: "9798903306558",
      numberOfPages: 241,
      inLanguage: "en",
      bookFormat: ["https://schema.org/Paperback", "https://schema.org/EBook"],
      offers: [
        {
          "@type": "Offer",
          name: "Paperback",
          price: 580,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://store.pothi.com/book/manabjyoti-sarmah-the-dashavatara-the-complete-guide-vishnus-ten-avatars/",
        },
        {
          "@type": "Offer",
          name: "eBook",
          price: 350,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://store.pothi.com/book/manabjyoti-sarmah-the-dashavatara-the-complete-guide-vishnus-ten-avatars/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://manab.vercel.app/#website",
      name: "Manabjyoti Sarmah",
      url: "https://manab.vercel.app",
      author: { "@id": "https://manab.vercel.app/#person" },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
