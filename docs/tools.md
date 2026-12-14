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

## Private holdout fixtures

To catch tools tuned to the public fixtures, the operators keep private fixtures of the same types. The same tools run on them and the results are compared with the public average; a public average well above the holdout average (0.2 or more) is flagged as a sign of overfitting. From 2027, each round publishes BomLens's gap between the two averages, because the operator also uses the public fixtures to fix BomLens (see [About](./about.md)). Holdout inputs, ground truth and other individual scores are not published, since publishing them would remove the safeguard. Holdout checks cannot apply to vendor submissions, and such results say so.

## Candidates

Tools under consideration for later rounds, and why they are not in yet, are listed in the [Roadmap](./roadmap.md).
