import Image from "next/image";
import Link from "next/link";
import { Arrow, Overline } from "../identity";
import { posts } from "./posts";
import { blogMetadata, BlogSchema } from "./seo";
import PostCard from "./PostCard";
import styles from "./blog.module.css";

export const metadata = blogMetadata;

export default function Blog() {
  const [featured, ...remaining] = posts;
  return <div className={styles.index}>
    <BlogSchema/>
    <div className={styles.intro}>
      <h1>Blog <em>pracowni</em></h1>
      <p>Planujesz meble na wymiar? Sprawdź, jak rozmieścić sprzęty w kuchni, zmierzyć wnękę pod szafę i porównać wyceny stolarzy.</p>
    </div>
    <article>
      <Link href={`/blog/${featured.slug}`} className={styles.feature}>
        <div className={styles.picture}>
          <Image src={featured.image} alt={featured.alt} fill fetchPriority="high" loading="eager"
            sizes="(max-width: 760px) 90vw, 48vw"/>
        </div>
        <div className={styles.details}>
          <Overline>{featured.category}</Overline>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <span className="text-link">Czytaj artykuł <Arrow/></span>
        </div>
      </Link>
    </article>
    <div className={styles.cards}>
      {remaining.map(post => <PostCard post={post} key={post.slug}/>)}
    </div>
  </div>;
}
