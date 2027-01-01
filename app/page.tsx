import Image from "next/image";
import Home from "./Home";
import { Arrow, Overline } from "./identity";
import { posts } from "./blog/posts";
import { rooms, services } from "./data";
import JsonLd from "./JsonLd";
import { absolute, organizationId, pageMetadata, siteUrl, websiteId } from "./site";
import styles from "./journal.module.css";

const title = "Meble na wymiar – kuchnie, szafy i garderoby";
const description = "Projektujemy i wykonujemy kuchnie, szafy i meble łazienkowe na wymiar. Zobacz pomysły na zabudowę, poznaj etapy współpracy i zapytaj o wycenę.";

export const metadata = pageMetadata({
  path: "/",
  title,
  description,
  cover: "studio",
  alt: rooms[0].alt,
});

function Journal() {
  return <section id="blog" className={`section ${styles.journal}`} aria-labelledby="journal-title">
    <div>
      <Overline>Blog pracowni</Overline>
      <h2 id="journal-title">Zanim zamówisz <em>meble</em></h2>
    </div>
    <div className={styles.list}>
      {posts.slice(0, 4).map(post =>
        <a key={post.slug} href={`/blog/${post.slug}`} className={styles.story}>
          <div className={styles.image}>
            <Image src={post.image} fill alt="" sizes="(max-width: 600px) 45vw, (max-width: 960px) 150px, 13vw"/>
          </div>
          <div>
            <span>{post.category}</span>
            <h3>{post.title}</h3>
          </div>
          <Arrow direction="out"/>
        </a>
      )}
    </div>
    <a className="text-link" href="/blog">Wszystkie artykuły <Arrow/></a>
  </section>;
}

export default function Page() {
  return <>
    <JsonLd nodes={[{
      "@type": "WebPage",
      url: siteUrl,
      name: title,
      description,
      inLanguage: "pl-PL",
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      image: absolute(rooms[0].src),
      mainEntity: {
        "@type": "OfferCatalog",
        name: "Meble na wymiar",
        url: absolute("/#oferta"),
        itemListElement: services.map(([name, description]) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, description, provider: { "@id": organizationId } },
        })),
      },
    }]}/>
    <Home><Journal/></Home>
  </>;
}
