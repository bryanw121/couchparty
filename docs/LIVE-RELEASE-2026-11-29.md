# Verified live controller release

## Wrong-way alert: current deployment 52

Deployed at 2026-11-30 05:20 UTC. PAGES_REF is now
`d0ad036d663ba4b2df5f2e236b1cd4a955a18dfe`; game assets are
`37f0c6198170d785c959e2babd684c00a80e3611`. The existing 1.5-second wrong-way
detector now drives a prominent gold turn-around sign with a U-turn arrow in each
driver's HUD and a compact phone indicator. Spins, airborne motion, slow/stopped
racers and finishes remain excluded; correction clears immediately and shortcuts
use their own direction. The HUD sign appears only during racing.

Detector tests passed at 30/60/120 FPS, along with per-driver HUD/phone DOM tests,
server forwarding, presentation and controller regressions. Live release checks
passed, including exact asset bytes, wrong-way phone message activation/clearing,
game sessions and the retained steering timing fix. Physical-device visual
inspection remains outstanding.

## Steering hotfix: deployment 51

Deployed at 2026-11-30 05:14 UTC after Bryan requested the steering timing fix.
PAGES_REF is now `fc0d27e34e2381e82f7616ae1991a0fef3773854`; game assets remain
`341b658f24e54a9980b6485dc11c8ba1f8b47f42`. The final throttled joystick
adjustment now flushes at the end of the 20ms window rather than waiting for the
250ms heartbeat. Immediate button/reset messages cancel pending analog sends.
Direct/fallback fake-clock tests and controller recovery tests passed. The live
page matched its published commit exactly; its actual minified bootstrap also
passed the controlled-clock DOM fixture in `scripts/verify-steering-hotfix.mjs`.
This does not establish physical phone-to-TV latency.

## Original controller release

Bryan explicitly approved deployment on November 29, 2026. Neon deployment **50**
completed at 2026-11-30 03:53 UTC (November 29 in Chicago).

- Project: `morning-block-94773746`
- Branch: `br-raspy-feather-bdoyz6f3`
- Function: `couchparty`
- URL: https://is.gd/couchpartytv
- Source/game assets: `341b658f24e54a9980b6485dc11c8ba1f8b47f42`
- PAGES_REF: `2b175e93d36284a4d38dddbbb1813da1bdc63ecd`
- Git branch: `codex/couchparty-controller-release`
- Isolated release checkout: `dist/controller-release`

Includes phone and TV/desktop fullscreen, joined-player roster on every phone,
larger right-aligned Kario Mart controls, relaxed off-road boundaries, deployed
item shields plus one reserved pickup, roulette audio, direct steering with
fallback and latency diagnostics. Earlier volleyball model and gameplay studies
remain in the original development checkout and were not released.

The live deployment before this update was **49**, whose public asset commit was
`fb114b3ef64b4be4932dc086e7d782c1834b1d07`, newer than the original local HEAD.
That commit was merged into the isolated release to preserve its graphics,
models, textures, course loading/cache improvements and quieter victory music.
Do not deploy the original development checkout directly over this release:
reconcile it with the release branch first, preserving unfinished art work.

Verification passed against production using a new disposable room:

- Live pages, mobile routing, fullscreen/player-list markup and exact Kario Mart,
  volleyball, poker bundle and existing athlete model bytes.
- Shared joined-player roster, lobby departure and retained in-game disconnect.
- Poker settings/bots, private cards, seating, blind/dealer labels, timer,
  server-awarded celebration and results.
- Volleyball readiness, bots, countdown, movement, stale-input stopping and exit.
- Kario Mart setup, sequenced steering, reserve-item HUD messages, diagnostics
  round-trip response and game exit.

The short link was checked and points to the updated function. Actual iPhone/Mac
rendering, loudspeaker quality, real WebRTC peer connectivity and TV display
latency remain physical-device checks; the protocol and DOM/API tests do not
establish those results.
