import Image from "next/image";
import Link from "next/link";
import { Arrow } from "../identity";
import type { Post } from "./posts";
import styles from "./blog.module.css";

export default function PostCard({ post, related = false }: { post: Post; related?: boolean }) {
  const Heading = related ? "h3" : "h2";
  return <article>
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <div className={styles.picture}>
        <Image src={post.image} alt={post.alt} fill
          sizes={related ? "(max-width: 760px) 90vw, 42vw" : "(max-width: 760px) 90vw, 28vw"}/>
      </div>
      <p className={styles.category}>{post.category}</p>
      <Heading>{post.title}<Arrow direction="out"/></Heading>
    </Link>
  </article>;
}
