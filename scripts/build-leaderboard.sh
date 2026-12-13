#!/bin/sh
# Builds the leaderboard bundle into static/leaderboard/ and the home page
# ranking data into src/data/latest-round.json from the benchmark repository.
# CI runs this before `yarn build`; run it locally the same way.
#
#   sh scripts/build-leaderboard.sh            # clone sca-bench/sca-benchmark (main)
#   BENCH_DIR=/path/to/sca-benchmark sh scripts/build-leaderboard.sh
#                                              # use an existing checkout as is
#
# Environment:
#   BENCH_REPO  git URL to clone (default https://github.com/sca-bench/sca-benchmark.git)
#   BENCH_REF   branch or tag to clone (default main)
#   BENCH_DIR   existing checkout; skips cloning. npm ci runs there if node_modules is missing.
set -eu

ROOT=$(cd "$(dirname "$0")/.." && pwd)
OUT="$ROOT/static/leaderboard"
BENCH_REPO=${BENCH_REPO:-https://github.com/sca-bench/sca-benchmark.git}
BENCH_REF=${BENCH_REF:-main}

if [ -n "${BENCH_DIR:-}" ]; then
  SRC=$(cd "$BENCH_DIR" && pwd)
else
  SRC="$ROOT/.leaderboard-src"
  rm -rf "$SRC"
  git clone --quiet --depth 1 --branch "$BENCH_REF" "$BENCH_REPO" "$SRC"
fi

echo "benchmark: $(git -C "$SRC" log -1 --format='%h %cd' --date=short 2>/dev/null || echo "$SRC")"

if [ ! -d "$SRC/node_modules" ]; then
  (cd "$SRC" && npm ci --no-audit --no-fund)
fi

# site --deploy writes index.html, analysis.html, raw/ and expected/ (and ko/ once
# the benchmark ships a Korean leaderboard). The home link points back here.
(cd "$SRC" && npx tsx runner/cli.ts site --deploy "$OUT" --home / --home-label "SCA Bench")

test -f "$OUT/index.html" || { echo "leaderboard bundle missing index.html" >&2; exit 1; }

# Home page ranking data (src/data/latest-round.json, generated, not committed).
# The averages come from the same results/public and the same cell rule as the
# leaderboard; scripts/check-home-ranking.mjs verifies them after the build.
(cd "$SRC" && npx tsx "$ROOT/scripts/build-home-data.mts" "$SRC" "$ROOT/src/data/latest-round.json")
if [ -f "$OUT/ko/index.html" ]; then
  echo "leaderboard: English and Korean pages"
else
  echo "leaderboard: single page (no ko/ variant)"
fi
