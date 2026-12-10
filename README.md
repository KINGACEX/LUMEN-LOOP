# Lumen Loop

**Bend the light. Find the path. Wake the crystal.**

Lumen Loop is an original, mobile-first optical puzzle game by **King Ace Himself**. Rotate mirrors by 90 degrees to guide a beam from its source to the crystal. Sixteen hand-designed levels grow from simple reflections into longer routes, larger 7×7 boards, and decoy mirrors.

## Play

Open `index.html` in a local static web server, or publish the repository with GitHub Pages. On a phone, tap a mirror to rotate it. Use **Reset** to restart a puzzle, **Need a hint?** for a route clue, and the sound control to mute or unmute the original synthesized effects.

- 16 designed levels and unlockable progression, including eight advanced 7×7 challenges
- 1–3 stars per level based on move count
- Progress and sound preference saved locally in the browser
- Touch and mouse input; keyboard focus support
- Offline caching after the first successful visit on a supported browser
- No account, backend, paid asset, external library, or network API required

## Run locally

Requires Node.js 18+ for tests. The game itself is static and has no build step.

```bash
npm test
npm run check
```

For local play, serve this directory over HTTP (service workers require a secure context, including localhost). For example, use the VS Code Live Server extension or `python -m http.server 8000`, then open `http://localhost:8000`.

## Project structure

```text
index.html          App shell and accessible game layout
styles.css          Responsive visual system
src/levels.js       Sixteen authored puzzle layouts
src/engine.js       Deterministic beam and mirror logic
src/main.js         UI, input, local saves and Web Audio effects
sw.js               Offline application cache
manifest.json       Installable web app metadata
icons/icon.svg      Original vector app icon
tests/engine.test.js Automated mirror and beam-logic tests
tests/ui-smoke.test.js UI boot, hint, mirror-tap, win, and progression smoke tests
```

## Privacy

The game does not collect or transmit personal data. Game progress and the sound preference are stored locally in browser storage. Clearing browser site data resets progress.

## Credits and license

Original code, puzzle layouts, visual design, and synthesized sound effects for this project. No third-party game assets or runtime dependencies are used. Released under the MIT License; see `LICENSE`.
