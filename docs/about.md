---
title: About
description: Neutrality principles, governance and licenses of SCA Bench.
sidebar_position: 10
---

# About

SCA Bench measures how accurately SCA tools describe what software actually ships, using ground truth derived from real builds, and publishes the results as an open leaderboard. The project lives in the [sca-bench](https://github.com/sca-bench) GitHub organization.

## Neutrality principles

The operator is a maintainer of OWASP BomLens, one of the measured tools. For that reason the principles below apply the same rules to every tool, BomLens included, and publish the raw output behind every score so that anyone can check it.

- No paid rankings. Listing and submission are free, and every tool is displayed under the same rules.
- Ground truth comes from builds and installs, never from tool output, and each ground truth file records how it was derived and reviewed. Every fixture has been checked by an independent re-derivation that did not see the ground truth. No reviewer outside the operator has checked it yet, and disputes with evidence are welcome.
- The operator uses the public fixtures and their published results to find and fix BomLens defects. For example, BomLens v1.15.14 (December 2026) fixes false positives and missed components first seen on seven public fixtures in round 2026-12. Other maintainers have the same files and raw outputs. Because this makes BomLens the tool most exposed to the public fixtures, each round publishes its average on existing fixtures next to its average on fixtures new to that round.
- Scoring axes come from public standards (such as the CISA SBOM minimum elements and the G7 minimum elements for AI SBOMs) and the published roadmap, not from the feature list of any one tool. Axes on which a maintainer's own tool does poorly are included in the same round.
- Each round measures the public releases of each tool as they are. Fixes made after seeing results go into the next round, and no single tool is remeasured within a round.
- Every raw output behind a score is published, along with the run record.
- Anyone can dispute a ground truth or a score with reproducible evidence, and the dispute is accepted when the evidence reproduces.
- Vendor submissions are labeled self-reported and kept apart from the reproducible ranking.

## Governance

The benchmark is maintained in the open in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark). Changes to fixtures, ground truth and scoring go through pull requests, and CI checks that committed scores match a rescore of the preserved raw outputs. Disputes and proposals are handled in public issues, using the templates described in [Contributing](./contributing.md). The maintainers decide disputes by the evidence standard described there and record the reasoning with the change.

## Talks

- December 17, 2026, OpenChain KWG Tooling & Legal meeting 31 (in Korean): [slides](pathname:///slides/2026-12-17-kwg/index.html), [PDF](pathname:///slides/2026-12-17-kwg/sca-bench-2026-12-17-kwg.pdf). Numbers are from the results published on December 14, 2026. The submission period has changed since the talk; see [Submit your tool](./submit.md).

## Licenses

- Benchmark code: [Apache License 2.0](https://github.com/sca-bench/sca-benchmark/blob/main/LICENSE).
- Ground truth (`expected/`) and scoring results (`results/public/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit them as "SCA Bench (sca-bench)" with a link to the repository. Raw tool outputs and vendor-submitted files are not covered by either license and keep their own terms.
- Third-party software inside `fixtures/` (for example the BusyBox executable, Go modules built into binaries, and the Gradle Wrapper) is used only as benchmark input and keeps its own license, listed in the repository's NOTICE.
- This website: code under Apache-2.0, documentation under CC BY 4.0. Its design layer (styles, theme components and the home page layout) is adapted from the [Trusted OSS](https://trustedoss.github.io) website under the MIT license; see the site's [NOTICE](https://github.com/sca-bench/sca-bench.github.io/blob/main/NOTICE).
