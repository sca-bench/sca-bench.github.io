---
title: Contributing
description: How to propose fixtures, dispute ground truth and change the benchmark code.
sidebar_position: 8
---

# Contributing

Contributions happen in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark). The repository has issue templates for the three most common cases: tool add request, fixture proposal and ground truth dispute.

## Add a tool

See [Submit your tool](./submit.md). A tool that emits CycloneDX joins with one manifest entry.

## Propose a fixture

Fixture proposals are welcome, especially inputs where tools are likely to diverge. A fixture lives in `fixtures/<name>/` with its ground truth in `expected/<name>.json`. Decide whether to include a lockfile based on the axis it targets (see [Methodology](./methodology.md)). A new fixture needs:

- `purpose`, `lockfile`, `derivation` and `review` fields in its ground truth.
- A derive script (`truth/<fixture>/derive.sh`) that builds or installs a copy in a pinned container and lists what ships.
- A review that is separate from the author of the ground truth.

## Dispute a ground truth

If you think a ground truth is wrong, open a "ground truth dispute" issue with your evidence.

- Standard: the ground truth is the actual build result (the shipped composition), and vulnerabilities are judged as of the `dbSnapshot` date. Only reproducible evidence counts: build logs that can be rerun, distribution security trackers, NVD or OSV records, or the original text of file headers. The derivation recorded in each ground truth file is the starting point.
- Who decides: the benchmark maintainers. Vendors use the same process and the same standard.
- If accepted, the ground truth is corrected and rescored, with the reason recorded in the file notes and the pull request. If rejected, the issue gets an answer with the reasons.

## Change code or ground truth

Run the type check and tests before opening a pull request; CI runs the same checks:

```bash
npm ci
npm run check
```

A pull request that changes scoring logic (`core/`) or ground truth (`expected/`) must regenerate the committed scores in the same pull request. `npm run score` rescores the preserved raw outputs into `results/public/`. CI rescores them again and fails if the result differs from the committed scores, so a missed regeneration is caught.

## This website

The site source is in [sca-bench/sca-bench.github.io](https://github.com/sca-bench/sca-bench.github.io). English pages are in `docs/`, Korean pages in `i18n/ko/`. Each page has an edit link at the bottom.
