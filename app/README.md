# White TV apps

White TV is a globe-first free live TV web app, published from this repository
to GitHub Pages at <https://whiteek9.github.io/white-tv/>.

© 2026 Tylor White. All rights reserved. (White TV site/brand/design; channel
streams and logos remain the property of their broadcasters.)

## The apps update when the repo updates

Both downloadable apps are thin native shells that load the **live site** from
GitHub Pages:

- **Android** (`White-TV.apk`, package `com.whitetv.app`) — a Capacitor shell
  whose `server.url` is `https://whiteek9.github.io/white-tv/`, with the
  bundled copy of the site as an offline/error fallback (`errorPath`).
- **Windows** (`White-TV-PC-Windows.zip` → unzip → `White TV.exe`) — an
  Electron shell (`app/electron/main.js`) that loads the same live URL and
  falls back to its bundled copy if the live page cannot load.

So when you push a site change to `main` and GitHub Pages republishes,
installed apps pick it up on next launch — no reinstall needed.

## Automatic rebuilds (GitHub Actions)

`.github/workflows/build-apps.yml` runs on every push to `main` that touches
the site or app files (and manually via **Actions → Build White TV apps →
Run workflow**). It:

1. copies the current repo-root site files (`index.html`,
   `manifest.webmanifest`, `sw.js`, `assets/`) into freshly generated
   Capacitor (Android) and Electron (Windows) shells — no generated native
   folders are committed to the repo;
2. builds `White-TV.apk` (debug-signed) and `White-TV-PC-Windows.zip`
   (portable, unsigned) and uploads them as workflow artifacts;
3. on a version tag (`v*`, e.g. `v1.1.0`), attaches both files to the
   matching GitHub Release.

Rebuilds matter when the native shell changes — icon, permissions, app
version, live URL — while everyday content/design/channel changes flow
through the live site automatically.

## Download

- **Releases:** <https://github.com/whiteek9/white-tv/releases> — pick the
  latest release and download `White-TV.apk` or `White-TV-PC-Windows.zip`.
- **Latest build artifacts:** repo **Actions** tab → latest
  **Build White TV apps** run → Artifacts.
- **No download:** open <https://whiteek9.github.io/white-tv/> and use
  Chrome **Install app** (Android) or Safari **Share → Add to Home Screen**
  (iPhone) for the installable web app.

Android may ask you to allow “install unknown apps”; Windows SmartScreen may
warn because the portable build is unsigned (**More info → Run anyway**).
A Play Store / signed Windows release would need private signing keys.
