#!/usr/bin/env bash
set -euo pipefail

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is required to forward the port."
  exit 1
fi

repo_url=$(git config --get remote.origin.url 2>/dev/null || true)
if [[ -z "$repo_url" ]]; then
  echo "Unable to detect repository remote URL."
  exit 1
fi

if [[ "$repo_url" =~ ^git@github\.com:(.+)/(.+)\.git$ ]]; then
  repo="${BASH_REMATCH[1]}/${BASH_REMATCH[2]}"
elif [[ "$repo_url" =~ ^https://github\.com/(.+)/(.+)\.git$ ]]; then
  repo="${BASH_REMATCH[1]}/${BASH_REMATCH[2]}"
elif [[ "$repo_url" =~ ^https://github\.com/(.+)/(.+)$ ]]; then
  repo="${BASH_REMATCH[1]}/${BASH_REMATCH[2]}"
else
  echo "Unsupported remote URL format: $repo_url"
  exit 1
fi

codespace=$(gh codespace list --repo "$repo" --json name,state --jq '.[] | select(.state=="Running") | .name' | head -n 1)
if [[ -z "$codespace" ]]; then
  echo "No running Codespace found for repo $repo."
  exit 1
fi

echo "Using Codespace: $codespace"
echo "Forwarding port 8000..."
gh codespace ports forward --codespace "$codespace" 8000:8000

echo "Port 8000 forwarded."
printf "Open the Codespaces browser URL, or visit the forwarded port if your environment exposes it.\n"

gh codespace ports --codespace "$codespace" | grep '8000' || true
