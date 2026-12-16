---
title: Tools and tracks
description: Which tools are measured, and the difference between the public track and the self-reported track.
sidebar_position: 5
---

# Tools and tracks

## Public reproducible track

The public leaderboard lists only tools that anyone can run again with the same version and get the same result. All of them are open source and installed from the versions pinned in `tools.lock`.

| Tool | Role | Axes scored |
|---|---|---|
| [syft](https://github.com/anchore/syft) | SBOM generator | components, licenses |
| [cdxgen](https://github.com/CycloneDX/cdxgen) | SBOM generator, can resolve the build | components, licenses |
| [trivy](https://github.com/aquasecurity/trivy) | SBOM generator and vulnerability matcher | components, licenses, vulnerabilities |
| [bomlens](https://github.com/sktelecom/bomlens) | SBOM generator that resolves the build in containers, vulnerabilities through Trivy | components, licenses, vulnerabilities |
| [osv-scanner](https://github.com/google/osv-scanner) | vulnerability matcher (OSV.dev) | components, vulnerabilities |
| [grype](https://github.com/anchore/grype) | vulnerability matcher | components (vulnerable packages only), vulnerabilities |
| [dependency-check](https://github.com/dependency-check/DependencyCheck) | vulnerability matcher (NVD through CPE) | components, vulnerabilities |
| [osv-scalibr](https://github.com/google/osv-scalibr) | component extractor | components |
| [scancode](https://github.com/aboutcode-org/scancode-toolkit) | file-level license scanner | file licenses |
| [ort](https://github.com/oss-review-toolkit/ort) | dependency analyzer using host build tools | components, licenses |

Generators are not scored on the vulnerability axis. Tools that run the build need the ecosystem's build tools and runtimes; where a fixture requires something a tool cannot handle, the cell shows the error instead of being hidden.

Each tool is run as released. Improvements made after seeing a round's results are measured in the next round, and no single tool is remeasured within a round.

## Self-reported track

Some tools cannot be rerun by the public, for example because they need a license or an account. Their vendors can run the tool on the public fixtures themselves and submit the raw outputs. The benchmark rescores those outputs with its own code; vendors never compute their own scores. The results are published as a separate self-reported grade with the label "not independently reproduced", and they are never mixed into the reproducible ranking. See [Submit your tool](./submit.md).

## Existing and new fixtures

Tools can end up tuned to fixtures whose ground truth is public. To make that visible, each round adds new fixtures, and the leaderboard record shows each tool's average on the existing fixtures next to its average on the new ones. New fixtures are published only after the tool versions for the round are fixed, so no measured release can have been changed in response to them. A lower average on new fixtures is not proof of tuning, because new fixtures can also be harder. The operator sees new fixtures before they are published, and this remains a limit for BomLens.

## Candidates

Tools under consideration for later rounds, and why they are not in yet, are listed in the [Roadmap](./roadmap.md).
