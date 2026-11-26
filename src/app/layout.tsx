import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const description =
  "Muhammad Ahmad builds AI agents, RAG assistants, MCP servers, voice AI and multi-tenant SaaS with Next.js, React and Node.js. Available for freelance projects worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "AI engineer",
    "full-stack developer",
    "AI agents",
    "RAG",
    "MCP server",
    "voice AI",
    "Next.js developer",
    "MERN stack developer",
    "SaaS developer",
    "GoHighLevel",
    "Twilio",
    "freelance developer",
    "Muhammad Ahmad",
    "Mian Ahmad",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} | ${site.role}`,
    description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: ["Mian Ahmad", "Mian Muhammad Ahmad"],
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/images/mian-ahmad.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Okara", addressCountry: "PK" },
  sameAs: [site.links.linkedin, site.links.github, site.links.upwork, site.links.fiverr].filter(Boolean),
  knowsAbout: ["AI agents", "Retrieval-augmented generation", "Model Context Protocol", "Next.js", "React", "Node.js", "MongoDB", "PostgreSQL", "Twilio", "Stripe"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
