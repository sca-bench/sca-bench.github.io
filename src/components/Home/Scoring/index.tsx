/**
 * What is scored and how: the four scoring axes next to the rescoring command.
 * The axis cards and the terminal card used to sit in the hero; the hero now
 * leads with the latest round ranking. Card and window styles come from the
 * Trusted OSS home page (MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

import AxisCards from '../Features';
import styles from './styles.module.css';

function Scoring() {
  return (
    <section className={styles.scoring}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            <Translate id="homepage.scoring.title">What is scored</Translate>
          </h2>
          <p>
            <Translate id="homepage.scoring.subtitle">
              Each tool output is compared with the ground truth on up to four
              axes. The scores can be recomputed from the published raw outputs.
            </Translate>
          </p>
        </header>
        <div className={styles.layout}>
          <AxisCards />
          <div className={styles.visual}>
            <div className={styles.window} aria-hidden="true">
              <div className={styles.windowBar}>
                <i />
                <i />
                <i />
                <span className={styles.windowTitle}>sca-bench/sca-benchmark</span>
              </div>
              <div className={styles.windowBody}>
                <p className={styles.cmd}>
                  <span className={styles.prompt}>$</span> npx tsx runner/cli.ts
                  score
                </p>
                <p className={styles.muted}>
                  <Translate id="homepage.hero.terminal.progress">
                    Rescoring preserved raw outputs against ground truth...
                  </Translate>
                </p>
                <p className={styles.gen}>
                  <span className={styles.check}>✓</span> results/public/scores.json
                </p>
                <p className={styles.gen}>
                  <span className={styles.check}>✓</span> results/public/outputs.json
                </p>
                <div className={styles.chips}>
                  <span>
                    <Translate id="homepage.hero.terminal.chip.components">
                      components
                    </Translate>
                  </span>
                  <span>
                    <Translate id="homepage.hero.terminal.chip.licenses">
                      licenses
                    </Translate>
                  </span>
                  <span>
                    <Translate id="homepage.hero.terminal.chip.vulnerabilities">
                      vulnerabilities
                    </Translate>
                  </span>
                  <span>SBOM</span>
                </div>
              </div>
            </div>
            <p className={styles.poweredBy}>
              <Translate id="homepage.hero.poweredBy">
                Scores come from the open benchmark code in
              </Translate>{' '}
              <Link
                href="https://github.com/sca-bench/sca-benchmark"
                className={styles.poweredByLink}>
                sca-bench/sca-benchmark
              </Link>
              <Translate id="homepage.hero.poweredBy.suffix">
                . Anyone can rerun the scoring on the published raw outputs.
              </Translate>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Scoring;
