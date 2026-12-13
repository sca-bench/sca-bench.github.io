---
title: Submit your tool
description: How to add an open source tool to the public leaderboard, or submit self-reported results.
sidebar_position: 7
---

# Submit your tool

There are two paths. Open source tools that anyone can rerun join the public reproducible track. Tools that cannot be rerun publicly can submit self-reported results.

## Open source tools

If your tool emits CycloneDX JSON, no code is needed. Add one entry to `adapters/community-tools.json` in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) and open a pull request. If a pull request is hard for you, the "tool add request" issue template accepts the same information.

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

For tools whose license makes outside reruns hard, vendors can run the tool themselves. Start with the "tool add request" issue and attach:

1. Run information: tool name and exact version, run date, a summary of the environment (OS and any settings that affect results), and, for the vulnerability axis, the date of the tool's vulnerability database. The difference from the benchmark snapshot is shown with the result.
2. Raw output per fixture, for all public fixtures or all fixtures of the input types the tool supports. CycloneDX JSON is preferred. Submitting raw output means agreeing to its publication, because the leaderboard publishes raw outputs.
3. A reproduction procedure: commands or settings that let a license holder get the same result with the same version.

### Verification and publication

1. The operators rescore the submitted raw outputs with the benchmark's normalization and scoring code. Vendors do not compute scores.
2. If the raw output cannot be parsed, the format is agreed and the vendor resubmits.
3. Published results show the tool name, version, run date and a "self-reported, not independently reproduced" badge, in a separate grade from the reproducible track.
4. Private holdout fixtures cannot be applied to submitted results, and the result says so.

### Neutrality

- No paid rankings. Submission and publication are free, and ordering and display follow the same rules as for every other tool.
- Vendors dispute ground truth through the same process and with the same evidence standard as anyone else.
- If a submitted result differs sharply from the public tools and the benchmark needs to check why, the operators may confirm the cause before publishing and note it alongside the result.
