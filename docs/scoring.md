---
title: Scoring metrics
description: How each axis is scored and how the leaderboard aggregates scores.
sidebar_position: 3
---

# Scoring metrics

Each tool output is normalized first: package URLs (purl) including type aliases, license identifiers and their aliases, and vulnerability identifiers. Then it is compared with the ground truth of the fixture, one axis at a time.

## Components {#components}

- Precision: the share of reported components that are in the ground truth.
- Recall: the share of ground truth components that the tool reported.
- F1: the harmonic mean of the two.

Precision is scored only where the ground truth lists the complete composition (`componentsComplete`). Components marked `scope: excluded` are removed before matching, and the scan target itself is never counted.

CycloneDX defines `scope: optional` as not needed at runtime. If a tool attaches it to a component that is really shipped, consumers that filter optional components (license notices, vulnerability gates) miss a real dependency. The match still counts, but the number of such components among true positives is reported separately as `scopeMislabeled`.

## Licenses {#licenses}

- Match rate: among the ground truth components that the tool found, the share whose license matches. Components the tool missed are already penalized on the component axis and are not counted twice.
- Matching is by license family. A tool that reports a classifier such as "BSD License" matches `BSD-3-Clause`. GPL and LGPL keep their version, because version 2 and version 3 differ legally. For an `OR` expression one term is enough; otherwise every term must be present.
- A missing license counts as wrong, because a person reading the SBOM has to check an empty field just like a wrong one. The number of missing licenses is shown separately (`licenseMissing`), since the cause and the fix differ.
- File-level license fixtures are the exception: there is no component axis, finding the license is the task, so licenses that were not found count as wrong.

## Vulnerabilities {#vulnerabilities}

- Recall: the share of ground truth CVEs that the tool reported.
- Precision: scored only when the ground truth is complete (`vulnComplete`), that is, it lists every applicable CVE for the pinned versions. With incomplete truth, real CVEs would show up as false positives and precision would mean nothing.
- Identifier aliases: some tools report a GHSA or a vendor identifier instead of a CVE. Each ground truth CVE carries curated aliases, and a match on an alias counts as a true positive. Identifiers that cannot be tied to a known alias remain false positives. Aliases supplied by the tool itself (grype's related vulnerabilities, osv-scanner's aliases) are used first.
- Remediation rate: among ground truth CVEs that have a fix version, the share for which the tool gave a fix version. CVEs without a fix are left out of the denominator, so unfixed entries (common in backported distribution packages) do not cap the rate.

SBOM generators that do not match vulnerabilities are not scored on this axis.

## SBOM quality {#sbom-quality}

This axis checks how well a tool's CycloneDX output fills the data fields of the CISA "2026 Minimum Elements for a Software Bill of Materials" (version 2.1, 2026-07-29). It does not compare against ground truth, so it is kept apart from the ground truth axes and appears in its own table. It is computed from the preserved raw outputs.

| CISA field | CycloneDX 1.6 location |
|---|---|
| Author | `metadata.authors` |
| Author Signature | `signature` |
| Data Format Name and Version | `bomFormat`, `specVersion` |
| Generation Context | `metadata.lifecycles` |
| Timestamp | `metadata.timestamp` |
| Tool Name and Version | `metadata.tools` |
| SBOM Version | `version`, `serialNumber` |
| Producer | `components[].supplier` or `manufacturer` |
| Hash Value and Algorithm | `components[].hashes[]` |
| Identifiers | `purl`, `cpe`, `swid`, `omniborId`, `swhid` (and purl syntax) |
| License | `components[].licenses` |
| Name, Version | `components[].name`, `version` |
| Dependency Relationship | `dependencies[]` |

CISA does not publish a mapping per format, so this mapping is the benchmark's own. The root component and file entries are excluded. The Overall value in the SBOM quality table is the average of these 16 items. Only presence is checked; whether the values are right is what the other axes measure.

## Reachability {#reachability}

A vulnerable version may be present while the affected function is never called, or the package is not linked at all. VEX marks such cases `not_affected`. This axis checks whether a tool gets that verdict right.

- Ground truth sets `affected` or `not_affected` per vulnerability, from the build (`go list -deps` for linked packages, `go tool nm` for symbols) and the affected functions in the OSV record.
- Called vulnerabilities kept: the share of `affected` entries that the tool kept. Below 100% means a real risk was hidden, so read this first.
- Uncalled vulnerabilities filtered: the share of `not_affected` entries that the tool filtered out. A filter counts only if the tool actually saw the package, so a tool that missed the package does not earn credit for silence.
- Scope: Go only for now, the ecosystem that the tools with call analysis all support.

## AI model files

The `aibom-model-files` fixture follows the model and security property clusters of the G7 "Software Bill of Materials for AI: Minimum Elements" (2026-05). Metrics are model detection, format identification, detection of unsafe serialization (files that execute code when loaded), and precision of the unsafe flag.

## Aggregation and ranking

Each axis column of a category table is the average over the fixtures that measure that axis. Since 2026-12-20 the leaderboard has no overall score that averages these columns. Before that, a category's overall score was the equal-weight average of the axis averages a tool had. Tools have values in different columns (a generator has no vulnerability column, a matcher has no license column), so the overall scores covered different axes and could not be compared between tools. In addition, reachability and AI model files would average columns that measure different things, and in a category with one column the overall score equals that column. A table is sorted by its first column (components in Dependencies), and each column is ranked on its own. The Overall value in the [SBOM quality](#sbom-quality) table remains: it is the average of 16 field items, not a score against ground truth.

A cell that a fixture does not measure is left out of the denominator. A cell that should have a result but has none counts as 0, so what a tool cannot do is not hidden from the average.

## Reading the numbers

- Read percentages with their denominators. Two out of three and twenty out of thirty are both 67%, but they weigh differently; fixture tables show the fraction.
- When a tool reports nothing, its precision is shown as N/A rather than 100%.
- Check the engine source before treating two equal scores as independent (see [shared engines](./methodology.md#shared-engines)).
- A remediation rate of 0 can come from the output format or the parser rather than from the tool not knowing fix versions.
