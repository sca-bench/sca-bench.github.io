/**
 * Home axis cards: four entry points to the scoring axes. One card at a time
 * gets the glow highlight. Adapted from the Trusted OSS track cards (MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';

import useCycle from '../useCycle';
import glow from '../glow.module.css';
import styles from './styles.module.css';

type IconName = 'components' | 'licenses' | 'vulnerabilities' | 'quality';

function FeatureIcon({name}: {name: IconName}) {
  const p = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'components') {
    return (
      <svg {...p}>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    );
  }
  if (name === 'licenses') {
    return (
      <svg {...p}>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5M10 13h6M10 17h6" />
      </svg>
    );
  }
  if (name === 'vulnerabilities') {
    return (
      <svg {...p}>
        <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
        <path d="M12 8v4.5M12 15.5h.01" />
      </svg>
    );
  }
  return (
    <svg {...p}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  );
}

type Track = {
  id: string;
  icon: IconName;
  title: string;
  desc: string;
  href: string;
};

const TRACKS: Track[] = [
  {
    id: 'components',
    icon: 'components',
    title: translate({id: 'homepage.axis.components.title', message: 'Components'}),
    desc: translate({
      id: 'homepage.axis.components.desc',
      message:
        'Precision, recall and F1 against what the build actually links or installs.',
    }),
    href: '/docs/scoring#components',
  },
  {
    id: 'licenses',
    icon: 'licenses',
    title: translate({id: 'homepage.axis.licenses.title', message: 'Licenses'}),
    desc: translate({
      id: 'homepage.axis.licenses.desc',
      message:
        'License match rate on found components, with missing licenses shown apart.',
    }),
    href: '/docs/scoring#licenses',
  },
  {
    id: 'vulnerabilities',
    icon: 'vulnerabilities',
    title: translate({
      id: 'homepage.axis.vulnerabilities.title',
      message: 'Vulnerabilities',
    }),
    desc: translate({
      id: 'homepage.axis.vulnerabilities.desc',
      message:
        'Recall on a frozen DB, and precision where the truth lists every CVE.',
    }),
    href: '/docs/scoring#vulnerabilities',
  },
  {
    id: 'quality',
    icon: 'quality',
    title: translate({
      id: 'homepage.axis.quality.title',
      message: 'SBOM quality and reachability',
    }),
    desc: translate({
      id: 'homepage.axis.quality.desc',
      message:
        'CISA 2026 minimum elements, and VEX verdicts on called code.',
    }),
    href: '/docs/scoring#sbom-quality',
  },
];

function TrackCard({
  icon,
  title,
  desc,
  href,
  active,
  onEnter,
  onLeave,
}: Track & {active: boolean; onEnter: () => void; onLeave: () => void}) {
  return (
    <Link
      to={href}
      className={`${styles.card} ${glow.glow} ${active ? glow.active : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}>
      <span className={styles.icon}>
        <FeatureIcon name={icon} />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.desc}>{desc}</p>
    </Link>
  );
}

function AxisCards() {
  const cycle = useCycle<HTMLElement>(TRACKS.length);
  return (
    <nav
      className={styles.grid}
      ref={cycle.ref}
      aria-label={translate({
        id: 'homepage.axis.navLabel',
        message: 'Scoring axes',
      })}>
      {TRACKS.map((track, i) => (
        <TrackCard
          key={track.id}
          {...track}
          active={cycle.current === i}
          onEnter={cycle.enter(i)}
          onLeave={cycle.leave}
        />
      ))}
    </nav>
  );
}

export default AxisCards;
