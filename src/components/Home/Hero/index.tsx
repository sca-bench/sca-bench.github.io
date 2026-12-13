/**
 * Home hero. Layout and styles come from the Trusted OSS home page (MIT, see NOTICE).
 */

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import LeaderboardLink from '@site/src/components/LeaderboardLink';
import Ranking from '../Ranking';
import styles from './styles.module.css';

function Hero() {
  const meta = [
    translate({id: 'homepage.hero.meta.fixtures', message: '45 fixtures'}),
    translate({id: 'homepage.hero.meta.tools', message: '10 open source tools'}),
    translate({id: 'homepage.hero.meta.raw', message: 'Raw outputs published'}),
    'Apache-2.0',
  ];
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.container)}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <Translate id="homepage.hero.eyebrow">
            Open SCA benchmark, round 2026-12
          </Translate>
        </p>
        <h1 className={styles.title}>
          <Translate id="homepage.hero.title.line1">
            How accurate is your SCA tool?
          </Translate>
          <br />
          <span className={styles.titleAccent}>
            <Translate id="homepage.hero.title.line2">
              Scored against the real build.
            </Translate>
          </span>
        </h1>
        <p className={styles.subtitle}>
          <Translate id="homepage.hero.subtitle.content">
            SCA Bench runs software composition analysis (SCA) tools on 45 test
            projects and scores their output against human-curated ground truth
            taken from what the build actually ships. Every score links to the
            raw tool output it came from.
          </Translate>
        </p>
        <div className={styles.ctas}>
          <LeaderboardLink className="button button--primary button--lg">
            {translate({
              id: 'homepage.hero.cta.leaderboard',
              message: 'View leaderboard',
            })}
          </LeaderboardLink>
          <Link
            className="button button--secondary button--lg"
            to="/docs/methodology">
            {translate({
              id: 'homepage.hero.cta.methodology',
              message: 'Read methodology',
            })}
          </Link>
        </div>
        <Ranking />
        <ul className={styles.meta}>
          {meta.map(item => (
            <li key={item} className={styles.metaItem}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Hero;
