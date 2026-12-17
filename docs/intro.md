---
title: Introduction
description: What SCA Bench is, what it measures, and where to start.
sidebar_position: 1
slug: /
---

# Introduction

SCA Bench is a neutral benchmark for software composition analysis (SCA) tools. It runs each tool on a set of test projects called fixtures, compares the output with ground truth derived from the actual build, and publishes the scores as a public <LeaderboardLink>leaderboard</LeaderboardLink>.

The benchmark code, the fixtures, the ground truth and every raw tool output are open source under Apache-2.0 in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark).

## Why a benchmark

Different SCA tools often report different components for the same project. Some read only the manifest and list every declared dependency. Others resolve the build and list what is actually linked or installed. Without a known answer you cannot tell which output is closer to the truth, and public comparisons against ground truth from the actual build are rare.

SCA Bench provides that known answer. An SBOM (software bill of materials) exists so that you can respond to vulnerabilities in the software you shipped, so the ground truth is the composition of the shipped artifact: what the build for a stated target really contains.

## What is measured

Scores are grouped into axes. Each axis fixes the other variables so that a score difference has one cause.

| Axis | Question | Main metrics |
|---|---|---|
| Components | Did the tool find what the build ships, and only that? | precision, recall, F1 |
| Licenses | For the components it found, is the license right? | match rate, missing count |
| Vulnerabilities | Did it report the CVEs that apply, and how to fix them? | recall, precision (complete truth only), remediation rate |
| SBOM quality | Does the CycloneDX output fill the CISA 2026 minimum elements? | coverage per field |
| Reachability | Does a VEX verdict keep called vulnerabilities and filter uncalled ones? | kept rate, filtered rate |

See [Scoring metrics](./scoring.md) for the exact rules.

## Current status

The latest round is 2026-12, with a vulnerability database snapshot taken on 2026-12-16. It covers 54 fixtures (41 source, 3 container image, 8 binary, 2 firmware) and 10 open source tools: syft, cdxgen, trivy, bomlens, osv-scanner, grype, dependency-check, osv-scalibr, scancode and ort. Twelve fixtures have complete vulnerability ground truth. See [Rounds](./rounds.md) for the fixed conditions of each round.

## Where to go next

- To read scores: open the <LeaderboardLink>leaderboard</LeaderboardLink>. It starts with a short guide to reading it.
- To see the whole process in diagrams: [How it works](./how-it-works.md).
- To understand how ground truth is built: [Methodology](./methodology.md).
- To see the test inputs: [Fixtures](./fixtures.md).
- To add your tool: [Submit your tool](./submit.md).
- To report a wrong ground truth or propose a fixture: [Contributing](./contributing.md).
