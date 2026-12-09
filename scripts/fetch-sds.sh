#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
revision=$(cat scripts/sds-revision.txt)
mkdir -p vendor
staging=$(mktemp -d vendor/.sds-XXXXXX)
trap 'rm -rf "$staging"' EXIT
trap 'exit 1' HUP INT TERM

echo "Fetching Figma SDS at $revision"
curl --fail --silent --show-error --location --retry 2 \
  "https://codeload.github.com/figma/sds/tar.gz/$revision" \
  --output "$staging/sds.tar.gz"

mkdir "$staging/sds"
archive_root="sds-$revision"
tar -xzf "$staging/sds.tar.gz" -C "$staging/sds" --strip-components=1 \
  "$archive_root/LICENSE" "$archive_root/src/data" "$archive_root/src/ui" \
  "$archive_root/src/icons.css" "$archive_root/src/index.css" \
  "$archive_root/src/index.d.ts" "$archive_root/src/reset.css" \
  "$archive_root/src/responsive.css" "$archive_root/src/theme.css" \
  "$archive_root/src/vite-env.d.ts"

git apply --directory="$staging/sds" scripts/sds.patch

# Replace the generated copy only after the download and patch succeed.
rm -rf vendor/sds
mv "$staging/sds" vendor/sds
