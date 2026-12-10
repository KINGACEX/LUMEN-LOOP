# Lumen Loop

**A little puzzle of light.** Rotate mirrors, guide a beam across the board, and connect the light source to the receiver.

A mobile-first, dependency-free browser puzzle game built as a small, playable MVP.

## Play

Open the GitHub Pages site when deployment is enabled, or serve this folder locally over HTTP:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- Tap/click a mirror to rotate it by 90 degrees.
- **Hint** reveals the next mirror orientation.
- **Reset** restores the puzzle.
- Complete a puzzle to unlock the next one.
- Best star ratings are saved locally on the device.

## Features

- Three hand-authored mirror-routing puzzles.
- Responsive touch-first interface.
- Move counter and three-star scoring.
- Optional synthesized sound effects (no audio downloads).
- Local progress using `localStorage`.
- Offline app-shell caching through a service worker.
- Installable PWA manifest and SVG app icon.
- No frameworks, backend, API keys, subscriptions, or paid assets.

## Run locally

Service workers require localhost or HTTPS. Opening `index.html` directly from the file system still runs the core puzzle, but offline caching and installation require HTTP/HTTPS.

## Project structure

- `index.html` — app shell and accessible controls
- `styles.css` — responsive visual system
- `game.js` — puzzle rules, rendering, progression, and sound
- `manifest.webmanifest` — PWA metadata
- `service-worker.js` — offline app-shell cache
- `assets/icon.svg` — original app icon

## Deployment

Enable GitHub Pages in **Settings → Pages**, using the `main` branch and `/` (root) as the source after merging the playable MVP. GitHub Pages serves the static app over HTTPS, which enables PWA installation and service-worker caching.

## Credits

Created for **KING ACE HIMSELF**. All game code and visual assets in this repository are original project materials.
