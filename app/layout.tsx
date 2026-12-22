import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { about, links, site } from "@/config/site";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const jb = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" });

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.intro,
  applicationName: `${site.name} portfolio`,
  authors: [{ name: site.name, url: links.github }],
  alternates: { canonical: "/" },
  openGraph: { title, description: site.tagline, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title, description: site.tagline },
};
export const viewport: Viewport = { themeColor: "#09090B", colorScheme: "dark" };

// Structured data built only from facts already in config/site.ts. Email is intentionally left out to limit scraping.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.intro,
  url: siteUrl(),
  sameAs: [links.linkedin, links.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: about.college },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${jb.variable}`}>
      <body className="min-h-dvh antialiased">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
