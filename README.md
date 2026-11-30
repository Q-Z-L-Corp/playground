# Paul & Grayson's Playground

A local, dependency-free arcade monorepo. Four games, one playground.

## Play

With Node.js 20 or newer:

```sh
cd ~/Work/paul-grayson-playground
npm start
```

Open <http://127.0.0.1:4173>, choose a game card, and click inside the game
to use the keyboard. The launcher includes instructions, a fullscreen button
(when supported by the browser), a direct game link, and a link back to the
playground. Leaving a game resets its current round; saves are not added.

No `npm install` is needed. To use another port: `PORT=4174 npm start`.
You can also open [index.html](index.html) directly in a browser without a server.

## Games

| Game | Players | Controls |
| --- | --- | --- |
| [Apex Circuit](games/apex-circuit/index.html) | 1 | WASD/arrows, Shift nitro, P pause, R restart; small-screen driving buttons |
| [Turbo Duel](games/turbo-duel/index.html) | 2, shared keyboard | P1: WASD + Left Shift; P2: arrows + Enter; Space starts/rematches |
| [Meridian: The Oath Duel](games/meridian-duel/index.html) | 1 | A/D move, J strike, K guard, Space dodge, Esc pause; on-screen buttons |
| [Greenhold](games/greenhold/index.html) | 1 | Click/tap tools and tiles, gather resources, build a castle, recruit guards, launch raids |

Turbo Duel requires a keyboard. The other games retain their existing
on-screen controls; no new touch gameplay has been invented.

## Layout

- [index.html](index.html): playground home.
- [play.html](play.html): shared launcher; each game runs in its own iframe
  so game scripts, styles, and keyboard handlers do not interfere.
- [games.js](games.js): catalog, descriptions, and controls.
- [games/](games/): independent npm workspaces, each with a standalone HTML game.
- [assets/](assets/): local SVG artwork; no remote fonts, images, or CDN dependencies.
- [tools/serve.mjs](tools/serve.mjs): localhost-only static development server.

To add a game, put its standalone page at `games/<id>/index.html`, add a
private `package.json` in that folder, then add its catalog entry and artwork.

## Checks

```sh
npm test
```

Tests check catalog targets, artwork, script syntax, and the HTTP routes
used by the launcher. Gameplay and layout should also be checked in a browser.

## Source provenance

Imported from the four requested development sessions. The source workspace
was not moved or modified.

| Game | Original session |
| --- | --- |
| Apex Circuit | `69b0e9f1-ee1f-49ba-9588-3059e1ce6e0e` |
| Turbo Duel | `9fd13a54-264b-4e84-8133-c678eecaf70f` |
| Meridian: The Oath Duel | `a5fb6ad5-a947-4341-84f3-9bf5207c7069` |
| Greenhold | `f115a60b-bf71-4584-ad1f-0dcedcfc8021` |

Both racing sessions originally wrote `tmp/racing-game.html`. Turbo Duel
was recovered from its session's original saved file content, rather than
mistakenly importing Apex Circuit twice. Its only integration changes are
responsive canvas sizing, viewport metadata, and clearing keys on focus loss.
The other three game pages are copied unchanged.

This is a local Git repository only; nothing has been published to GitHub.
