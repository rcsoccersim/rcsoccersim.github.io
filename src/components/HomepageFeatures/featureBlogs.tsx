// SPDX-License-Identifier: MIT
import clsx from "clsx";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { usePluginData } from "@docusaurus/useGlobalData";
import React from "react";
import { HERO_LINKS } from "../heroLinks";
import formatDate from "./formatDate";
import styles from "./styles.module.css";

/** The large card plus one full row of small ones; older posts stay in /blog. */
const MAX_CARDS = 5;

type HomePost = {
  addToHomepage: boolean;
  homePageTitle: string;
  homePageImage: string;
  homePageImageFit: "cover" | "contain";
  description: string;
  permalink: string;
  date: string;
};

function Card({ post, featured }: { post: HomePost; featured: boolean }) {
  return (
    <article className={clsx(styles.card, featured && styles.cardFeatured)}>
      <img
        src={useBaseUrl(post.homePageImage)}
        alt=""
        className={clsx(
          styles.cardImage,
          post.homePageImageFit === "contain" && styles.cardImageContain,
        )}
      />
      <div className={styles.cardBody}>
        <time className={styles.cardDate} dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        <Heading as="h3" className={styles.cardTitle}>
          <Link to={post.permalink} className={styles.cardLink}>
            {post.homePageTitle}
          </Link>
        </Heading>
        <p className={styles.cardText}>{post.description}</p>
        {featured && (
          <span className={styles.cardMore} aria-hidden="true">
            Read more
          </span>
        )}
      </div>
    </article>
  );
}

/** The homepage cards, newest first; the newest one is shown larger. */
function FeatureBlogs() {
  const { posts } = usePluginData("blog-list-plugin") as { posts: HomePost[] };
  const cards = posts
    .filter(
      (post) => post.addToHomepage && !HERO_LINKS.includes(post.permalink),
    )
    .slice(0, MAX_CARDS);

  return (
    <>
      <div className={styles.cards}>
        {cards.map((post, idx) => (
          <Card key={post.permalink} post={post} featured={idx === 0} />
        ))}
      </div>
      <div className={styles.allNews}>
        <Link className="button button--outline button--primary" to="/blog">
          See all news
        </Link>
      </div>
    </>
  );
}
export default FeatureBlogs;
