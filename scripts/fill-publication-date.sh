#!/usr/bin/env bash
# Print a Markdown document with its "\[date of publication\]" placeholder
# replaced by the date on which the document's current text was first released.
#
#   scripts/fill-publication-date.sh policies/privacy-policy.md
#
# - Text not released yet: today's date (UTC).
# - Text already in a release (a manual run deploys every document again): the
#   date of the first release that contains it, so the date moves only when the
#   document changes.
#
# A document without the placeholder is printed unchanged. Needs the full git
# history with tags, and `gh` with access to the repository's releases.
set -euo pipefail

DOC="$1"
PLACEHOLDER='\[date of publication\]'

if ! grep -qF -- "$PLACEHOLDER" "$DOC"; then
  cat "$DOC"
  exit 0
fi

LAST_CHANGE=$(git log -1 --format=%H -- "$DOC")
if [ -z "$LAST_CHANGE" ]; then
  echo "ERROR: $DOC has no commits." >&2
  exit 1
fi

# Fails, and stops the deployment, when the releases cannot be read: a wrong
# date must not be published.
RELEASES=$(gh release list --limit 1000 --exclude-drafts --json tagName,publishedAt)
TAGS=$(git tag --contains "$LAST_CHANGE")

PUBLISHED=$(jq -r --arg tags "$TAGS" '
  ($tags | split("\n")) as $t
  | [.[] | select(.tagName as $n | $t | index($n)) | .publishedAt]
  | min // empty' <<<"$RELEASES")

DATE=$(LC_ALL=C date -u -d "${PUBLISHED:-now}" +'%B %-d, %Y')
echo "  Effective date of $DOC: $DATE" >&2

sed 's/\\\[date of publication\\\]/'"$DATE"'/g' "$DOC"
