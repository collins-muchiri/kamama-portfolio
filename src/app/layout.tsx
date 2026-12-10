import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://kamama-portfolio.vercel.app";
const OG_IMAGE = "/og-banner.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Muchiri Collins Kamama | Data Engineer & Analytics Engineering",
  description:
    "Portfolio of Muchiri Collins Kamama, a Nairobi-based data and systems professional focused on Python, SQL, PostgreSQL, data quality, analytics engineering and cloud data platforms.",
  keywords: [
    "Collins Kamama",
    "Kamama Consulting Solutions",
    "Data Engineer",
    "Analytics Engineer",
    "Python",
    "SQL",
    "PostgreSQL",
    "Data Quality",
    "Cloud Data Platforms",
    "Nairobi",
  ],
  authors: [{ name: "Muchiri Collins Kamama" }],
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    title: "Muchiri Collins Kamama | Data Engineer",
    description:
      "Python, SQL and PostgreSQL data workflows, data quality and analytics systems for operational and programme data.",
    url: SITE_URL,
    siteName: "Kamama Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1344,
        height: 768,
        alt: "Kamama data engineering and analytics portfolio banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muchiri Collins Kamama | Data Engineering Portfolio",
    description:
      "Data Engineer · Cloud Data Platforms · Analytics Engineering - Nairobi, Kenya; available immediately for eligible remote and hybrid roles.",
    images: [OG_IMAGE],
    creator: "@blurred_cmk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
    { media: "(prefers-color-scheme: light)", color: "#FBF7EE" },
  ],
};

/** Structured data - helps employers/search engines parse the profile correctly. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muchiri Collins Kamama",
  alternateName: "Collins Kamama",
  jobTitle: "Data Engineer · Cloud Data Platforms · Analytics Engineering",
  email: "mailto:kamamamuchiri@yahoo.com",
  telephone: "+254 700 845 084",
  url: SITE_URL,
  sameAs: [
    "https://github.com/collins-muchiri",
    "https://www.linkedin.com/in/muchiri-collins-nk-ke/",
    "https://x.com/blurred_cmk",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  knowsAbout: [
    "Data Engineering",
    "Python",
    "SQL",
    "PostgreSQL",
    "Data Quality",
    "ETL Workflows",
    "Analytics Engineering",
    "Cloud Data Platforms",
    "M&E Dashboards",
    "Humanitarian Monitoring, Evaluation, Accountability and Learning",
    "Curriculum design and technical learning systems",
    "Data quality and field data collection",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <script
            type="application/ld+json"
            // Static, developer-authored JSON - no user input is interpolated.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
