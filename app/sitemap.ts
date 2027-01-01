import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { preview, rooms } from "./data";
import { absolute, siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (preview) return [];
  return [
    { url: siteUrl, images: rooms.map(room => absolute(room.src)) },
    { url: absolute("/blog") },
    ...posts.map(post => ({
      url: absolute(`/blog/${post.slug}`),
      images: [absolute(post.image)],
    })),
  ];
}
