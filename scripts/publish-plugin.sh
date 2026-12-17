#!/usr/bin/env bash
set -euo pipefail

# The publish job checks out all branches after validation. A late run must
# never replace a newer snapshot, even when someone reruns an old workflow.
source_commit=$(git rev-parse HEAD)
if [[ "$source_commit" != "$(git rev-parse origin/main)" ]]; then
  echo "Skipping superseded main commit $source_commit"
  exit 0
fi

bundle=$(mktemp -d)
trap 'rm -rf "$bundle"' EXIT
node scripts/build-plugin.mjs "$bundle/plugin" "${GITHUB_RUN_NUMBER:?}"

# Make an independent, fast-forward-only branch without changing the checkout.
export GIT_INDEX_FILE="$bundle/index"
git --work-tree="$bundle/plugin" add --force --all
tree=$(git write-tree)
parents=()
if git rev-parse --verify --quiet origin/plugin >/dev/null; then
  if [[ "$tree" == "$(git rev-parse 'origin/plugin^{tree}')" ]]; then
    echo "Already published $source_commit"
    exit 0
  fi
  parents=(-p origin/plugin)
fi

commit=$(git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit-tree "$tree" "${parents[@]}" -m "Publish skills from $source_commit")
git push origin "$commit:refs/heads/plugin"
