#!/bin/zsh
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo 'Python 3 is required to run the local preview.'
  read -r '?Press Return to close.'
  exit 1
fi
python3 preview.py --open
