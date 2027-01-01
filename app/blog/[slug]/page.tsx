import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Overline } from "../../identity";
import { posts } from "../posts";
import { postMetadata, PostSchema } from "../seo";
import { absolute } from "../../site";
import CopyLink from "../CopyLink";
import PostCard from "../PostCard";
import styles from "../blog.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  return posts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  return postMetadata(findPost((await params).slug));
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  const related = posts.filter(other => other.slug !== post.slug).slice(0, 2);

  return <>
    <PostSchema post={post}/>
    <article id="artykul">
      <div className={styles.cover}>
        <Image src={post.image} alt={post.alt} fill fetchPriority="high" loading="eager" sizes="100vw"/>
        <nav className={styles.breadcrumbs} aria-label="Ścieżka nawigacji">
          <a href="/">Start</a>
          <Link href="/blog">Blog</Link>
          <span aria-current="page">{post.category}</span>
        </nav>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <Overline>Proportio Studio</Overline>
      </div>
      <div className={styles.reading}>
        <nav className={styles.contents} aria-label="Spis treści">
          <Overline>W artykule</Overline>
          <ol>
            {post.sections.map(({ heading }, i) => <li key={heading}>
              <a href={`#czesc-${i + 1}`}>{heading}</a>
            </li>)}
          </ol>
        </nav>
        <div className={styles.body}>
          {post.sections.map(({ heading, paragraphs, items }, i) =>
            <section id={`czesc-${i + 1}`} key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map(text => <p key={text}>{text}</p>)}
              {items && <ul>{items.map(text => <li key={text}>{text}</li>)}</ul>}
            </section>
          )}
          <div className={styles.articleLinks}>
            <a className="text-link" href="/#oferta">Poznaj naszą ofertę <Arrow direction="out"/></a>
            <CopyLink key={post.slug} url={absolute(`/blog/${post.slug}`)}/>
          </div>
        </div>
      </div>
    </article>
    <section className={styles.related}>
      <div className={styles.more}>
        <h2>Czytaj <em>także</em></h2>
        <Link className="text-link" href="/blog">Wszystkie artykuły <Arrow/></Link>
      </div>
      <div className={styles.cards}>
        {related.map(other => <PostCard key={other.slug} post={other} related/>)}
      </div>
    </section>
  </>;
}
