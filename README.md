# Hat Pixel Studio

**Open the app: https://slopmonium.github.io/hat-studio/**

A browser editor for iLEDColor LED hats (32×16 by default). Import images as clean low-res sprites, touch them up, then build a show from a queue of clips (each clip moves one sprite: scroll, slide in, bounce, pulse and more). It turns the show into frames for you, checks it against the hat's limits, exports a GIF, and sends it to the hat over Bluetooth.

Everything is static. There's no build step, no server code and no outside requests: the fonts and icons are in this folder.

## Hosting

This repo is published with GitHub Pages by `.github/workflows/pages.yml`, so every push to `main` updates the live app. In the repo's Settings → Pages, Source must be set to **GitHub Actions**. The `.nojekyll` file makes sure the files are served exactly as they are, even if Pages is switched to publishing straight from a branch.

To host it inside another site instead:

1. Copy these files into a folder (for example `hat-studio/`) in the folder your site publishes as-is. Common names:
   - Vite, Astro, Next.js, SvelteKit (static), Create React App: `public/`
   - Eleventy, Jekyll, Hugo: the site root or `static/` (check your passthrough-copy settings)
   - Plain GitHub Pages: the repo root, or `docs/` if Pages publishes from there
2. Deploy as usual. The app is then at `https://your-site/hat-studio/`.
3. Name the folder whatever you like, for example `tools/led-hat/`. Every link inside is relative, so nothing else needs editing.

It works with or without a trailing slash in the URL. If your router uses a catch-all route for a single-page app, make sure real files under `/hat-studio/` are served before the fallback. Most hosts do this by default.

## Requirements

- **HTTPS** is required for Bluetooth. GitHub Pages, Netlify, Vercel and Cloudflare Pages all serve HTTPS. `localhost` also works for testing.
- **Browsers that can send over Bluetooth:** Chrome or Edge on Android, Windows, macOS, Linux and ChromeOS; Bluefy on iPhone and iPad. Safari and Firefox can still edit and download GIFs, but can't connect.
- If your site sets a `Permissions-Policy` header, it must allow `bluetooth=(self)`. Embedding the page in an iframe needs `allow="bluetooth"` on that iframe.

## Install as an app (PWA)

It's a full Progressive Web App: installable, and it works offline after the first visit.

- **Android / desktop Chrome or Edge:** tap the **Install app** button in the header, or use the browser's install icon or menu. Bluetooth works in the installed app.
- **iPhone / iPad:** in Safari, tap Share → Add to Home Screen. The installed app can edit and save GIFs, but iOS has no Web Bluetooth, so send to the hat from Bluefy.
- **Offline:** `sw.js` caches every file the app needs. Pages load network-first, so when you edit `index.html` and redeploy, the change shows up on the next online visit. The cached copy is used when offline, or when the network takes more than 3 seconds.
- **Scope:** the service worker controls only this folder (for example `/hat-studio/`), so it won't touch the rest of your site.
- **Changing files:** if you add, rename or remove files, update the `ASSETS` list in `sw.js` and change `VERSION`. The browser then installs the new cache and deletes the old one. Editing existing files needs no change.
- **Headers:** most hosts need nothing special. If you set caching headers yourself, serve `sw.js` with `Cache-Control: no-cache` so updates are picked up quickly.

## Data

Sprites and the clip queue are saved in the browser's `localStorage` under the key `hat-pixel-studio`, so it stays on that device and that site. Use **Send → Save project** to keep a `.json` copy or move it to another device.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole app: markup, styles and script |
| `fonts/` | Silkscreen and Inter (woff2) |
| `icons/` | Favicon, Apple touch icon and install icons |
| `manifest.webmanifest` | App name, icons, colors and install screenshots |
| `sw.js` | Service worker: offline cache and updates |
| `screenshots/` | Images shown in the install dialog |
| `licenses/` | Third-party licenses |

## Credits

The Bluetooth framing, GIF encoder and GIF decoder are adapted from [RHSplinter/iledcolor-app](https://github.com/RHSplinter/iledcolor-app) (CC0-1.0). That project ports [zagi/iledcolor_small](https://github.com/zagi/iledcolor_small) (MIT License, Copyright (c) 2026 Michal Zagalski; see `licenses/iledcolor_small-MIT.txt`). Fonts: Silkscreen and Inter, SIL Open Font License 1.1 (see `licenses/`). This is unofficial software and isn't affiliated with the iLEDColor app or its maker.
