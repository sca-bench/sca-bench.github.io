/**
 * Tools measured in the public track. Reuses the step card styles of the
 * roadmap section (from the Trusted OSS home page, MIT, see NOTICE).
 */

import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import styles from '../Roadmap/styles.module.css';

type Tool = {
  name: string;
  role: string;
  desc: string;
};

const generator = translate({id: 'homepage.tools.role.generator', message: 'SBOM generator'});
const matcher = translate({id: 'homepage.tools.role.matcher', message: 'Vulnerability matcher'});

const TOOLS: Tool[] = [
  {
    name: 'syft',
    role: generator,
    desc: translate({
      id: 'homepage.tools.syft.desc',
      message: 'Catalogs packages from manifests, images and binaries.',
    }),
  },
  {
    name: 'cdxgen',
    role: generator,
    desc: translate({
      id: 'homepage.tools.cdxgen.desc',
      message: 'CycloneDX generator that can resolve through the build.',
    }),
  },
  {
    name: 'trivy',
    role: `${generator}, ${matcher}`,
    desc: translate({
      id: 'homepage.tools.trivy.desc',
      message: 'Components, licenses and vulnerabilities from its own DB.',
    }),
  },
  {
    name: 'bomlens',
    role: `${generator}, ${matcher}`,
    desc: translate({
      id: 'homepage.tools.bomlens.desc',
      message: 'Build-resolving SBOM generator; vulnerabilities come from Trivy.',
    }),
  },
  {
    name: 'osv-scanner',
    role: matcher,
    desc: translate({
      id: 'homepage.tools.osvscanner.desc',
      message: 'Matches against OSV.dev; extraction by OSV-SCALIBR.',
    }),
  },
  {
    name: 'grype',
    role: matcher,
    desc: translate({
      id: 'homepage.tools.grype.desc',
      message: 'Matches with its own DB; packages come from embedded syft.',
    }),
  },
  {
    name: 'dependency-check',
    role: matcher,
    desc: translate({
      id: 'homepage.tools.dependencycheck.desc',
      message: 'OWASP tool that matches NVD data through CPE.',
    }),
  },
  {
    name: 'osv-scalibr',
    role: translate({id: 'homepage.tools.role.extractor', message: 'Component extractor'}),
    desc: translate({
      id: 'homepage.tools.osvscalibr.desc',
      message: 'Extraction engine with reach into images and binaries.',
    }),
  },
  {
    name: 'scancode',
    role: translate({id: 'homepage.tools.role.license', message: 'File license scanner'}),
    desc: translate({
      id: 'homepage.tools.scancode.desc',
      message: 'ScanCode Toolkit, detects licenses in source files.',
    }),
  },
  {
    name: 'ort',
    role: translate({id: 'homepage.tools.role.analyzer', message: 'Dependency analyzer'}),
    desc: translate({
      id: 'homepage.tools.ort.desc',
      message: 'OSS Review Toolkit, resolves with the host build tools.',
    }),
  },
];

function Tools() {
  return (
    <section className={styles.roadmap}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <h2>
            <Translate id="homepage.tools.title">Tools on the public leaderboard</Translate>
          </h2>
          <p>
            <Translate id="homepage.tools.subtitle">
              The public leaderboard lists only tools that anyone can rerun with
              the same version. Vendors of other tools can submit their own
              results as a separate, self-reported track.
            </Translate>
          </p>
          <Link to="/docs/tools" className={styles.agentLink}>
            <Translate id="homepage.tools.link">Tools and tracks</Translate>
            <span aria-hidden="true"> →</span>
          </Link>
        </header>
        <ul className={styles.grid}>
          {TOOLS.map(tool => (
            <li key={tool.name} className={styles.step}>
              <div className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <span className={styles.stepNo}>{tool.role}</span>
                </div>
                <h3 className={styles.stepTitle}>{tool.name}</h3>
                <p className={styles.stepDesc}>{tool.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Tools;
