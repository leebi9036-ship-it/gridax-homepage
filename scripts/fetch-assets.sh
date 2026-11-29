#!/usr/bin/env bash
# 기존 사이트(gridax.co.kr)에서 이미지·영상을 내려받아 assets/ 에 저장합니다.
set -euo pipefail
cd "$(dirname "$0")/.."
BASE="${BASE_URL:-http://www.gridax.co.kr}"
grep -v '^#' scripts/assets.txt | while read -r src dest; do
  [ -z "${src:-}" ] && continue
  mkdir -p "$(dirname "$dest")"
  echo "↓ $src -> $dest"
  curl -fSL --retry 3 --connect-timeout 20 --max-time 600 -o "$dest" "$BASE/$src"
done
echo "완료"
