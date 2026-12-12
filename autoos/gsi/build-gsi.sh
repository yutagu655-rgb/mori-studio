#!/usr/bin/env bash
set -eo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
AOSP_DIR="${AOSP_DIR:-$HOME/aosp-autoos}"
AOSP_BRANCH="${AOSP_BRANCH:-android-latest-release}"
LUNCH_TARGET="${LUNCH_TARGET:-aosp_arm64-userdebug}"
SYNC_JOBS="${SYNC_JOBS:-4}"
BUILD_JOBS="${BUILD_JOBS:-8}"
MIN_FREE_KB=$((250 * 1024 * 1024))

if [[ "$(uname -s)" != "Linux" || "$(uname -m)" != "x86_64" ]]; then
  echo "Build on a 64-bit x86_64 Linux host." >&2
  exit 1
fi

if ! command -v repo >/dev/null 2>&1; then
  echo "The Google repo launcher is required. Install it before running this script." >&2
  exit 1
fi

mkdir -p "$AOSP_DIR"
available_kb="$(df -Pk "$AOSP_DIR" | awk 'NR == 2 { print $4 }')"
if [[ -z "$available_kb" || "$available_kb" -lt "$MIN_FREE_KB" ]]; then
  echo "At least 250 GB of free space is required in $AOSP_DIR; 400 GB is recommended." >&2
  exit 1
fi

if [[ ! -d "$AOSP_DIR/.repo" ]]; then
  repo init \
    --partial-clone \
    -u https://android.googlesource.com/platform/manifest \
    -b "$AOSP_BRANCH"
fi

cd "$AOSP_DIR"
repo sync -c -j"$SYNC_JOBS"

# shellcheck disable=SC1091
source build/envsetup.sh
lunch "$LUNCH_TARGET"

target_device="$(get_build_var TARGET_DEVICE)"
if [[ -z "$target_device" ]]; then
  echo "Could not determine TARGET_DEVICE after lunch $LUNCH_TARGET." >&2
  exit 1
fi

m -j"$BUILD_JOBS" systemimage

image="$AOSP_DIR/out/target/product/$target_device/system.img"
if [[ ! -s "$image" ]]; then
  echo "Expected system image was not produced: $image" >&2
  exit 1
fi

output_dir="$SCRIPT_DIR/out"
mkdir -p "$output_dir"
output="$output_dir/autoos-gsi-arm64-system.img"
install -m 0644 "$image" "$output"
sha256sum "$output" | tee "$output.sha256"
printf 'Built generic AOSP system image: %s\n' "$output"
printf 'Source tree: %s\nTarget: %s (%s)\n' "$AOSP_DIR" "$LUNCH_TARGET" "$target_device"
