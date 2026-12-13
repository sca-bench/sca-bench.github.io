/**
 * Closing band. Layout and styles come from the Trusted OSS home page (MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import styles from './styles.module.css';

function FinalCTA() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.band}>
          <h2 className={styles.title}>
            <Translate id="homepage.finalcta.title">
              Put your tool on the leaderboard
            </Translate>
          </h2>
          <p className={styles.subtitle}>
            <Translate id="homepage.finalcta.subtitle">
              A tool that emits CycloneDX JSON joins with a one-entry pull
              request, no code needed. Tools that cannot be rerun publicly can
              submit raw outputs, which the benchmark rescores itself.
            </Translate>
          </p>
          <div className={styles.ctas}>
            <Link className={styles.primary} to="/docs/submit">
              {translate({
                id: 'homepage.finalcta.cta',
                message: 'Submit your tool',
              })}
            </Link>
            <Link
              className={styles.secondary}
              href="https://github.com/sca-bench/sca-benchmark">
              {translate({
                id: 'homepage.finalcta.cta2',
                message: 'View on GitHub',
              })}
            </Link>
          </div>
          <p className={styles.note}>
            <Translate id="homepage.finalcta.note">
              Think a ground truth is wrong? Open a dispute with reproducible
              evidence, as described in the
            </Translate>{' '}
            <Link to="/docs/contributing" className={styles.noteLink}>
              <Translate id="homepage.finalcta.note.link">contributing guide</Translate>
            </Link>
            <Translate id="homepage.finalcta.note.suffix">.</Translate>
          </p>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
