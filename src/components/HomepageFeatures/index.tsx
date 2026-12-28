// SPDX-License-Identifier: MIT
import styles from './styles.module.css';
import News from './myblogs';
import React from 'react';
import FeatureList from './featureBlogs';

export default function HomepageFeatures(): JSX.Element {
  return (
    <div className={styles.features}>
      <section>
        <FeatureList />
      </section>
      <News />
    </div>
  );
}
