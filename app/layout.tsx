import { PortfolioLink } from "@/components/navigation/PortfolioLink";
import { siteUrl } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { OWNER } from "@/content/owner";
import { ExperienceProvider } from "@/hooks/useExperiencePreferences";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: OWNER.title,
    template: "%s | Arnav Bhat",
  },
  description:
    "Explore Arnav Bhat's work in applied AI, machine learning, agentic systems and intelligent applications.",
  keywords: [
    "Arnav Bhat",
    "AI & ML Engineering",
    "Knowledge Intelligence Platform",
    "Applied AI",
    "Agentic Systems",
    "Retrieval-Augmented Generation",
    "TCET Mumbai",
  ],
  authors: [{ name: OWNER.name, url: OWNER.links.github }],
  creator: OWNER.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Intelligence in Motion — Arnav Bhat",
    title: OWNER.title,
    description:
      "Explore Arnav Bhat's work in applied AI, machine learning, agentic systems and intelligent applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: OWNER.title,
    description:
      "Explore Arnav Bhat's work in applied AI, machine learning, agentic systems and intelligent applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: OWNER.name,
    url: siteUrl,
    description: OWNER.headline,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: OWNER.institution,
    },
    sameAs: [OWNER.links.github, OWNER.links.linkedin],
    knowsAbout: OWNER.interests,
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#05070B] text-[#F8FAFC] selection:bg-[#67E8F9]/25 selection:text-[#F8FAFC]">
        <PortfolioLink href="#main-content" className="skip-link">
          Skip to main content
        </PortfolioLink>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ExperienceProvider>{children}</ExperienceProvider>
      </body>
    </html>
  );
}
