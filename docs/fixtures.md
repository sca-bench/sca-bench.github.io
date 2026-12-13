---
title: Fixtures
description: The 45 test inputs of round 2026-12, grouped by ecosystem and input type.
sidebar_position: 4
---

# Fixtures

A fixture is a test input with its ground truth. Fixtures are designed so that tools diverge: with a lockfile most tools converge and the comparison says little, while without one, or in ecosystems where only the build resolves transitive dependencies (Gradle, Go and others), the difference between build-aware tools and manifest parsers shows.

Round 2026-12 has 45 fixtures: 36 source, 3 container image, 4 binary and 2 firmware. Seven of them have complete vulnerability ground truth (`vulnComplete`) and also score vulnerability precision. Each fixture is in `fixtures/<name>/` with its ground truth in `expected/<name>.json`.

The lockfile column shows whether a lockfile is present, deliberately absent, or not applicable.

## JavaScript (npm, Bun, pnpm)

| Fixture | Lockfile | What it tests |
|---|---|---|
| node-lock | present | Baseline: with a lockfile, generators converge |
| npm-nolock | absent | Control for node-lock; manifest parsers find nothing without a lockfile, install-based tools resolve transitive dependencies |
| npm-nonshipped | present | Production dependencies only; dev dependencies and manifests under `examples/` and `test/` are false positives |
| npm-vuln-pinned | present | Vulnerability precision with lodash pinned, CVEs with curated GHSA aliases (complete) |
| npm-vuln-transitive | present | Vulnerabilities only in transitive dependencies; a dev dependency's CVE is a false positive (complete) |
| bun-lock | present | Reading the text `bun.lock` format, dev dependencies excluded |
| pnpm-workspace | present | pnpm workspace with two packages, root dev dependencies excluded |

## Python

| Fixture | Lockfile | What it tests |
|---|---|---|
| py-pinned | absent (direct pins only) | Transitive resolution when only direct dependencies are pinned |
| py-range | absent (ranges) | Range lower bound versus the version actually installed |
| py-vuln-pinned | present (`==` pins) | Vulnerability precision for PyPI, with fix version boundaries and a same-name package in another ecosystem as traps (complete) |
| uv-lock | present | The `uv.lock` format, dev group excluded |
| license-metadata-hard | present | Licenses only: empty, non-standard, conflicting with the LICENSE file, exceptions and dual licenses |

## Java (Maven, Gradle, Android)

| Fixture | Lockfile | What it tests |
|---|---|---|
| java-maven | absent (pom) | Manifest parsing versus build analysis, includes Log4Shell |
| maven-duplicate-dependency | absent (pom) | A POM that declares the same dependency twice; Maven 3.9 resolves it with a warning |
| maven-scope-mix | absent (pom) | compile, optional, provided, system and test scopes; truth is the war's `WEB-INF/lib` |
| maven-vuln-pinned | absent (pom) | Vulnerability precision and recall, two CVEs only reachable through a transitive dependency, a test-scope CVE as a trap (complete) |
| gradle-nolock | absent | Transitive detection in a build-dependent ecosystem |
| gradle-lock | present | Control for gradle-nolock; with a lock, tools converge |
| gradle-samename-subproject | absent | Root and subproject share the same name, group and version |
| gradle-distinct-subproject | absent | Control: only the root name differs |
| gradle-toolchain25 | absent | Build that declares a Java 25 toolchain |
| gradle-wrapper-legacy | absent | Gradle 6.9.4 wrapper that needs JDK 11 to resolve |
| android-app | absent | Release APK after R8 shrinking; 14 resolved but fully shrunk artifacts are false positives |
| android-flavor | absent | Product flavors; the truth is the free release variant, a paid-only dependency is a trap |

## Go

| Fixture | Lockfile | What it tests |
|---|---|---|
| go-mod | present (go.sum) | A Windows-only transitive module that a Linux build does not link |
| go-midsize | present (go.sum) | A real program with 68 linked modules; unlinked modules in go.sum are false positives |
| go-vuln-subpackage | present (go.sum) | Advisories per subpackage of one module, a GHSA without a CVE alias (complete) |
| go-reach-called | present (go.sum) | Reachability: the affected function is called |
| go-reach-uncalled | present (go.sum) | Reachability: same module, the affected function is not called |

## Other source ecosystems

| Fixture | Ecosystem | Lockfile | What it tests |
|---|---|---|---|
| rust-cargo | Rust | absent | `Cargo.toml` without `Cargo.lock` |
| cpp-conan | C/C++ (Conan 2) | absent | Static linking with a transitive dependency; a build-only tool requirement is a trap |
| php-nolock | PHP (Composer) | absent | Resolution without a lockfile, `require-dev` excluded |
| ruby-nolock | Ruby (Bundler) | absent | Resolution without a lockfile, development and test groups excluded |
| src-licenses | source files | n/a | File-level licenses in source files |
| license-mix | source files | n/a | Mixed and copied licenses in source files |
| aibom-model-files | AI model files | n/a | Model detection, format and unsafe serialization in six model files |

## Container images

| Fixture | What it tests |
|---|---|
| container-image | apk packages in alpine:3.18, pinned by its linux/amd64 sha256 hash |
| image-log4shell | Application layer jar with log4j-core 2.14.1, no OS packages (complete) |
| image-debian-backport | Debian packages with backported fixes in a distroless base image; fix versions are Debian revisions (complete) |

## Binaries and firmware

| Fixture | Input | What it tests |
|---|---|---|
| binary-busybox | ELF | Official static BusyBox release, checksum pinned |
| binary-go | Mach-O | Go module detection from build info, including transitive modules |
| go-reach-called-bin | ELF | Reachability from binary symbols, affected function called |
| go-reach-uncalled-bin | ELF | Reachability from binary symbols, affected function not called |
| firmware-busybox | squashfs | Unpacking a firmware filesystem |
| firmware-openwrt | squashfs | Official OpenWrt 25.12.6 x86/64 rootfs, 182 packages from the install record |

## Design rules

- One variable per fixture pair. Controls such as node-lock and npm-nolock, or gradle-samename-subproject and gradle-distinct-subproject, differ in a single condition.
- Ground truth is derived from a build or install, recorded with a rerunnable script, and reviewed separately from its author. See [Methodology](./methodology.md#verification).
- Each new fixture type comes with a private holdout fixture of the same type.

The detailed table with findings per fixture, in Korean, is in [docs/fixtures.md](https://github.com/sca-bench/sca-benchmark/blob/main/docs/fixtures.md). Each fixture's block on the <LeaderboardLink>leaderboard</LeaderboardLink> shows scores, misses, false positives and the curated reasons.
