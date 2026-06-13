import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boukharihome.netlify.app"),
  title: "Cuisines Équipées Tétouan | BOUKHARI HOME — Design & Installation sur Mesure",
  description:
    "Spécialiste en cuisine équipée à Tétouan. Conception, fabrication et installation de cuisines modernes, placards dressing, salles de bain et revêtements muraux sur mesure. Devis gratuit.",
  keywords: [
    "cuisine équipée tétouan",
    "cuisine équipée maroc",
    "prix cuisine équipée tétouan",
    "fabrication cuisine tétouan",
    "cuisine moderne tétouan",
    "placard dressing tétouan",
    "salle de bain sur mesure tétouan",
    "design intérieur tétouan",
    "amenagement cuisine tétouan",
    "boukhari home",
    "cuisiniste tétouan",
    "installation cuisine maroc",
    "dressing sur mesure tétouan",
    "revetement mural tétouan",
  ],
  openGraph: {
    title: "Cuisines Équipées Tétouan | BOUKHARI HOME — Design & Installation",
    description:
      "Cuisines équipées, placards dressing et salles de bain sur mesure à Tétouan. Conception haut de gamme, installation professionnelle. Demandez votre devis gratuit.",
    locale: "fr_FR",
    type: "website",
    siteName: "BOUKHARI HOME",
    images: [{ url: "/images/logo-bk.png", width: 1024, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuisines Équipées Tétouan | BOUKHARI HOME",
    description:
      "Cuisines équipées, placards dressing et salles de bain sur mesure à Tétouan.",
    images: ["/images/logo-bk.png"],
  },
  icons: {
    icon: "/images/logo-bk.png",
    apple: "/images/logo-bk.png",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://boukharihome.netlify.app",
    languages: {
      fr: "https://boukharihome.netlify.app",
      ar: "https://boukharihome.netlify.app/ar",
    },
  },
  other: {
    "geo.region": "MA-TET",
    "geo.placename": "Tétouan",
    "geo.position": "35.5698;-5.3688",
    ICBM: "35.5698, -5.3688",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "BOUKHARI HOME",
  description:
    "Spécialiste en cuisine équipée, placards dressing, salles de bain et revêtements muraux sur mesure à Tétouan.",
  url: "https://boukharihome.netlify.app",
  telephone: "+212699616462",
  email: "Service.bkhome@gmail.com",
  image: "https://boukharihome.netlify.app/images/logo-bk.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenue Mohamed Daoud",
    addressLocality: "Tétouan",
    addressRegion: "Tanger-Tétouan-Al Hoceïma",
    postalCode: "93000",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.5698,
    longitude: -5.3688,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "10:00", closes: "17:00" },
  ],
  priceRange: "$$$",
  currenciesAccepted: "MAD, EUR",
  paymentAccepted: "Cash, Bank Transfer, Card",
  areaServed: "Tétouan, Maroc",
  sameAs: [
    "https://www.facebook.com/boukharibm",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services de Cuisine Équipée",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cuisine Équipée sur Mesure" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Placards & Dressings" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Revêtements Muraux" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Salles de Bain" } },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="google-site-verification" content="" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
