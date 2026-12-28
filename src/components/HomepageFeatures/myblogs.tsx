// SPDX-License-Identifier: MIT
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import { usePluginData } from "@docusaurus/useGlobalData";
import React from "react";
import { HERO_LINKS } from "../heroLinks";
import formatDate from "./formatDate";
import styles from "./styles.module.css";

const MAX_NEWS = 10;

type NewsItem = {
  title: string;
  permalink: string;
  date: string;
};

/** The latest posts, newest first; the plugin already sorts them. */
function News() {
  const { posts } = usePluginData("blog-list-plugin") as { posts: NewsItem[] };
  const news = posts
    .filter((post) => !HERO_LINKS.includes(post.permalink))
    .slice(0, MAX_NEWS);

  return (
    <aside className={styles.news}>
      <Heading as="h2" className={styles.newsHeader}>
        Recent News
      </Heading>
      <ul className={styles.newsList}>
        {news.map((post) => (
          <li key={post.permalink} className={styles.newsItem}>
            <Link to={post.permalink} className={styles.newsLink}>
              {post.title}
            </Link>
            <time className={styles.newsDate} dateTime={post.date}>
              {formatDate(post.date)}
            </time>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default News;
