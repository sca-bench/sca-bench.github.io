---
title: Methodology
description: How ground truth is defined and verified, and which variables are fixed for each axis.
sidebar_position: 2
---

# Methodology

## Ground truth is the actual build {#ground-truth}

The ground truth for a fixture is the result of actually building it for a stated target, such as `linux/amd64`: the components that are really linked or installed into the shipped artifact. This follows from the purpose of an SBOM, which is to know what is inside the software you shipped so you can respond to vulnerabilities.

Scanning source code together with the build is the most accurate way to learn that composition. Reverse analysis of a finished container image or binary is a fallback for when no source is available, so image and binary fixtures form a secondary axis.

Some consequences of this rule:

- Tools that resolve the build report only what is linked, and score well on precision.
- Tools that read only the manifest report a superset of declared dependencies. Components that the build does not include count as false positives. For example, the `go-mod` fixture declares a Windows-only transitive module (`mousetrap`) that is not linked into a Linux build. This is a fair result against the purpose, not a claim that the tool misread the source.
- Platform-conditional dependencies that are not linked are left out of the component inventory. Whether a linked package is actually called is a separate question, handled by the reachability axis.
- The scan target itself is not scored. The main module of a source fixture is listed in `rootPurls`, and an image fixture's own `pkg:oci` entry is matched by its pinned sha256 hash.
- Components that a tool marks `scope: excluded` in CycloneDX (test or build only) are removed from scoring for every tool, because the tool itself says they are not shipped.

## One variable per axis

When a lockfile is present, most tools produce the same component list and the comparison says little. So each fixture is designed for the axis it targets:

- Component completeness and over-reporting: measured on inputs where tools diverge, such as source without a lockfile, binaries and firmware.
- License accuracy: components are fixed (for example with a lockfile) and only licenses vary.
- Vulnerability accuracy and remediation: vulnerable versions are pinned and the vulnerability databases are frozen to one snapshot.

Each ground truth file records its `lockfile` status as `present`, `absent` or `n/a`. A test fails if a lockfile or install output slips into a fixture marked `absent`.

## Verifying the ground truth {#verification}

Ground truth comes from builds and installs, not from tool output. Since round 2026-12, every public fixture records:

- `purpose`: which tool difference the fixture is meant to expose.
- `lockfile`: whether a lockfile is present, deliberately absent, or not applicable.
- `derivation`: how the truth was derived, the fixed environment (container image sha256 hash and tool versions), the script to rerun (`truth/<fixture>/derive.sh`) and the date.
- `review`: who reviewed it and how.

The derive script copies the fixture to a temporary location, builds or installs it inside the pinned image, and lists the components that end up in the artifact. The `truth-check` command compares that list with the ground truth, so the truth can be checked again every round.

In round 2026-12 the review was done by agents kept separate from the author. For the 38 existing fixtures, an agent that had not seen the ground truth wrote the derive scripts from the fixture alone, and all 38 matched. For new fixtures, one agent wrote the truth and another derived components and vulnerabilities from scratch without seeing it. Where they differed, a third agent whose only job was to argue against the result judged the evidence, and the reasoning is kept in the ground truth notes. When a person rechecks a fixture, the `review` field is updated.

Vulnerability ground truth is marked complete (`vulnComplete`) only when it lists every applicable CVE for the pinned versions. Tool outputs are never used as truth, but where several tools agree on a CVE that the truth lacks, it is checked against OSV, NVD or the distribution tracker and added if it applies.

## Vulnerability database snapshot {#vulnerability-db-snapshot}

Vulnerability tools ship their own databases, which by default are current as of the run. If a new CVE is added after the ground truth was curated, precision drops for no real reason. Past databases generally cannot be reconstructed, so the benchmark freezes the databases of all vulnerability tools (grype, trivy, osv-scanner and dependency-check) on the same day and reuses that snapshot for the whole round.

Each new snapshot follows the same order: freeze into a new directory, recheck the complete vulnerability fixtures against it (adding newly applicable CVEs and updating `dbSnapshot`), remeasure, then record the round. bomlens matches vulnerabilities with the Trivy inside its own container image. It is given a copy of the same frozen Trivy database that trivy reads, with database updates turned off, so the two match against the same data. Its Go vulnerability database is frozen with the snapshot from round 2027 onward; in round 2026-12 it was the one bundled in the bomlens 1.15.13 image, released the day before the snapshot.

## Tool version pinning

Each round pins every tool version in `tools.lock`, and `scripts/install-tools.sh` installs them into a path separate from any global install. The run record keeps the pinned list (`run-info.json`) and each result keeps the version that actually ran (`outputs.json`), so a mismatch is visible.

Since round 2026-11 the rule is the latest stable release as of the database freeze date. Up to 2026-10 the rule was the latest release that was at least 14 days old, to avoid releases made right after a supply chain incident; it was dropped because it kept the leaderboard 2 to 4 weeks behind. Security advisories for each release are checked at install time, and checksums are verified where the publisher provides them.

## Shared engines

Some tools use another tool as their backend. When two tools share an engine, matching scores are not independent confirmation.

| Tool | Components and licenses | Vulnerabilities | Remediation (fix version) |
|---|---|---|---|
| syft | own parsers | none | none |
| cdxgen | own, can run the build | none | none |
| trivy | own | own (Trivy DB) | not collected (see below) |
| bomlens | own (cdxgen and build preparation) | Trivy | Trivy |
| osv-scanner | OSV-SCALIBR | OSV.dev | OSV.dev |
| osv-scalibr | own extraction engine | none | none |
| grype | embedded syft (vulnerable packages only) | own DB | own |
| dependency-check | own (limited) | NVD through CPE | NVD |

- bomlens and trivy share the vulnerability engine and database, so agreement between them on vulnerabilities is not independent.
- grype lists only packages that have a vulnerability, so its component recall reflects vulnerable packages, not a full inventory.
- osv-scanner and osv-scalibr share an extraction engine.
- The trivy adapter reads CycloneDX output, which does not carry fix versions through the benchmark parser, so trivy's remediation rate is 0 even though the engine knows fix versions. This is a parser limitation, not an engine difference.

## Limitations

- A frozen snapshot means the same cache is shared from that day on. It does not restore a database to an arbitrary past date.
- osv-scanner's offline database covers only the ecosystems present in the scan targets.
- Reachability covers Go only for now.
- Snippet matching of copied open source code has no fixture yet, because the tools that do it depend on an external knowledge base and are hard to rerun under the same conditions.

The full methodology, in Korean, is in [docs/methodology.md](https://github.com/sca-bench/sca-benchmark/blob/main/docs/methodology.md) of the benchmark repository.
