---
title: Evaluate your tool
description: Score the SCA tool you use on your own computer and compare it with the published tools.
sidebar_position: 6.5
---

# Evaluate your tool

You can score any SCA tool on your own computer, commercial or open source, and see it next to the published tools. No account or registration is needed, and the benchmark sends nothing out.

## Get the benchmark

You need Git and [Node.js](https://nodejs.org) 20 or later.

```bash
git clone --depth 1 https://github.com/sca-bench/sca-benchmark
cd sca-benchmark
npm install
```

## Tools with a command line

Give the command in quotes. Write `{src}` where the project folder goes and `{out}` where the result file goes.

```bash
npm run try -- "my-tool scan {src} --format cyclonedx-json -o {out}"
```

This scans eight small projects, scores the results and writes a report. If the tool prints the result instead of writing a file, leave out `{out}`.

## Tools with only a web page

1. Run `npm run try`. It prepares eight small projects in `my-eval/inputs`, each as a folder and a `.zip`.
2. Scan a project with your tool, export the result, and save it in `my-eval/results` under the project's name, for example `java-maven.json`. One project is enough to start.
3. Run `npm run try` again to score it.

## Result formats

| Format | File | Notes |
|---|---|---|
| CycloneDX JSON | `.json` | Components, licenses and vulnerabilities |
| SPDX 2.x JSON | `.json` | Components and licenses |
| CSV | `.csv` | For tools that only export a spreadsheet. Needs a `purl` column, or `type`, `name` and `version` columns. `license` and `cve` are optional |

For Maven in a CSV, write the name as `group:artifact`. Types are `npm`, `pypi`, `maven`, `golang`, `cargo`, `composer`, `gem`, `nuget` and `conan`.

## Reading the result

Your tool's averages appear next to the published tools, calculated on the same projects. Open `my-eval/report.html` to see, for each project, what the tool missed and what it reported that is not in the shipped software. How each score is calculated is in [Scoring](./scoring.md).

Eight projects show strengths and weaknesses, not a ranking. Use `--all` for every source and JAR project, or `--only java-maven,py-pinned` for the ones closest to your work.

## Putting a tool on the leaderboard

You do not need to submit anything to evaluate a tool. Submitting is for people who develop or maintain a tool and want it listed.

| Your tool | What to do |
|---|---|
| Open source, and anyone can run it from a command line | Open a PR that adds [one entry](./submit.md#open-source-tools). We run the tool, so you do not send results |
| Needs a license or an account | Run `npm run try -- --submit`. It asks a few questions and builds `my-eval/submission.zip`. Attach it to a [new issue](https://github.com/sca-bench/sca-benchmark/issues/new?template=tool-add.md) |

`--submit` sends nothing by itself. Projects of an input type your tool supports score 0 if their result is missing, so run with `--all` first. Submitted scores and raw outputs are published and labeled as self-reported. The rules are in [Submit a tool](./submit.md).

If you use a commercial tool but do not develop it, check its license before sharing results. Some licenses restrict publishing benchmark results.
