#!/usr/bin/env bash
# Builds the image for the VPS from a git tag and pushes it to GHCR. Runs on the developer's machine:
#   infra/release-image.sh v1.2.0
#   NO_PUSH=1 infra/release-image.sh v1.2.0   # build only
set -euo pipefail

tag=${1:?usage: release-image.sh vX.Y.Z}
image=ghcr.io/quantumstask/quantumstask.com:$tag

if [[ ! $tag =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "not a version tag: $tag" >&2
  exit 1
fi
cd "$(git rev-parse --show-toplevel)"
git rev-parse --quiet --verify "refs/tags/$tag" >/dev/null || {
  echo "the tag $tag does not exist here" >&2
  exit 1
}

# From the tagged commit, never from the working tree.
source_dir=$(mktemp -d)
trap 'rm -rf "$source_dir"' EXIT
git archive "refs/tags/$tag" | tar -x -C "$source_dir"
docker buildx build --platform linux/amd64 --load \
  --label "org.opencontainers.image.source=https://github.com/QuantumStask/quantumstask.com" \
  -f "$source_dir/infra/Dockerfile" -t "$image" "$source_dir"

if [[ -n ${NO_PUSH:-} ]]; then
  echo "built $image; nothing was pushed"
else
  docker push "$image"
  echo "pushed $image; deploy it on the VPS with: /home/deploy/quantumstask-web/infra/deploy.sh $tag"
fi
