#!/usr/bin/env bash
# Prepares the VPS for Mate. Safe to run again (also how to update these files).
# Creates only Mate's own things: the user deploy-mate, /opt/mate, one sudoers file and the
# Docker network mate_edge. It does not touch Caddy, sshd or any other project.
# Usage: sudo bash deploy/vps/setup.sh "ssh-ed25519 AAAA... comment"
set -euo pipefail

fail() { echo "error: $*" >&2; exit 1; }

[[ $EUID -eq 0 ]] || fail "run with sudo"
[[ $# -eq 1 && "$1" =~ ^ssh-ed25519\ [A-Za-z0-9+/=]+(\ [A-Za-z0-9._-]+)?$ ]] || fail "pass the public key in quotes"
key="$1"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
user=deploy-mate
network=mate_edge

docker compose version >/dev/null || fail "docker compose is missing"
major="$(docker version --format '{{.Server.Version}}' | cut -d. -f1)"
((major >= 28)) || fail "Docker 28 or newer is needed for the isolated network (found $major)"

# 1. A network without internet and without an address on the host.
if ! docker network inspect "$network" >/dev/null 2>&1; then
  docker network create --internal \
    -o com.docker.network.bridge.gateway_mode_ipv4=isolated "$network" >/dev/null
fi
[[ "$(docker network inspect "$network" --format '{{.Internal}} {{index .Options "com.docker.network.bridge.gateway_mode_ipv4"}}')" == "true isolated" ]] \
  || fail "$network exists without isolation; look at it before going on"

# 2. Files CI can use but not change.
install -d -o root -g root -m 755 /opt/mate /opt/mate/bin
install -o root -g root -m 755 "$here/vps/deploy-gate.sh" "$here/vps/deploy.sh" /opt/mate/bin/
install -o root -g root -m 644 "$here/compose.yml" /opt/mate/compose.yml

# 3. A user of its own, with one key that can run one command. Its home belongs to root.
id "$user" >/dev/null 2>&1 || useradd --create-home --shell /bin/bash "$user"
# No password. '*' instead of a locked '!' account, which sshd can refuse even with a key.
usermod -p '*' "$user"
if id -nG "$user" | grep -qwE 'docker|sudo|wheel|root'; then fail "$user must not be in docker or sudo groups"; fi
install -d -o root -g root -m 755 "/home/$user" "/home/$user/.ssh"
chown -R root:root "/home/$user"
printf 'restrict,command="/opt/mate/bin/deploy-gate.sh" %s\n' "$key" > "/home/$user/.ssh/authorized_keys"
chmod 644 "/home/$user/.ssh/authorized_keys"

# 4. The only command it may run as root. Validated before it goes live.
rule="$(mktemp)"
echo "$user ALL=(root) NOPASSWD: /opt/mate/bin/deploy.sh" > "$rule"
visudo -cf "$rule" >/dev/null || fail "invalid sudoers rule"
install -o root -g root -m 440 "$rule" /etc/sudoers.d/mate-deploy
rm "$rule"

if sshd -T 2>/dev/null | grep -qE '^(allowusers|allowgroups) '; then
  echo "note: sshd limits who can log in (AllowUsers/AllowGroups). Allow $user there too."
fi
echo "ready"
