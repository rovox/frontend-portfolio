#!/usr/bin/env bash
set -euo pipefail

portfolio_dir="$(cd "$(dirname "$0")/.." && pwd)"
cv_dir="${1:-"$portfolio_dir/curriculum-vitae"}"

if [[ ! -f "$cv_dir/compile.sh" ]]; then
  if [[ $# -eq 0 && -f "$portfolio_dir/../curriculum-vitae/compile.sh" ]]; then
    cv_dir="$portfolio_dir/../curriculum-vitae"
  else
    printf 'Uso: %s [ruta a curriculum-vitae]\n' "$0" >&2
    exit 1
  fi
fi

make -C "$cv_dir" both TARGET=base
for lang in es en; do
  file="cv-jose-roberto-vargas-$lang.pdf"
  install -m 644 "$cv_dir/output/$file" "$portfolio_dir/public/$file"
done
