# AHME HUNTER — Super Coin Adventure

An original, free-to-play browser platform game built with HTML, CSS and vanilla JavaScript.

## Play locally
Open `index.html` in a modern browser. There is no build step or dependency installation.

## Controls
- Move: Arrow keys or A / D
- Jump: Space, Up Arrow or W (hold briefly for a higher jump)
- Dash: Shift (or the on-screen DASH button)
- Pause / resume: P or the Pause button
- Restart: R
- Mobile: use the on-screen left, right and jump buttons
- Fullscreen: use the fullscreen button

## Current game features
- Eight themed worlds: Sunny Hills, Crystal Caves, Sky Kingdom, Neon City, Volcano Run, Frozen Frontier, Ancient Temple and Starfall Galaxy
- English and Urdu interface toggle with saved language preference, including translated world names and right-to-left layout
- Responsive canvas playfield and mobile touch controls
- Time-scaled movement, jump buffering and coyote-time forgiveness
- Clear boss objectives, hit feedback, victory rewards and a final flag goal
- Coins, moving enemies, stomp attacks, shield/speed/magnet power-ups and escalating boss battles with health bars
- Dash burst, coin-combo scoring and persistent achievement unlocks with on-screen celebration toasts
- Three hearts, live coin counter, total points, world progress and campaign timer
- Pause/resume, restart, fullscreen and sound toggle (including keyboard shortcuts)
- Best score, unlocked-world progress and sound preference saved locally on the player's device
- Original canvas-drawn characters, scenery and effects; no third-party art assets

## Install and play offline
The game is a Progressive Web App (PWA). On supported browsers, use the browser menu or install icon to add it to your home screen/desktop. After the first successful load, the app shell is cached for offline play. The game stores progress locally on the same device; it does not use an account or sync saves between devices.

## Project structure
- `index.html` — page structure and game interface
- `src/style.css` — responsive layout and visual styling
- `src/game.js` — game loop, physics, levels, enemies, scoring, audio and saves
- `assets/favicon.svg` — browser tab icon
- `assets/app-icon.svg` — installable app icon
- `manifest.webmanifest` — install metadata
- `sw.js` — offline app-shell cache
- `src/pwa.js` — service-worker registration

## Publishing and earning
This repository is a static browser game. It can be hosted on GitHub Pages or another static host. Hosting does not automatically generate income. To earn, the game needs distribution, an audience, and approval/integration with a suitable game portal or advertising partner. Do not add ads or payment collection until the platform's rules, privacy requirements and account eligibility are understood. Never promise players cash prizes or collect personal data without a real, secure system and clear terms.

## Quality checklist before public launch
- Test current Chrome, Edge, Firefox and Safari.
- Test keyboard, touch, small screens, landscape/portrait and fullscreen.
- Test pause/resume, tab switching, sound permission and saved best score.
- Play every world from start to finish; tune difficulty with real player feedback.
- Add analytics only with appropriate disclosure and consent.
- Confirm licences for any new fonts, music, sound or art added later.

## Roadmap
Potential next milestones: original music and sprite artwork, more enemy types, boss encounters, accessibility options, player testing, portal SDK integration and a verified public deployment.

Created for AHME HUNTER.
