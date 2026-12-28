# White TV

White TV is a Kenya-first live TV channel guide across decoders: DStv, GOtv, StarTimes, Azam TV, Zuku and free-to-air.

It helps visitors:

- search and filter channels by decoder, package, category and local/international;
- compare decoder packages and monthly prices;
- see the cheapest package carrying a channel on each platform;
- save favourites and recently viewed channels during a browsing session;
- find official free-to-air live links where available; and
- install the site as a progressive web app (PWA).

## Important content note

White TV is a guide, not a rebroadcaster. Pay-TV channels remain available through the relevant decoder, subscription or official app. Channel names, logos, packages and prices belong to their respective providers and can change; confirm current details with the provider before subscribing.

Package information in this first version was prepared in December 2026.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Host on GitHub Pages

1. Push this folder to the `main` branch of the repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. GitHub will publish the site at `https://<username>.github.io/white-tv/`.

## Install as an app

After the site is hosted over HTTPS, open it on a phone and use:

- **Android/Chrome:** menu → **Install app** (or the install button on the page, when offered).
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
