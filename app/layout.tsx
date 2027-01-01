import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.proportio.eu"),
  title: "Proportio Studio — Meble na wymiar",
  description: "Kuchnie, garderoby i zabudowy na wymiar od Proportio Studio. Poznaj ofertę, zobacz koncepcje wnętrz i porozmawiaj z nami o swoim projekcie.",
  openGraph: {
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/images/kuchnia.webp", alt: "Koncepcja kuchni z orzechową wyspą" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pl"><body>{children}</body></html>;
}
