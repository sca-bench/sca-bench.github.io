/**
 * Latest round summary as code cards. Card design comes from the Trusted OSS
 * showcase (MIT, see NOTICE). The previews are excerpts of files in the
 * benchmark repository at round 2026-12.
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import styles from './styles.module.css';

const REPO = 'https://github.com/sca-bench/sca-benchmark/blob/main';

type Shot = {
  id: string;
  href: string;
  file: string;
  preview: string;
  caption: string;
};

const SHOTS: Shot[] = [
  {
    id: 'run-info',
    href: `${REPO}/results/public/run-info.json`,
    file: 'run-info.json',
    preview: `{
  "dbSnapshot": "2026-12-13",
  "toolsLock": {
    "syft": "1.57.2",
    "trivy": "0.77.0",
    "osv-scanner": "2.7.1",
    "cdxgen": "13.9.0", ...
  }
}`,
    caption: translate({
      id: 'homepage.showcase.runinfo.caption',
      message:
        'Round record: vulnerability DB snapshot date and the pinned version of every tool',
    }),
  },
  {
    id: 'expected',
    href: `${REPO}/expected/go-mod.json`,
    file: 'expected/go-mod.json',
    preview: `{
  "fixture": "go-mod",
  "buildTarget": "linux/amd64",
  "components": [
    "pkg:golang/.../cobra@v1.8.0",
    "pkg:golang/.../pflag@v1.0.5"
  ],
  "fpReasons": [
    "mousetrap: windows only"
  ]
}`,
    caption: translate({
      id: 'homepage.showcase.expected.caption',
      message:
        'Ground truth: what the linux/amd64 build links, and why a declared dependency is excluded',
    }),
  },
  {
    id: 'raw',
    href: 'https://github.com/sca-bench/sca-benchmark/tree/main/results/public/raw',
    file: 'results/public/raw/',
    preview: `go-mod__cdxgen.rawbom.json
go-mod__syft.rawbom.json
go-mod__trivy.rawbom.json
go-mod__osv-scanner.rawbom.json
...
294 raw outputs, 45 fixtures`,
    caption: translate({
      id: 'homepage.showcase.raw.caption',
      message:
        'Raw outputs: every score on the leaderboard links back to the file it came from',
    }),
  },
];

function ShotFigure({shot}: {shot: Shot}) {
  return (
    <figure className={styles.shot}>
      <Link to={shot.href} className={styles.frame}>
        <div className={styles.bar}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.file}>{shot.file}</span>
        </div>
        <pre className={styles.preview}>
          <code>{shot.preview}</code>
        </pre>
      </Link>
      <figcaption className={styles.caption}>{shot.caption}</figcaption>
    </figure>
  );
}

function Showcase() {
  return (
    <section className={styles.showcase}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            <Translate id="homepage.showcase.title">Latest round: 2026-12</Translate>
          </h2>
          <p>
            <Translate id="homepage.showcase.subtitle">
              45 fixtures (36 source, 3 container image, 4 binary, 2 firmware),
              10 open source tools, vulnerability DB snapshot of 2026-12-13.
              Seven fixtures have complete vulnerability ground truth, so they
              also score vulnerability precision.
            </Translate>
          </p>
        </header>
        <div className={styles.grid}>
          {SHOTS.map(shot => (
            <ShotFigure key={shot.id} shot={shot} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Showcase;
