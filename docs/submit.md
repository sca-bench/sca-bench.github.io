---
title: Submit your tool
description: How to add an open source tool to the public leaderboard, or submit self-reported results.
sidebar_position: 7
---

# Submit your tool

There are two paths. Open source tools that anyone can rerun join the public reproducible track. Tools that cannot be rerun publicly can submit self-reported results.

## Open source tools

If your tool emits CycloneDX JSON, no code is needed. Add one entry to `adapters/community-tools.json` in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) and open a pull request. If a pull request is hard for you, the "Tool listing request" issue template accepts the same information.

```json
{
  "tool": "example-sca",
  "kinds": ["source"],
  "produces": ["component", "license"],
  "install": "curl -sSfL https://example.com/install.sh | sh",
  "cmd": "example-sca scan {src} -o {out} --format cyclonedx-json",
  "output": "file"
}
```

| Field | Meaning |
|---|---|
| `tool` | Tool name in lower case (`[a-z0-9._-]`), used on the leaderboard and in raw file names |
| `kinds` | Supported inputs: `source`, `image`, `binary`, `firmware`, `sbom` |
| `produces` | Axes to score (default `component`, `license`). Generators are not scored on vulnerabilities |
| `install` | Install command, used only by the preview CI on an Ubuntu runner |
| `cmd` | Command line. The first token is the executable, `{src}` is the scan target and `{out}` the output path |
| `cmdByKind` | Optional command per input kind; `cmd` is used otherwise |
| `output` | `stdout` (default) or `file` when the tool writes CycloneDX to `{out}` |

What happens next:

1. You open the pull request with the entry.
2. CI installs the tool, runs it on every fixture and shows the scores as a table in the job summary. These are preview numbers; the vulnerability axis does not use the frozen database here.
3. After the merge, the operators include the tool in the next official run, and it appears on the leaderboard as reproducible.

Tools that do not emit CycloneDX, or that need special build preparation, need a dedicated adapter: implement `Adapter` in `adapters/<tool>.ts` and register it in `runner/registry.ts`.

## Self-reported results

For tools whose license or account terms make outside reruns hard, vendors run the tool themselves on the round's public fixtures and submit the raw outputs. The benchmark code scores them, and the result is published in a separate grade with a "Vendor self-reported, not independently reproduced" badge. The full rules are in [docs/vendor-submission.md](https://github.com/sca-bench/sca-benchmark/blob/main/docs/vendor-submission.md).

### The short way

`npm run try` runs your tool, fills in the manifest, checks the files and builds one zip to attach. See [Evaluate your tool](./evaluate.md#putting-a-tool-on-the-leaderboard).

### By hand

Use these steps when you also submit results for container images, or run the tool in your own pipeline. All commands run in a clone of [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) after `npm install`.

1. Get the inputs of the current round: `npx tsx runner/cli.ts submission prepare <inputs>`. It writes every fixture input to `<inputs>/<fixture>/` (remote sources are downloaded and checked against their sha256; images are given as a reference pinned by sha256 hash) and an `inputs.json` with each input's kind, build target, scored axes and hash. `submission inputs --out inputs.json` writes only the list.
2. Run your tool on every fixture of the input kinds it supports, with one configuration per input kind. Save one raw output per fixture as `<submission>/raw/<fixture>.<anything>.json`, in CycloneDX JSON or SPDX 2.x JSON. Vulnerabilities are read only from CycloneDX.
3. `npx tsx runner/cli.ts submission hash <submission>` creates `submission.json` with the sha256 of every raw. Fill in the remaining fields: tool, exact version, round, run date, environment, settings, axes, supported input kinds, vulnerability database date (for the vulnerability axis), contact, and the two confirmations `singleConfiguration` and `publicationConsent`.
4. `npx tsx runner/cli.ts submission check <submission>` validates the manifest and the raws, lists missing fixtures and unparseable files, and prints a preview score table. It writes nothing.
5. Open a "Tool listing request" issue and attach the submission directory as a zip, or a link to it.

Only the tool's vendor, or someone the vendor has authorized, can submit results. Submissions are accepted until the measurement of the next round starts, and later ones go into the next round. The run date and the vulnerability database date are shown with the scores. A fixture of a declared input kind without a raw scores 0, the same rule as for the tools we run.

### Verification and publication

1. The operators import the submission with `submission import`, which rescores the raws with the benchmark code. Vendors do not compute scores, and a submission with check errors is refused.
2. The scores, the manifest and the raw outputs are published. The result shows the version, round, run date, settings and the vulnerability database date with its difference from each fixture's snapshot.
3. Self-reported scores are kept under `<tool>@self-reported`, so they never replace results of a tool we run ourselves. Within a round, the latest valid submission replaces earlier ones, which are kept as history.

### Neutrality

- No paid rankings. Submission and publication are free, and ordering and display follow the same rules as for every other tool.
- Vendors dispute ground truth through the same process and with the same evidence standard as anyone else.
- If a submitted result differs sharply from the public tools and the benchmark needs to check why, the operators may confirm the cause before publishing and note it alongside the result.
