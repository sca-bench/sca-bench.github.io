# sca-bench.github.io

Source of the SCA Bench website, https://sca-bench.github.io. SCA Bench measures the accuracy of SCA tools against human-curated ground truth from the actual build and publishes a leaderboard. The benchmark itself lives in [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark).

The site is built with [Docusaurus](https://docusaurus.io/) 3.9.2. English is the default locale (`docs/`), Korean is under `i18n/ko/`.

## Local development

Requirements: Node.js 22 or later with Corepack (Yarn 4 is pinned in `package.json`).

```bash
corepack enable
yarn install
yarn leaderboard     # build the leaderboard bundle into static/leaderboard/
yarn start           # development server (one locale at a time)
yarn build           # production build of both locales into build/
yarn serve           # serve build/
yarn check:private-names
```

`yarn start --locale ko` serves the Korean site.

## Leaderboard

The leaderboard is not stored here. `scripts/build-leaderboard.sh` clones `sca-bench/sca-benchmark`, installs its dependencies and runs

```bash
npx tsx runner/cli.ts site --deploy static/leaderboard --home / --home-label "SCA Bench"
```

which writes `index.html`, `analysis.html`, `raw/` and `expected/` (and a Korean `ko/` variant when the benchmark provides one). `static/leaderboard/` is ignored by git. To use an existing checkout instead of cloning, set `BENCH_DIR=/path/to/sca-benchmark`.

Links to the leaderboard are plain anchors (`src/components/LeaderboardLink`, and `html` items in the navbar and footer), because the bundle is a static file tree rather than a Docusaurus route. The Korean site links to `/leaderboard/ko/` when that page exists at build time and to `/leaderboard/` otherwise.

## Deployment

`.github/workflows/deploy.yml` builds the leaderboard bundle and the site, checks that no privately measured tool names appear in the output, and deploys to GitHub Pages. It runs on every push to `main`, once a day to pick up new benchmark results, and on demand.

## License

Code: [Apache License 2.0](LICENSE). Documentation: [CC BY 4.0](LICENSE-docs). The design layer is adapted from the Trusted OSS website under the MIT license; see [NOTICE](NOTICE).
