---
title: Rounds
description: Measurement rounds, their fixed conditions and what changed in each.
sidebar_position: 6
---

# Rounds

Results are measured in rounds. Within a round, three things stay fixed so that every tool is scored under the same conditions:

- Tool versions, pinned in `tools.lock`.
- Vulnerability databases, frozen on one day for all vulnerability tools (the `dbSnapshot` date).
- Ground truth, rechecked with `truth-check` before measuring.

## Where the official measurement runs

From the 2026-12 remeasurement on, the official measurement runs on the standard GitHub runner (`ubuntu-latest`, `linux/amd64`) through the `measure` workflow in the benchmark repository. Each tool runs as its own job, and the workflow also pins what the tools depend on besides their own version: the JDK, the Android SDK image, the Python and Go versions, and dependency caches warmed before measuring. Rerunning the workflow on the same round gives the same scores. Earlier rounds were measured on an operator's laptop. The steps of a round are shown in [How it works](./how-it-works.md#how-a-round-runs).

## Run record

The <LeaderboardLink>leaderboard</LeaderboardLink> shows the latest round. Its run record (`results/public/run-info.json`) lists the run date, the database snapshot and the pinned tool versions, and every result keeps the version that actually ran.

## Published rounds

| Round | DB snapshot | Fixtures | Version rule |
|---|---|---|---|
| 2026-12 | 2026-12-16 | 54 | latest stable release as of the snapshot date |
| 2026-11 | 2026-11-14 | 38 | latest stable release as of the snapshot date |
| 2026-10 | 2026-10-14 | 31 | latest stable release as of 2026-10-15 (exception to the 14-day rule of earlier rounds) |

### Tool versions

| Tool | 2026-10 | 2026-11 | 2026-12 |
|---|---|---|---|
| syft | 1.54.1 | 1.57.1 | 1.57.2 |
| grype | 0.120.1 | 0.121.3 | 0.122.1 |
| trivy | 0.76.0 | 0.76.2 | 0.77.0 |
| osv-scanner | 2.7.0 | 2.7.1 | 2.7.1 |
| osv-scalibr | 0.5.3 | 0.5.3 | 0.5.4 |
| cdxgen | 13.4.0 | 13.7.0 | 13.10.0 |
| ort | 96.0.0 | 99.0.0 | 101.0.0 |
| dependency-check | 13.0.0 | 13.0.0 | 13.1.0 |
| bomlens | 1.13.4 | 1.15.0 | 1.15.16 |
| scancode | 32.5.0 | 32.5.0 | 33.0.0 |

## Round notes

### 2026-12

These results replace the ones published on 2026-12-14, which were measured on an operator's laptop. They were published on 2026-12-17 without a review period. Neither tool maintainers nor external reviewers have checked them. If you find a wrong ground truth, [open an issue](https://github.com/sca-bench/sca-benchmark/issues/new/choose).

- Measured on the standard GitHub runner for the first time ([run 49776238302](https://github.com/sca-bench/sca-benchmark/actions/runs/49776238302)). All five vulnerability databases were frozen on 2026-12-16.
- Nine new fixtures: four real applications (bat, BookStack, Caddy, Saleor), four uber JARs and one Maven project whose dependency embeds other libraries.
- Ground truth: npm-vuln-transitive gained CVE-2026-137201, published on 2026-12-15. go-midsize dropped four modules whose code is not in the built binary.
- grype is no longer scored on components, because its output lists only packages with matched vulnerabilities.
- Of the 463 cells in both results, 35 have a different main metric. The 2026-12-14 results also lacked cdxgen, ORT, syft and osv-scalibr on six fixtures, and dependency-check on two. The [results summary](https://github.com/sca-bench/sca-benchmark/blob/main/reports/SUMMARY.md) (in Korean) lists every cell and its cause.
- The first run was discarded because our copy script dropped execute permissions on some fixtures. In the adopted run, the ORT and dependency-check jobs were rerun on the same commit and databases after returning empty Maven and Gradle results.
- Since the first 2026-12 measurement, every public fixture records its purpose, lockfile status, derivation and review, the scan target itself is not scored, and missing licenses are reported separately (`licenseMissing`).
- BomLens averages 0.99 on the 30 source fixtures that existed before and 0.78 on the 5 new ones; trivy averages 0.53 and 0.85. The summary lists every tool.
- cve-bin-tool was prepared but not measured, because its vulnerability database could not be built from NVD.

Correction: trivy's score on go-reach-called-bin (called vulnerabilities kept, 0) was wrong in rounds 2026-10 and 2026-11 and in the 2026-12-14 results. The benchmark ran trivy with the `fs` target, which does not read Go binaries, instead of `rootfs`. This was our error, not a trivy defect. The corrected score is 1.00.

Corrections of 2026-12-18 ([#31](https://github.com/sca-bench/sca-benchmark/pull/31)): an audit of all ten tools for errors on our side changed 18 cells. Tool limits and settings that belong to the recommended profile were left as they are.

- Scoring, from the kept raw output: Go module names are now compared case-insensitively, as the purl spec lowercases them (app-caddy component recall 0.948 to 1 for bomlens, cdxgen, dependency-check, ORT, OSV-SCALIBR and trivy). osv-scanner OS packages are named by the installed package (container-image 0.48 to 1, image-debian-backport 0.67 to 1). The app-bat ground truth gained the alias RUSTSEC-2026-0486 (osv-scanner vulnerability recall 0 to 1). cdxgen's model format names are recognized (aibom format accuracy 0.5 to 1).
- Execution, remeasured with the same databases ([run 50301530225](https://github.com/sca-bench/sca-benchmark/actions/runs/50301530225)): trivy no longer gets a Go module cache that only some fixtures had, so its license match on go-mod, go-midsize and go-vuln-subpackage goes from 1 to 0 and on app-caddy from 0.032 to 0. dependency-check now turns off Cargo Audit and PNPM Audit, which failed silently for lack of `cargo-audit` and `pnpm`. Its scores did not change.
- Not changed: ORT and cdxgen still score 0 on gradle-wrapper-legacy. That fixture measures whether a tool picks the JDK the Gradle wrapper needs.

Corrections of 2026-12-20 ([#33](https://github.com/sca-bench/sca-benchmark/pull/33)): the scanned project itself is now left out of scoring whatever purl type a tool gives it. ORT reports projects as pkg:gradle, pkg:pnpm and pkg:gomod, which did not match the project entries in the ground truth and counted as false positives. Precision changes in 8 ORT cells, 3 OSV-SCALIBR cells and 1 syft cell (for example ORT on pnpm-workspace 0.5 to 0.75 and on go-vuln-subpackage 0.833 to 1). The tool settings page now states how ORT is run: the analyzer and the CycloneDX reporter only, with no repository configuration.

Changes of 2026-12-20 ([#34](https://github.com/sca-bench/sca-benchmark/pull/34), [#35](https://github.com/sca-bench/sca-benchmark/pull/35)): category tables no longer have an overall column, because tools have values in different numbers of columns and the column averages could not be compared between tools. Each column is ranked on its own (see [Scoring](./scoring.md)). The license rules now tell `AND` from `OR` and keep AGPL apart from GPL. No score changed when rescored. The wording on which tools the reachability axis covers now matches the `tools` lists of the fixtures, also without changing any score.

Changes of 2026-12-27 ([#36](https://github.com/sca-bench/sca-benchmark/pull/36)): no score changed. The [results by tool](https://sca-bench.github.io/leaderboard/tools.html) page shows each tool's results, raw output and ground truth in one place. Outdated figures in the results summary, and the same figures above, were corrected. Nine rows of `scores.json` had a wrong or missing tool version.

Release of 2026-12-27 ([#37](https://github.com/sca-bench/sca-benchmark/pull/37)): the results, raw outputs and ground truth of this round, with the vulnerability database files that could be redistributed, are published as the release [round-2026-12](https://github.com/sca-bench/sca-benchmark/releases/tag/round-2026-12). No score changed. Summary cards on the leaderboard now show every tool tied at fourth place or better.

### 2026-11

- The version rule changed to the latest stable release as of the snapshot date.
- grype database built on 2026-11-13, trivy on 2026-11-14. dependency-check used NVD data from the same day.
- npm-vuln-pinned dropped one CVE after the advisory narrowed its affected range; image-debian-backport gained four.
- New fixture go-vuln-subpackage, with ground truth made from this snapshot.

### 2026-10

- First public round. Tool versions were pinned in `tools.lock` for the first time.
- grype and trivy databases built on 2026-10-13. dependency-check had no NVD API key and reused data last updated on 2026-06-28, about three and a half months older than the other tools.
- image-debian-backport gained 23 CVEs confirmed with the Debian security tracker.

Before going public, the benchmark froze two snapshots (2026-06-30 and 2026-07-03) to set up the procedure. Those runs are not on the leaderboard.

## How a snapshot is renewed

1. Freeze all vulnerability databases into a new directory. Older snapshots are kept for rescoring.
2. Recheck the fixtures with complete vulnerability ground truth against the new snapshot. CVEs that newly appear are confirmed with NVD, OSV or the distribution tracker and added if they apply, and `dbSnapshot` moves to the new date.
3. Remeasure the vulnerability axis.
4. Record the round.

After a round, a fixture audit lists for each fixture whether it meets the acceptance criteria and how scores spread across tools. A fixture on which every tool scores the same is marked as a baseline check, and its place in the next round is reviewed.
