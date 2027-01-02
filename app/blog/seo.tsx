import JsonLd from "../JsonLd";
import { absolute, organizationId, pageMetadata, siteUrl, websiteId } from "../site";
import { posts, type Post } from "./posts";

const blogUrl = absolute("/blog");
const description = "Poradniki o meblach na wymiar. Sprawdź, jak zaplanować kuchnię z wyspą, zmierzyć wnękę pod szafę, dobrać szafkę pod umywalkę i porównać wyceny.";

export const blogMetadata = pageMetadata({
  path: "/blog",
  title: "Meble na wymiar – poradniki i pomiary",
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
    tags: post.tags,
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
    keywords: post.tags,
    inLanguage: "pl-PL",
    image: absolute(post.image),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@type": "Blog", "@id": blogUrl, name: "Blog pracowni" },
  }, breadcrumbs(post)]}/>;
}
