---
title: How it works
description: "The whole benchmark on one page, with diagrams: how a score is made, where the tools run, what each evaluation item measures, and how a round runs."
sidebar_position: 1.5
---

# How it works

This page shows the whole benchmark in four diagrams. Each section links to the page with the exact rules.

## How a score is made

![A fixture is scanned by 10 SCA tools, their outputs are normalized and scored against ground truth curated from the actual build, and the scores are published on the leaderboard](/img/how-it-works/flow.en.svg)

A fixture is a small test project with every input pinned: source code, a container image, a binary or a firmware file. Each tool scans the fixture at the version pinned in `tools.lock`.

Tools report the same thing in different forms, so their outputs are normalized first: packages to package URLs (purl), licenses to SPDX identifiers, and vulnerabilities to CVE identifiers with their aliases. Then each output is compared with the fixture's ground truth.

The ground truth is what the build for one target (usually `linux/amd64`) actually ships. It is curated from that build, reviewed separately from its author, and rebuilt by a script before every round to confirm it has not drifted. A tool that lists everything the manifest declares, including dependencies the build leaves out, loses precision. That is intended: an SBOM exists to describe what you shipped. See [Methodology](./methodology.md).

Scores, every raw tool output and the ground truth are all public, so anyone can rescore a round.

## Where the tools run

![The measure workflow on the standard GitHub runner: one job freezes the vulnerability databases, ten jobs each run one tool on a fresh runner, and a final job combines and checks the results](/img/how-it-works/where.en.svg)

Every tool runs on GitHub Actions, in the `measure` workflow of the [benchmark repository](https://github.com/sca-bench/sca-benchmark), on the standard runner (`ubuntu-latest`, `linux/amd64`). Results produced on anyone's own machine are not used for the public leaderboard.

1. One job freezes the five vulnerability databases on the same day and stores them as an artifact, so every tool that matches vulnerabilities uses the same data.
2. Each of the 10 tools then gets its own fresh runner, and the jobs run in parallel. A job installs the tool version pinned in `tools.lock`, loads the frozen databases, fills the Maven, Gradle and Go caches, then scans every fixture and keeps the raw output. Most tools run directly on the runner; BomLens runs inside its own container images, as it is meant to be used. Fixtures come from the benchmark repository, container images are pulled by their pinned sha256 hash, and builds fetch their packages from the public registries.
3. A last job merges the 10 results, compares them with the previous round (the gate) and runs the full test suite. The results are reviewed before anything is published.

Anyone can run the same workflow in a fork to reproduce the results. To rescore a round or measure it again on your own computer, follow [Reproducing the published results](https://github.com/sca-bench/sca-benchmark/blob/main/docs/reproduce.md). Vulnerability scores can differ if the databases are frozen on a different day.

## What each evaluation item measures

![Four evaluation items: components, licenses, vulnerabilities and reachability, each with what is fixed, what is compared and the metrics](/img/how-it-works/items.en.svg)

Each evaluation item fixes everything except the one thing it compares, so that a score difference has one cause. For example, the license item looks only at components the tool found, because missing components are already counted by the component item. Vulnerability precision is scored only on fixtures whose ground truth lists every applicable CVE; on the others only recall is scored. See [Scoring metrics](./scoring.md).

## How a round runs

![Six steps of a round: test plan, open comments, measurement on the standard GitHub runner, the gate, a 14-day review and publication](/img/how-it-works/round.en.svg)

Results are measured in rounds, once per quarter. Within a round, tool versions, vulnerability databases and ground truth do not change.

1. Test plan: the fixture list, tool versions and the database freeze date are published as an issue.
2. Comments open: anyone can comment on the test plan issue. The operator's policy is also to ask tool maintainers for comments on published results.
3. Measure: the vulnerability databases are frozen on one day, then each tool runs as a separate job on the standard GitHub runner (`ubuntu-latest`, `linux/amd64`). The workflow pins the rest of the environment as well, such as the JDK, the Android SDK image and warmed dependency caches, so that a rerun gives the same scores.
4. Gate: the combined results are compared with the previous round. A cell that is empty or dropped sharply cannot be published until the cause is recorded, for example a tool change or an environment failure.
5. Review: the draft results are public, and anyone can comment for 14 days. This step is skipped during the startup period, until the benchmark is better known. Disputes are accepted at any time after publication.
6. Publish: the leaderboard, the raw outputs, and the comments received with how each was handled.

Each round adds new fixtures, published after the tool versions are fixed. Each tool's average on the existing fixtures is shown next to its average on the new ones, because a tool tuned to the public set may do much better on fixtures it has already seen. New fixtures can also be harder, so a gap is a reason to look closer, not proof. See [Rounds](./rounds.md) and the [governance](https://github.com/sca-bench/sca-benchmark/blob/main/GOVERNANCE.md) document.
