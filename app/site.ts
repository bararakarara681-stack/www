import type { Metadata } from "next";
import { preview } from "./data";

export const siteName = "Proportio Studio";
export const siteUrl = "https://www-fawn-psi.vercel.app/";
export const absolute = (path: string) => new URL(path, siteUrl).href;
export const areaServed = { "@type": "Country", name: "Polska" };
export const organizationId = absolute("/#studio");
export const websiteId = absolute("/#website");
export const shareSize = { width: 1200, height: 630 };

type PageInfo = {
  path: string;
  title: string;
  description: string;
  cover: string;
  alt: string;
  category?: string;
  tags?: string[];
};

export function pageMetadata({ path, title, description, cover, alt, category, tags }: PageInfo): Metadata {
  const url = absolute(path);
  const image = absolute(`/udostepnij/${cover}.jpg`);
  const heading = `${title} | ${siteName}`;
  return {
    title: heading,
    description,
    alternates: { canonical: url },
    robots: preview ? { index: false, follow: false } : { "max-image-preview": "large" },
    openGraph: {
      ...(category ? { type: "article", section: category, tags } : { type: "website" }),
      title: heading,
      description,
      locale: "pl_PL",
      siteName,
      url,
      images: [{ url: image, alt, type: "image/jpeg", ...shareSize }],
    },
    twitter: {
      card: "summary_large_image",
      title: heading,
      description,
      images: [{ url: image, alt }],
    },
  };
}
