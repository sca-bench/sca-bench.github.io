/**
 * Why section: the problem and what SCA Bench does about it.
 * Card layout and styles come from the Trusted OSS home page (MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import styles from './styles.module.css';

type Side = {
  id: string;
  badge: string;
  title: string;
  desc: string;
  points: string[];
  link?: {href: string; label: string};
};

const SIDES: Side[] = [
  {
    id: 'problem',
    badge: translate({id: 'homepage.why.problem.badge', message: 'The problem'}),
    title: translate({
      id: 'homepage.why.problem.title',
      message: 'SCA tools disagree',
    }),
    desc: translate({
      id: 'homepage.why.problem.desc',
      message:
        'Point two SCA tools at the same project and you often get two different component lists. Without a known answer, nobody can say which one is right.',
    }),
    points: [
      translate({
        id: 'homepage.why.problem.point1',
        message:
          'Without a lockfile, manifest parsers and build-aware tools report very different sets',
      }),
      translate({
        id: 'homepage.why.problem.point2',
        message:
          'Declared dependencies are not the same as what ends up in the shipped artifact',
      }),
      translate({
        id: 'homepage.why.problem.point3',
        message:
          'Public comparisons against ground truth from the actual build are rare',
      }),
    ],
  },
  {
    id: 'approach',
    badge: translate({id: 'homepage.why.approach.badge', message: 'The approach'}),
    title: translate({
      id: 'homepage.why.approach.title',
      message: 'A known answer for every input',
    }),
    desc: translate({
      id: 'homepage.why.approach.desc',
      message:
        'Each fixture comes with ground truth derived from a real build or install in a pinned container, plus a script anyone can rerun.',
    }),
    points: [
      translate({
        id: 'homepage.why.approach.point1',
        message: 'One variable per axis, so a score difference has one cause',
      }),
      translate({
        id: 'homepage.why.approach.point2',
        message: 'Tool versions and vulnerability databases frozen per round',
      }),
      translate({
        id: 'homepage.why.approach.point3',
        message: 'Raw outputs, ground truth and scoring code all published',
      }),
    ],
    link: {
      href: '/docs/methodology',
      label: translate({
        id: 'homepage.why.approach.link',
        message: 'How the ground truth is built',
      }),
    },
  },
];

function SideCard({badge, title, desc, points, link}: Side) {
  return (
    <div className={styles.card}>
      <span className={styles.badge}>{badge}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{desc}</p>
      <ul className={styles.points}>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      {link && (
        <Link to={link.href} className={styles.cardLink}>
          {link.label}
          <span aria-hidden="true"> →</span>
        </Link>
      )}
    </div>
  );
}

function Why() {
  return (
    <section className={styles.why}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            <Translate id="homepage.why.title">Why SCA Bench</Translate>
          </h2>
          <p>
            <Translate id="homepage.why.subtitle">
              An SBOM exists so you can respond to vulnerabilities in what you
              actually shipped. SCA Bench measures tools against that purpose.
            </Translate>
          </p>
        </header>
        <div className={styles.grid}>
          {SIDES.map(side => (
            <SideCard key={side.id} {...side} />
          ))}
        </div>
        <p className={styles.note}>
          <Translate id="homepage.why.note">
            SCA Bench is a neutral project: no paid rankings, and vendors use the
            same dispute process as everyone else.
          </Translate>{' '}
          <Link to="/docs/about" className={styles.noteLink}>
            <Translate id="homepage.why.note.link">Neutrality principles</Translate>
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Why;
