/**
 * Latest round summary as code cards. Card design comes from the Trusted OSS
 * showcase (MIT, see NOTICE). The previews are excerpts of files in the
 * benchmark repository; the counts and versions come from the latest round
 * summary when it was generated.
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import useRoundSummary, {type RoundSummary} from '../useRoundSummary';
import styles from './styles.module.css';

const REPO = 'https://github.com/sca-bench/sca-benchmark/blob/main';

type Shot = {
  id: string;
  href: string;
  file: string;
  preview: string;
  caption: string;
};

function shots(s: RoundSummary | null): Shot[] {
  const lock = s
    ? Object.entries(s.toolsLock)
        .map(([k, v]) => `    "${k}": "${v}"`)
        .join(',\n')
    : '    "syft": "..."';
  return [
  {
    id: 'run-info',
    href: `${REPO}/results/public/run-info.json`,
    file: 'run-info.json',
    preview: `{
  "dbSnapshot": "${s?.dbSnapshot ?? '...'}",
  "toolsLock": {
${lock}, ...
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
...${s ? `\n${s.rawOutputs} raw outputs, ${s.fixtures} fixtures` : ''}`,
    caption: translate({
      id: 'homepage.showcase.raw.caption',
      message:
        'Raw outputs: every score on the leaderboard links back to the file it came from',
    }),
  },
  ];
}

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
  const s = useRoundSummary();
  return (
    <section className={styles.showcase}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            {s?.round ? (
              <Translate id="homepage.showcase.title" values={{round: s.round}}>
                {'Latest round: {round}'}
              </Translate>
            ) : (
              <Translate id="homepage.showcase.title.noround">Latest round</Translate>
            )}
          </h2>
          {s && (
            <p>
              <Translate
                id="homepage.showcase.subtitle"
                values={{
                  fixtures: s.fixtures,
                  source: s.byKind.source,
                  image: s.byKind.image,
                  binary: s.byKind.binary,
                  firmware: s.byKind.firmware,
                  tools: s.tools,
                  snapshot: s.dbSnapshot ?? '',
                  complete: s.vulnComplete,
                }}>
                {'{fixtures} fixtures ({source} source, {image} container image, {binary} binary, {firmware} firmware), {tools} open source tools, vulnerability DB snapshot of {snapshot}. {complete} fixtures have complete vulnerability ground truth, so they also score vulnerability precision.'}
              </Translate>
            </p>
          )}
        </header>
        <div className={styles.grid}>
          {shots(s).map(shot => (
            <ShotFigure key={shot.id} shot={shot} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Showcase;
