import type { Metadata } from "next";
import Script from "next/script";
import { Gelasio, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AgentationToolbar } from "@/app/components/agentation/AgentationToolbar";
import { LoadingScreen } from "@/app/components/loading-screen";
import { CustomCursor } from "@/app/components/custom-cursor";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { socialLinks } from "@/lib/portfolio-data";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "/",
    images: [
      {
        url: "/images/og-portfolio.png",
        width: 1200,
        height: 627,
        alt: "Adrián Luna Díaz, Product Builder",
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adrián Luna Díaz",
  url: SITE_URL,
  image: `${SITE_URL}/images/Foto-adri-santan.jpg`,
  jobTitle: "AI Product Manager",
  description: SITE_DESCRIPTION,
  worksFor: {
    "@type": "Organization",
    name: "IndesIA",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Madrid",
    addressCountry: "ES",
  },
  sameAs: socialLinks.map((link) => link.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${gelasio.variable} ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-surface antialiased" suppressHydrationWarning>
        {/* Apply saved theme before paint — light is the default */}
        <Script id="aluna-theme" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("aluna-theme")==="dark"){document.documentElement.setAttribute("data-theme","dark")}}catch(e){}`}
        </Script>
        <LoadingScreen />
        {children}
        <ThemeToggle />
        <CustomCursor />
        <AgentationToolbar />
        <Analytics />
      </body>
    </html>
  );
}
