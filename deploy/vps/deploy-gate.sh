#!/usr/bin/env bash
# SSH forced command of the `deploy-mate` user. The key can only do: deploy <40-char sha>
set -euo pipefail

if [[ ! "${SSH_ORIGINAL_COMMAND:-}" =~ ^deploy\ ([0-9a-f]{40})$ ]]; then
  echo "rejected" >&2
  exit 2
fi
exec sudo /opt/mate/bin/deploy.sh "${BASH_REMATCH[1]}"
