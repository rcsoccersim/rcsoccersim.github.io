// SPDX-License-Identifier: MIT
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {ABOUT_SIMULATOR, HOW_TO_PARTICIPATE} from '@site/src/components/heroLinks';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import PlayerDisc from '@site/src/components/PlayerDisc';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={clsx('container', styles.heroContent)}>
        <PlayerDisc className={clsx(styles.player, styles.playerLeft)} color="#ffd700" angle={0} />
        <PlayerDisc className={clsx(styles.player, styles.playerRight)} color="#f21616" angle={150} />
        <div>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroText}>
            Two teams of 11 autonomous agents play soccer on a simulated pitch.
            The league is a research and educational platform for multi-agent
            systems and artificial intelligence.
          </p>
          <div className={styles.buttons}>
            <Link
              className={clsx('button button--lg', styles.buttonPrimary)}
              to={HOW_TO_PARTICIPATE}>
              How to participate
            </Link>
            <Link
              className={clsx('button button--lg', styles.buttonSecondary)}
              to={ABOUT_SIMULATOR}>
              About the simulator
            </Link>
          </div>
        </div>
        <img
          className={styles.heroImage}
          src={useBaseUrl('/img/blog/ss2d.png')}
          alt="A 2D simulation match: yellow and red players on a green pitch, seen from above"
          width={1280}
          height={720}
        />
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout
      title={`Soccer Simulation 2D`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
