#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/.."
mkdir -p qa-results
: > qa-results/summary.txt
failed=0
stage(){ if "${@:2}" >"qa-results/$1.log" 2>&1; then echo "PASS $1" | tee -a qa-results/summary.txt; return 0; else echo "FAIL $1" | tee -a qa-results/summary.txt; failed=1; return 1; fi; }
stage source npm run check:source
if stage install npm ci --no-audit --no-fund; then
 stage dependency-audit npm audit --audit-level=moderate
 if stage production-build npm run build; then
  stage seo-inventory python3 scripts/check-seo.py
  if stage qa-tool-install npm install --prefix .qa-tools --no-save --package-lock=false --no-audit --no-fund playwright@1.58.2 axe-core@4.10.3 lighthouse@12.8.2 wrangler@4; then
   stage wrangler-dry-run .qa-tools/node_modules/.bin/wrangler deploy --dry-run
   if stage browser-install .qa-tools/node_modules/.bin/playwright install --with-deps chromium; then
    stage browser-validation node scripts/release-browser.mjs
   fi
  fi
 fi
fi
exit "$failed"
