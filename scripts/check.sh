#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

export ASTRO_TELEMETRY_DISABLED=1

MODE="full"
if [[ "${1:-}" == "--fast" ]]; then
  MODE="fast"
fi

echo "==> [1/5] Checking repository hygiene (terminology & external CDN guardrails)..."
if grep -rnw "TIC" src/ >/dev/null 2>&1; then
  echo "ERROR: Found forbidden acronym 'TIC' in src/. Always use 'IT'." >&2
  grep -rnw "TIC" src/ >&2
  exit 1
fi

if grep -rnE "fonts\.googleapis\.com|fonts\.gstatic\.com" src/ public/ >/dev/null 2>&1; then
  echo "ERROR: External Google Fonts CDN detected. Use self-hosted @fontsource packages." >&2
  exit 1
fi

echo "==> [2/5] Running Astro & TypeScript strict checks (pnpm run check)..."
pnpm run check

echo "==> [3/5] Running ESLint & Prettier checks (pnpm run lint && pnpm run format:check)..."
pnpm run lint
pnpm run format:check

if [[ "${MODE}" == "full" ]]; then
  echo "==> [4/5] Building static production bundle (pnpm run build)..."
  pnpm run build

  for required_artifact in "dist/index.html" "dist/cv/index.html" "dist/404.html" "dist/cv-andres-gonzalez.pdf" "dist/robots.txt" "dist/og-default.png" "dist/sitemap-index.xml" "dist/_headers"; do
    if [[ ! -f "${required_artifact}" ]]; then
      echo "ERROR: Expected build artifact '${required_artifact}' is missing." >&2
      exit 1
    fi
  done

  pdf_size="$(wc -c < "dist/cv-andres-gonzalez.pdf")"
  if (( pdf_size < 1000 || pdf_size > 1048576 )); then
    echo "ERROR: dist/cv-andres-gonzalez.pdf size (${pdf_size} bytes) outside valid (1KB..1MB) range." >&2
    exit 1
  fi

  echo "==> [5/5] Running Playwright E2E & WCAG 2.1 AA tests (pnpm run test:e2e)..."
  pnpm run test:e2e
else
  echo "==> [4/5] Skipping production build and E2E tests in --fast mode."
fi

python3 - "${ROOT_DIR}" <<'PY'
import hashlib, os, sys
root = os.path.abspath(sys.argv[1])
skip = {".git", "node_modules", ".astro", ".venv", "venv", "__pycache__", "dist", "build", ".pytest_cache", ".ruff_cache", "test-results", "playwright-report", "coverage"}
h = hashlib.sha256()
for dp, dns, fns in os.walk(root):
    dns[:] = sorted(d for d in dns if d not in skip)
    for fn in sorted(fns):
        if fn.endswith((".pyc", ".pyo")):
            continue
        full = os.path.join(dp, fn)
        try:
            st = os.stat(full)
        except OSError:
            continue
        h.update(f"{os.path.relpath(full, root)}:{st.st_mtime_ns}:{st.st_size}\n".encode())
rid = hashlib.sha256(root.encode()).hexdigest()[:16]
open(f"/tmp/agy_check_stamp_{rid}", "w").write(h.hexdigest())
PY

echo "All checks passed (${MODE} mode)."
