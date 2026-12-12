# AUTOOS Android launcher

This is the first native Android application for AUTOOS. It is a
full-screen landscape launcher intended for Android phones, tablets, and
later automotive displays.

It is deliberately not a web view. The UI is written in Kotlin with Android
XML resources, so it can be installed as an APK and later integrated into an
AOSP product build.

## Open in Android Studio

1. Install Android Studio with Android SDK 35.
2. Open `autoos/android`.
3. Build and run `app` on an Android 10 or newer emulator/device.
4. Use the Android launcher selector to test AUTOOS as a Home app.

## Development next steps

- Replace demo cards with Android navigation, media, and vehicle interfaces.
- Move custom services out of the launcher into AOSP system components.
- Add a product-specific AOSP overlay and prebuilt launcher package.
- Keep real vehicle control behind a separate, validated CAN/vehicle API.
- Build on a dedicated Linux host for the actual GSI/AOSP image.

This application does not control a vehicle or modify system partitions.
