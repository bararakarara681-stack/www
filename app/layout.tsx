import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";
import { phone } from "./data";

const studio = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Proportio Studio",
  url: "https://www.proportio.eu/",
  logo: "https://www.proportio.eu/proportio.svg",
  telephone: phone,
  sameAs: ["https://www.instagram.com/proportioeu/", "https://www.tiktok.com/@proportioeu"],
};

export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  alternates: { canonical: studio.url },
  title: "Proportio Studio — Meble na wymiar",
  description: "Kuchnie, garderoby i zabudowy na wymiar od Proportio Studio. Poznaj ofertę, zobacz koncepcje wnętrz i porozmawiaj z nami o swoim projekcie.",
  openGraph: {
    locale: "pl_PL",
    siteName: studio.name,
    url: studio.url,
    type: "website",
    images: [{ url: "/images/kuchnia.webp", alt: "Koncepcja kuchni z orzechową wyspą" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pl">
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studio).replace(/</g, "\\u003c") }}/>
      {children}
    </body>
  </html>;
}
