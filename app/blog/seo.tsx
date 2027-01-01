import JsonLd from "../JsonLd";
import { absolute, organizationId, pageMetadata, siteUrl, websiteId } from "../site";
import { posts, type Post } from "./posts";

const blogUrl = absolute("/blog");
const description = "Jak zaplanować kuchnię, zmierzyć wnękę i porównać wyceny mebli na wymiar? Praktyczne poradniki Proportio Studio do wykorzystania przed rozmową ze stolarzem.";

export const blogMetadata = pageMetadata({
  path: "/blog",
  title: "Blog o meblach na wymiar i planowaniu wnętrz",
  description,
  cover: "blog",
  alt: "Biblioteka z orzechowego drewna w salonie i znak Proportio Studio",
});

export function postMetadata(post: Post) {
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    category: post.category,
    cover: post.slug,
    alt: post.alt,
  });
}

function breadcrumbs(post?: Post) {
  const links = [
    { name: "Start", item: siteUrl },
    { name: "Blog", item: blogUrl },
    ...(post ? [{ name: post.category, item: absolute(`/blog/${post.slug}`) }] : []),
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: links.map((link, index) => ({ "@type": "ListItem", position: index + 1, ...link })),
  };
}

export function BlogSchema() {
  return <JsonLd nodes={[{
    "@type": "Blog",
    "@id": blogUrl,
    url: blogUrl,
    name: "Blog pracowni",
    description,
    inLanguage: "pl-PL",
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    blogPost: posts.map(post => ({ "@id": absolute(`/blog/${post.slug}#artykul`) })),
  }, breadcrumbs()]}/>;
}

export function PostSchema({ post }: { post: Post }) {
  const url = absolute(`/blog/${post.slug}`);
  return <JsonLd nodes={[{
    "@type": "BlogPosting",
    "@id": url + "#artykul",
    url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    articleSection: post.category,
    inLanguage: "pl-PL",
    image: absolute(post.image),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@type": "Blog", "@id": blogUrl, name: "Blog pracowni" },
  }, breadcrumbs(post)]}/>;
}
