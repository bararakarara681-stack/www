import type { MetadataRoute } from "next";
import { preview } from "./data";
import { absolute } from "./site";

export default function robots(): MetadataRoute.Robots {
  // Crawlers need access to preview pages to read their noindex directive.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: preview ? undefined : absolute("/sitemap.xml"),
  };
}
