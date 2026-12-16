---
title: Roadmap
description: Candidate fixtures, tools and leaderboard improvements for later rounds.
sidebar_position: 9
---

# Roadmap

The benchmark grows round by round. This page summarizes the plans in the benchmark repository's `docs/roadmap-*.md` and what is already done.

## Done recently

- Source fixtures with complete vulnerability ground truth for Maven, Python and npm transitive dependencies (round 2026-12).
- A license fixture that fixes components with a lockfile and varies only the license metadata (license-metadata-hard).
- A mid-size real program (go-midsize, 68 linked modules) and C/C++ with Conan (cpp-conan).
- An official OpenWrt firmware image (firmware-openwrt).
- Ground truth records with derive scripts and separate review for every public fixture.

## Fixtures

- Mid-size real projects for npm, Python and Maven or Gradle: 100 to 500 components, pinned to a commit, with a build that reproduces in a pinned container.
- Copied open source code: library source files copied into a project tree, whole files and partial functions. This waits for a tool that can be rerun under the same conditions, because snippet matching tools depend on an external knowledge base.
- C/C++ without a package manager, as a control for cpp-conan.
- Reachability for Java and JavaScript, once at least two tools that judge reachability support those ecosystems.

## Tools

- cve-bin-tool for binaries and firmware, once its vulnerability database can be frozen from NVD.
- bomber, a matcher that takes an existing SBOM as input, together with a fixture for that axis.
- OWASP AIBOM Generator, together with a fixture based on Hugging Face model cards and dataset lineage (it takes model IDs, not local files).
- FOSSology as a second file-level license scanner.
- Commercial tools only through the self-reported track.

## Leaderboard

- Changes between rounds: show what went up or down since the previous round and why.
- A fixture filter, if readers need it beyond the guide by input type.

The leaderboard will not change how scores are computed (that belongs to the methodology), will not load a heavy front-end framework, and will not show results from tools that cannot be rerun in the reproducible track.

## Operations

- Keep refreshing the vulnerability database snapshot each round, with the complete vulnerability fixtures rechecked first.
- Add new types of public fixtures every round, so that existing and new fixtures can be compared.
