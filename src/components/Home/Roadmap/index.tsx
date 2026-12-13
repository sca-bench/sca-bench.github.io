/**
 * How a measurement round works. Step card grid and styles come from the
 * Trusted OSS roadmap section (MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import useCycle from '../useCycle';
import glow from '../glow.module.css';
import styles from './styles.module.css';

type Step = {
  no: string;
  title: string;
  desc: string;
  href: string;
};

const STEPS: Step[] = [
  {
    no: '01',
    title: translate({id: 'homepage.round.s1.title', message: 'Design fixtures'}),
    desc: translate({
      id: 'homepage.round.s1.desc',
      message: 'Inputs where tools diverge, with one variable fixed per axis.',
    }),
    href: '/docs/fixtures',
  },
  {
    no: '02',
    title: translate({id: 'homepage.round.s2.title', message: 'Derive ground truth'}),
    desc: translate({
      id: 'homepage.round.s2.desc',
      message: 'Build or install in a pinned container and record what ships.',
    }),
    href: '/docs/methodology#ground-truth',
  },
  {
    no: '03',
    title: translate({id: 'homepage.round.s3.title', message: 'Review separately'}),
    desc: translate({
      id: 'homepage.round.s3.desc',
      message: 'A reviewer who did not write the truth derives it again.',
    }),
    href: '/docs/methodology#verification',
  },
  {
    no: '04',
    title: translate({id: 'homepage.round.s4.title', message: 'Pin tool versions'}),
    desc: translate({
      id: 'homepage.round.s4.desc',
      message: 'tools.lock fixes the release of every tool for the round.',
    }),
    href: '/docs/rounds',
  },
  {
    no: '05',
    title: translate({id: 'homepage.round.s5.title', message: 'Freeze vulnerability DBs'}),
    desc: translate({
      id: 'homepage.round.s5.desc',
      message: 'All vulnerability databases are snapshotted on the same day.',
    }),
    href: '/docs/methodology#vulnerability-db-snapshot',
  },
  {
    no: '06',
    title: translate({id: 'homepage.round.s6.title', message: 'Run every tool'}),
    desc: translate({
      id: 'homepage.round.s6.desc',
      message: 'Each tool scans each fixture it supports, as released.',
    }),
    href: '/docs/tools',
  },
  {
    no: '07',
    title: translate({id: 'homepage.round.s7.title', message: 'Score'}),
    desc: translate({
      id: 'homepage.round.s7.desc',
      message: 'Normalize identifiers and compare with the ground truth.',
    }),
    href: '/docs/scoring',
  },
  {
    no: '08',
    title: translate({id: 'homepage.round.s8.title', message: 'Publish'}),
    desc: translate({
      id: 'homepage.round.s8.desc',
      message: 'Leaderboard, raw outputs, ground truth and run record.',
    }),
    href: '/docs/rounds',
  },
];

function Roadmap() {
  const cycle = useCycle<HTMLOListElement>(STEPS.length);
  return (
    <section className={styles.roadmap}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            <Translate id="homepage.round.title">How a round works</Translate>
          </h2>
          <p>
            <Translate id="homepage.round.subtitle">
              Results are measured in rounds. Within a round the tool versions,
              the vulnerability databases and the ground truth stay fixed, so
              every tool is scored under the same conditions.
            </Translate>
          </p>
          <Link to="/docs/rounds" className={styles.agentLink}>
            <Translate id="homepage.round.link">Past rounds and their conditions</Translate>
            <span aria-hidden="true"> →</span>
          </Link>
        </header>
        <ol className={styles.grid} ref={cycle.ref}>
          {STEPS.map((step, i) => (
            <li key={step.no} className={styles.step}>
              <Link
                to={step.href}
                className={`${styles.stepCard} ${glow.glow} ${
                  cycle.current === i ? glow.active : ''
                }`}
                onMouseEnter={cycle.enter(i)}
                onMouseLeave={cycle.leave}
                onFocus={cycle.enter(i)}
                onBlur={cycle.leave}>
                <div className={styles.stepTop}>
                  <span className={styles.stepNo}>{step.no}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Roadmap;
