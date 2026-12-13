/**
 * Home hero. Layout and styles come from the Trusted OSS home page (MIT, see NOTICE).
 */

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import LeaderboardLink from '@site/src/components/LeaderboardLink';
import Ranking from '../Ranking';
import useRoundSummary from '../useRoundSummary';
import styles from './styles.module.css';

function Hero() {
  const s = useRoundSummary();
  const meta = [
    ...(s
      ? [
          translate(
            {id: 'homepage.hero.meta.fixtures', message: '{count} fixtures'},
            {count: s.fixtures},
          ),
          translate(
            {id: 'homepage.hero.meta.tools', message: '{count} open source tools'},
            {count: s.tools},
          ),
        ]
      : []),
    translate({id: 'homepage.hero.meta.raw', message: 'Raw outputs published'}),
    'Apache-2.0',
  ];
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.container)}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          {s?.round ? (
            <Translate id="homepage.hero.eyebrow" values={{round: s.round}}>
              {'Open SCA benchmark, round {round}'}
            </Translate>
          ) : (
            <Translate id="homepage.hero.eyebrow.noround">Open SCA benchmark</Translate>
          )}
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
          {s ? (
            <Translate
              id="homepage.hero.subtitle.content"
              values={{count: s.fixtures}}>
              {'SCA Bench runs software composition analysis (SCA) tools on {count} test projects and scores their output against human-curated ground truth taken from what the build actually ships. Every score links to the raw tool output it came from.'}
            </Translate>
          ) : (
            <Translate id="homepage.hero.subtitle.nocount">
              SCA Bench runs software composition analysis (SCA) tools on a set
              of test projects and scores their output against human-curated
              ground truth taken from what the build actually ships. Every score
              links to the raw tool output it came from.
            </Translate>
          )}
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
