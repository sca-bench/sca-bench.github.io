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

To compare several tools, give each one its own folder with `--dir`, for example `--dir eval-a`.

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

Eight projects show strengths and weaknesses, not a ranking. Use `--all` for every source and JAR project measured in the current round, or `--only java-maven,py-pinned` for the ones closest to your work.

If your tool scans a JAR file with a different command, add it with `--jar`:

```bash
npm run try -- "my-tool fs {src} -o {out}" --all --jar "my-tool jar {src} -o {out}"
```

## Putting a tool on the leaderboard

You do not need to submit anything to evaluate a tool. Anyone can ask for an open source tool to be listed. Results for a tool that needs a license or an account can be submitted only by its vendor or someone the vendor has authorized.

| Your tool | What to do |
|---|---|
| Open source, and anyone can run it from a command line | Open a PR that adds [one entry](./submit.md#open-source-tools). We run the tool, so you do not send results |
| Needs a license or an account | Run with `--all`, then run `npm run try -- --submit`. It asks a few questions, checks the files and builds `my-eval/submission.zip`. Attach it to a [new issue](https://github.com/sca-bench/sca-benchmark/issues/new?template=tool-add.md) |

`--submit` sends nothing by itself. Projects of an input type your tool supports score 0 if their result is missing, which is why `--all` comes first. A submission needs CycloneDX or SPDX files, not CSV. Submitted scores and raw outputs are published and labeled as self-reported. The rules are in [Submit a tool](./submit.md).

Submissions for the 2026-12 round, published on December 17, 2026, are open until the measurement of the next round starts. If you downloaded the benchmark before December 17, update it and run your tool again, because the projects and the database date changed.

If you use a commercial tool but do not develop it, check its license before sharing results. Some licenses restrict publishing benchmark results.
