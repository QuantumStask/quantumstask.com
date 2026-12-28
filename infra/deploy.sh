#!/usr/bin/env bash
# Runs one version on the VPS. An earlier version rolls back:
#   /home/deploy/quantumstask-web/infra/deploy.sh v1.2.0
# When a version does not become healthy, the one that ran before comes back.
set -euo pipefail

tag=${1:?usage: deploy.sh vX.Y.Z}
APP_DIR=${APP_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}
releases=$APP_DIR/RELEASES
previous=
if [[ -s $releases ]]; then previous=$(tail -n 1 "$releases" | cut -d ' ' -f 2); fi

# compose <tag> <arguments>
compose() {
  IMAGE_TAG=$1 docker compose -f "$APP_DIR/infra/docker-compose.prod.yml" "${@:2}"
}

start() {
  compose "$1" up -d --remove-orphans --wait --wait-timeout 60
}

docker network inspect edge >/dev/null 2>&1 || {
  echo "the network edge is missing, see docs/deploy.md" >&2
  exit 1
}
# First, so a version that does not exist changes nothing.
compose "$tag" pull --quiet --policy missing

if ! start "$tag"; then
  echo "$tag did not become healthy:" >&2
  compose "$tag" logs --tail 30 web >&2 || true
  if [[ -n $previous && $previous != "$tag" ]]; then
    echo "going back to $previous" >&2
    start "$previous"
  fi
  exit 1
fi
echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $tag" >>"$releases"
echo "deployed $tag"
