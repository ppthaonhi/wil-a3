#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p models
model_file=models/nemotron-4b.gguf
model_digest=be5d9a656a51922f24f1f09a759cebb694e1f5d9728bf0ef9f8c972c5a0b5ef2
if [[ -f $model_file ]] && printf '%s  %s\n' "$model_digest" "$model_file" | sha256sum --check --status; then
  exit 0
fi
model_tmp=$(mktemp models/nemotron.XXXXXX)
trap 'rm -f -- "$model_tmp"' EXIT
curl --fail --location --retry 2 --output "$model_tmp" https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-4B-GGUF/resolve/ba223d14e45525f7fae81db77ea8cabeb2fc6c25/NVIDIA-Nemotron3-Nano-4B-Q4_K_M.gguf
printf '%s  %s\n' "$model_digest" "$model_tmp" | sha256sum --check
mv "$model_tmp" "$model_file"
