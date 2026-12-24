#!/usr/bin/env bash
# Read-only check of the VPS: Mate's isolation and the settings every project depends on.
# Prints no secrets. Usage: sudo bash deploy/vps/check.sh
set -uo pipefail
[[ $EUID -eq 0 ]] || { echo "run with sudo" >&2; exit 1; }

problems=0
check() { # check <description> <command...>
  local text="$1"; shift
  if "$@" >/dev/null 2>&1; then echo "ok      $text"; else echo "REVIEW  $text"; problems=$((problems + 1)); fi
}
empty() { [[ -z "$1" ]]; }
is() { [[ "$1" == "$2" ]]; }

echo "Mate"
mapfile -t running < <(docker ps -q)
web="$(docker ps -q --filter label=com.docker.compose.project=mate)"
if [[ -n "$web" ]]; then
  check "container is only on mate_edge" is "$(docker inspect "$web" --format '{{range $n, $_ := .NetworkSettings.Networks}}{{$n}} {{end}}')" "mate_edge "
  check "read-only, no capabilities, not root" is "$(docker inspect "$web" --format '{{.HostConfig.ReadonlyRootfs}} {{.HostConfig.CapDrop}} {{.Config.User}}')" "true [ALL] 65534:65534"
else
  echo "-       container not running yet"
fi
members="$(docker network inspect mate_edge --format '{{range .Containers}}{{.Name}} {{end}}' 2>/dev/null)"
echo "        on mate_edge: ${members:-nobody} (expected: Caddy and mate-web-1)"
check "deploy-mate has no docker or sudo group" bash -c '! id -nG deploy-mate | grep -qwE "docker|sudo|wheel|root"'
check "deploy-mate owns no files in its home" empty "$(find /home/deploy-mate ! -user root 2>&1)"

echo "Server"
ssh_config="$(sshd -T 2>/dev/null)"
check "ssh: passwords off" grep -qx 'passwordauthentication no' <<<"$ssh_config"
check "ssh: root cannot use a password" grep -qE '^permitrootlogin (no|prohibit-password|without-password|forced-commands-only)$' <<<"$ssh_config"
public="$(docker ps --format '{{.Names}} {{.Ports}}' | grep -E '(0\.0\.0\.0|\[::\]):' | grep -vE ':(80|443)->' || true)"
check "docker publishes only 80 and 443" empty "$public"
[[ -z "$public" ]] || echo "        $public"
if ((${#running[@]})); then
  risky="$(docker inspect "${running[@]}" --format '{{.Name}} {{.HostConfig.Privileged}} {{.HostConfig.NetworkMode}} {{range .Mounts}}{{.Source}} {{end}}' \
    | grep -E ' true | host |docker\.sock' | cut -d' ' -f1 || true)"
  check "no privileged container, host network or docker.sock" empty "$risky"
  [[ -z "$risky" ]] || echo "        $risky"
  unlimited="$(docker inspect "${running[@]}" --format '{{.Name}} {{.HostConfig.Memory}}' | grep ' 0$' | cut -d' ' -f1 || true)"
  check "every container has a memory limit" empty "$unlimited"
  [[ -z "$unlimited" ]] || echo "        without: ${unlimited//$'\n'/ }"
fi
check "automatic security updates" bash -c 'systemctl is-enabled unattended-upgrades || systemctl is-enabled dnf-automatic.timer'
# shellcheck disable=SC2016
check "disk below 80%" bash -c '(( $(df --output=pcent / | tail -1 | tr -dc 0-9) < 80 ))'
echo "        listening on every address:" "$(ss -Hltn | awk '{print $4}' | grep -E '^(0\.0\.0\.0|\[::\]|\*):' | sed 's/.*://' | sort -un | tr '\n' ' ')"
echo
echo "$problems item(s) to review"
