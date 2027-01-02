import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import { phone, company } from "./data";
import JsonLd from "./JsonLd";
import { absolute, organizationId, siteName, siteUrl, websiteId } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

const studio = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteName,
  url: siteUrl,
  logo: absolute("/proportio.svg"),
  telephone: phone,
  location: { "@type": "City", name: "Radomsko" },
  areaServed: { "@type": "Country", name: "Polska" },
  sameAs: Object.values(company.socials).filter(Boolean),
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: siteName,
  url: siteUrl,
  inLanguage: "pl-PL",
  publisher: { "@id": organizationId },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pl">
    <body>
      <JsonLd nodes={[studio, website]}/>
      {children}
    </body>
  </html>;
}
