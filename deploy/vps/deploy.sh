#!/usr/bin/env bash
# Runs one version of the Mate site. Root only, through a single sudoers rule.
# If the new version is not healthy, the previous one is started again.
# Usage: deploy.sh <40-char sha>
set -euo pipefail

[[ $# -eq 1 && "$1" =~ ^[0-9a-f]{40}$ ]] || { echo "usage: deploy.sh <40-char lowercase sha>" >&2; exit 2; }
sha="$1"
image=ghcr.io/mateusabreucn/mate-docs

export HOME=/root DOCKER_CONFIG=/root/.docker
cd "${MATE_BASE:-/opt/mate}" # sudo clears MATE_BASE; only the tests set it

exec 9>.deploy.lock
flock -n 9 || { echo "another deploy is running" >&2; exit 1; }

start() {
  IMAGE_TAG="$1" timeout 120 docker compose -f compose.yml up -d --wait --wait-timeout 60
}

previous="$(cat .deployed 2>/dev/null || true)"

IMAGE_TAG="$sha" timeout 300 docker compose -f compose.yml pull --quiet
if ! start "$sha"; then
  echo "version $sha is not healthy" >&2
  if [[ "$previous" =~ ^[0-9a-f]{40}$ && "$previous" != "$sha" ]]; then
    start "$previous" && echo "restored $previous" >&2
  fi
  exit 1
fi
echo "$sha" > .deployed

# Free disk, for this project's images only. The previous version stays for a quick rollback.
docker images "$image" --format '{{.Tag}}' | while read -r tag; do
  [[ "$tag" == "$sha" || "$tag" == "$previous" ]] || docker rmi "$image:$tag" >/dev/null 2>&1 || true
done

echo "deployed $sha"
