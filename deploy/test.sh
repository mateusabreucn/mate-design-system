#!/usr/bin/env bash
# Runs the built image exactly as the VPS does (compose.yml, isolated network) and checks it.
# Usage: IMAGE_TAG=<sha> deploy/test.sh
set -euo pipefail
cd "$(dirname "$0")"
: "${IMAGE_TAG:?set IMAGE_TAG}"
image="ghcr.io/mateusabreucn/mate-docs:$IMAGE_TAG"

fail() { echo "FAIL: $*" >&2; exit 1; }
cleanup() {
  docker compose -f compose.yml down >/dev/null 2>&1 || true
  docker network rm mate_edge mate_test_other >/dev/null 2>&1 || true
  docker rm -f mate-test-other >/dev/null 2>&1 || true
  docker network rm mate_test_other >/dev/null 2>&1 || true
}
trap cleanup EXIT

# The SSH gate refuses everything but `deploy <sha>`.
for command in "" "ls" "deploy" "deploy abc" "deploy $IMAGE_TAG; id" "deploy $IMAGE_TAG x" $'deploy '"$IMAGE_TAG"$'\nid'; do
  if SSH_ORIGINAL_COMMAND="$command" bash vps/deploy-gate.sh >/dev/null 2>&1; then fail "gate accepted: $command"; fi
  [[ "$(SSH_ORIGINAL_COMMAND="$command" bash vps/deploy-gate.sh 2>&1 || true)" == rejected ]] || fail "gate: $command"
done

docker network create --internal -o com.docker.network.bridge.gateway_mode_ipv4=isolated mate_edge >/dev/null
docker network create mate_test_other >/dev/null
docker run -d --name mate-test-other --network mate_test_other "$image" >/dev/null
docker compose -f compose.yml up -d --wait --wait-timeout 60

# Requests come from a second container on the network, as the shared Caddy does.
get() { docker run --rm --network mate_edge "$image" wget -T 5 -S -O - "http://mate-web:8080$1" 2>&1; }

home="$(get /)"
grep -q '<div id="root">' <<<"$home" || fail "home page"
grep -qi 'x-content-type-options: nosniff' <<<"$home" || fail "security headers"
grep -q '<div id="root">' <<<"$(get /docs/button)" || fail "deep link"
grep -q '"name": "button"' <<<"$(get /r/button.json)" || fail "registry"
grep -q '"skills"' <<<"$(get /.well-known/agent-skills/index.json)" || fail "skills index"
for path in /r/missing.json /.well-known/missing /assets/missing.js; do
  grep -q '404' <<<"$(get "$path" || true)" || fail "$path must be a 404"
done

# From inside: no internet, no other project, no writable disk.
inside() { docker compose -f compose.yml exec -T web "$@" >/dev/null 2>&1; }
other="$(docker inspect mate-test-other --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}')"
host="$(docker network inspect mate_test_other --format '{{range .IPAM.Config}}{{.Gateway}}{{end}}')"
inside wget -q -T 3 -O /dev/null http://127.0.0.1:8080/ || fail "the probe itself does not work"
if inside wget -q -T 3 -O /dev/null http://1.1.1.1/; then fail "reached the internet"; fi
if inside wget -q -T 3 -O /dev/null "http://$other:8080/"; then fail "reached another project"; fi
answer="$(docker compose -f compose.yml exec -T web wget -T 3 -O /dev/null "http://$host/" 2>&1 || true)"
grep -qi unreachable <<<"$answer" || fail "reached the host: $answer"
if inside touch /srv/x; then fail "disk is writable"; fi
echo "all checks passed"
