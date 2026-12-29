# White TV

White TV is a globe-first free live TV web app. Spin the interactive globe, tap a country, choose a channel and watch in real time inside White TV.

Features include:

- a professional deep-navy design with a customised drag-to-spin globe, starting with Kenya;
- free/public live channels loaded by country, category or the full public index;
- in-page HLS playback with adaptive quality up to 4K when the broadcaster provides it, a quality selector, actual-resolution badge and fullscreen;
- a Channels API section documenting the public JSON/M3U endpoints, with copy/open buttons and a live tester;
- search, a random-channel dice button, favourites and recently watched channels; and
- installable progressive web app (PWA) support.

## Content note

White TV focuses on publicly available free-to-air/public streams, loaded at runtime from public playlists maintained by the iptv-org project. It does not host or rebroadcast streams, carry paid decoder channels, or bypass paywalls and geo-restrictions. Streams remain the broadcasters' property and may be offline, changed or unavailable in some countries.

## Run locally

Serve this folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host on GitHub Pages

1. Push this folder to the `main` branch of the repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. GitHub publishes the site at `https://<username>.github.io/white-tv/`.

## Download the apps

Android and Windows builds are published in this repository's [Releases](https://github.com/whiteek9/white-tv/releases). Both apps load the live site from this repository, so pushing updates to `main` updates the apps automatically; GitHub Actions also rebuilds the Android APK and Windows portable zip on pushes to `main` (see `app/README.md`).

## Install as an app

After the site is hosted over HTTPS, open it on a phone and use:

- **Android/Chrome:** menu → **Install app**.
- **iPhone/Safari:** Share → **Add to Home Screen**.

## Package as an Android app

This repository includes `capacitor.config.json` as a starting point for packaging the same static site with Capacitor:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync
npx cap open android
```

Build and sign the Android app in Android Studio before publishing it.

## Copyright

© 2026 Tylor White. All rights reserved.

The copyright covers the White TV site, brand and design. Channel streams and logos remain the property of their respective broadcasters and owners.
