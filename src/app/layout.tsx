import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SIQUEIRA_INFO } from "@/data/siqueira";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const pageTitle =
  "Siqueira Industrial | Manutenção Industrial e Soluções em Aço e Inox em Chapecó/SC";
const pageDescription =
  "Engenharia, manutenção industrial de máquinas para alimentos, bebidas e fumo (CNAE 3314-7/19) e fabricação sob medida em aço e inox em Chapecó/SC desde 2019.";

export const metadata: Metadata = {
  metadataBase: new URL(SIQUEIRA_INFO.siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "manutenção industrial Chapecó SC",
    "estruturas em aço inox Chapecó",
    "manutenção máquinas alimentícias Chapecó",
    "aço inox para buffets e restaurantes Chapecó",
    "soluções sob medida em aço Chapecó",
    "Siqueira Industrial",
    "Siqueira Manutenção Industrial Ltda",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: SIQUEIRA_INFO.siteUrl,
    siteName: SIQUEIRA_INFO.brandName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Siqueira Industrial — Manutenção industrial e soluções sob medida em aço e inox em Chapecó/SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/hero-desktop.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SIQUEIRA_INFO.brandName,
    legalName: SIQUEIRA_INFO.legalName,
    taxID: SIQUEIRA_INFO.cnpj,
    foundingDate: "2019-12-19",
    description: pageDescription,
    url: SIQUEIRA_INFO.siteUrl,
    image: `${SIQUEIRA_INFO.siteUrl}/images/hero-desktop.jpg`,
    telephone: "+55-49-99996-8965",
    email: SIQUEIRA_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SIQUEIRA_INFO.address.street,
      addressLocality: SIQUEIRA_INFO.address.city,
      addressRegion: SIQUEIRA_INFO.address.state,
      postalCode: SIQUEIRA_INFO.address.cep,
      addressCountry: "BR",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Chapecó",
      },
    ],
    sameAs: [SIQUEIRA_INFO.instagramUrl],
  };

  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0D1014] text-white selection:bg-[#E68A1E] selection:text-[#0D1014]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <div className="film-grain pointer-events-none fixed inset-0 z-40 opacity-[0.025]" />
        {children}
      </body>
    </html>
  );
}
