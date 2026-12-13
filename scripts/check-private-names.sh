#!/bin/sh
# Fails if the built site mentions tools that are measured only privately.
# Usage: sh scripts/check-private-names.sh [dir]   (default: build)
set -eu
DIR=${1:-build}
test -d "$DIR" || { echo "no such directory: $DIR" >&2; exit 2; }
PATTERN='Black Duck|blackduck|bd-scan|BDBA|FOSSLight|fosslight|OLIVE|\bolive\b'
if grep -rIlE "$PATTERN" "$DIR" > /tmp/private-name-hits.$$ 2>/dev/null; then
  echo "private tool names found in $DIR:" >&2
  cat /tmp/private-name-hits.$$ >&2
  grep -rIoE "$PATTERN" "$DIR" | sort | uniq -c | head -20 >&2
  rm -f /tmp/private-name-hits.$$
  exit 1
fi
rm -f /tmp/private-name-hits.$$
echo "no private tool names in $DIR"
