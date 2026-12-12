# AUTOOS GSI build starter

This is the first native-OS milestone for AUTOOS: a reproducible build recipe
for an **unmodified AOSP ARM64 GSI**. It is not the finished AUTOOS interface
or a phone-ready installation package yet. The initial image gives us a clean
Android system baseline to customize in later steps.

## Build host

Use a 64-bit Linux PC. AOSP builds are resource-intensive; plan for roughly
400 GB of free disk space and 64 GB of RAM. This session environment has only
about 10 GB free and 3 GB of RAM, so the build must run on a suitable computer.

Install Google's `repo` launcher and the packages required by the AOSP branch
you choose. Follow the current host setup instructions at
<https://source.android.com/docs/setup/start/requirements>.

## Build an ARM64 system image

From the root of this repository, run:

```bash
./autoos/gsi/build-gsi.sh
```

The script initializes and syncs the AOSP manifest branch
`android-latest-release`, selects `aosp_arm64-userdebug`, and builds
`systemimage`. The first sync downloads the full Android source tree and can
take a long time.

The resulting `system.img` is copied to:

```text
autoos/gsi/out/autoos-gsi-arm64-system.img
```

Configuration can be overridden without editing the script:

```bash
AOSP_DIR="$HOME/aosp-autoos" \
AOSP_BRANCH="android-latest-release" \
LUNCH_TARGET="aosp_arm64-userdebug" \
SYNC_JOBS=8 BUILD_JOBS=16 \
./autoos/gsi/build-gsi.sh
```

The first build is a generic AOSP image, not yet branded or customized as
AUTOOS. Do not flash it to a phone unless the device supports Project Treble,
uses a compatible ARM64 layout, and has an unlockable bootloader. Flashing an
image can erase data or make a device unbootable; device-specific compatibility
must be checked before installation.

## Next native-OS milestones

1. Build and boot the generic image in a supported test environment.
2. Integrate the native AUTOOS launcher in `../android` as the default
   Home experience.
3. Validate compatibility with a specific Treble-capable device before any
   real-device installation.
