# CouchParty

Play-money Texas Hold'em, Kario Mart, and Bolleyvall for the TV, with everyone's phone as a controller. Bolleyvall is an original 2v2 volleyball prototype with rigged anime athletes. No app installs, no accounts.

**Live:** https://is.gd/couchpartytv
(redirects to https://br-raspy-feather-bdoyz6f3-couchparty.compute.c-8.us-east-2.aws.neon.tech/, a Neon Function in the `couchparty` Neon project)

## Getting started

1. Open the link in the TV's browser. Press **OK** once on the remote to turn on sound and music.
2. Everyone scans the QR code, types a name and picks a color.
3. The first player to join is the host. Choose a game, open it, then configure its settings. For poker, finish with **Deal the first hand**.
4. At the end, the TV shows the results. Press OK, or the host taps **Back to menu**.

The home and Kario Mart setup share **“Jazzy blues” by LushoGames**, a recorded
CC0 track from [OpenGameArt](https://opengameart.org/content/jazzy-blues).
Poker and victory music fade in smoothly; races stop menu music immediately.
Restore the verified source file with `npm run build:menu-music` and verify the
asset/playback lifecycle with `npm run test:menu-music`. Music plays on the TV,
so connected phones do not create overlapping copies.

## Texas Hold'em (up to 12 seats, optional bots, play money only)

- Host options: buy-in $100 / $200 / $500, blinds $1/$2, $2/$5 or $5/$10, finite rebuys, and optional computer opponents. One human can play against bots.
- Your two cards show only on your phone (tap them to hide). On your turn your phone pings and buzzes: Fold, Check/Call, or Raise (min, half pot, pot, all in, or the slider). 30 seconds per turn.
- **Rebuy**: when busted, choose Rebuy or Sit out. Default allowance: two rebuys; the host can approve one extra at a time. The table holds your place while you decide.
- Players are evenly spaced in clockwise order. New buy-ins and explicit sit-outs redistribute spacing without reordering existing players or changing turns.
- Showdown celebrations feature eight original 3D card-mascot scenes with synthesized scores; royal flushes and genuinely split pots have distinct triggers and actual payouts.
- **Cash out**: leave the table between hands and keep your stack on the ledger.
- The TV shows the board, pot, everyone's stack and running net. Side pots and split pots are handled.
- **Ledger**: when the host ends the game (or one player has all the money and rebuys are off), the TV shows bought in, cashed out and net for everyone. Nets always add up to $0. No real money is involved.

## Audio

Recorded sounds and music live in `audio/` and are served through `/game-assets/audio/`; if they can't load, the TV falls back to synthesized sounds.

- Card sounds: [Casino Audio](https://kenney.nl/assets/casino-audio) by Kenney, CC0.
- Music: "Airport Lounge" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (credited on screen).

## Bolleyvall prototype

Choose **Bolleyvall** in the party game picker, open it, set first-to 7/11/15,
then **Take the court**. The first four connected players occupy alternating
Mint/Coral seats; missing seats use bots, extra players spectate. Win by two.
Disconnected players get a bot until they reconnect using their saved identity.

The phone has a floating movement stick and Hit / Set / Pass / Jump buttons.
A grounded Hit passes over the net; Jump + Hit attacks faster; Set feeds your
teammate; jumping beside the net attempts a block. Shots are timed, with a
small input buffer rather than automatic contact.

- **Aim**: the direction you hold while hitting or serving picks the spot on the
  far court (toward the net = short, away = deep, up/down = sideline). No
  direction keeps the safe deep-middle shot. The TV draws your target in your
  team colour while the hit is queued.
- **Motion mode** (toggle on the phone, remembered per phone): tilt to aim on a
  mini court, flick the phone to hit or serve, Recenter to reset the neutral
  pose. iPhone asks for motion permission once via Allow motion.
- **Perfect spike**: a jump hit pressed within 0.14 s of contact is faster and
  counted in the results.
- **Feedback**: the phone shows YOUR BALL (and buzzes) when the ball is landing
  nearest you, your team's touch count, the score and match point. The TV shows
  the serving team, touches, match point and whose ball it is.
- Teammates alternate serves after each side-out, as in beach volleyball. Movement stops after 600 ms of
missing input, and controllers clear captures on cancel, blur, resize or hiding.

`/volley-solo` is standalone same-device practice with three bots, also usable
with WASD/arrows, Space (jump), J (hit), K (set), L (dive). `/test` runs the real
party TV and controller; volleyball has its own bots and does not use simulated
poker guests. The 3D renderer needs WebGL 2; phone controllers do not. The court
art, procedural court textures and synthesized hit/count/point sounds are original.
Default athletes adapt legacy CC0 VRoid hair samples in Blender, with separate
skinned uniforms, humanoid skeletons and animated facial targets. See
`art-source/volley-anime/README.md` and `public/volley-assets/CREDITS.md`.
No Steam assets, source or recordings are included.

Run `npm run test:volley` for physics/rules/room and multi-touch tests.
`npm run review:volley` executes the actual scene builder in a DOM fixture and
exports runtime meshes; Blender can render them with
`scripts/render-volley-review.py` for independent artwork inspection. That render
uses Blender lighting and is not a browser/gameplay screenshot. Real TV/mobile
WebGL performance, input feel and audible playback still need device review.
This prototype has one court, four simple avatars and one bot skill level;
full six-player teams, rotations and replay tooling are not implemented.

## Run it on your own computer

```bash
npm install
npm start
```

It prints the address to open on the TV, e.g. `http://192.168.1.20:8000`. The TV, phones and computer must be on the same Wi-Fi. Phones join at `/play`.

## Deploy updates to Neon

```bash
npm run build          # minifies the pages and bundles everything into dist/index.mjs
npx neon link          # pick the "couchparty" project
npx neon functions deploy couchparty --src dist/index.mjs --no-bundle
```

## Files

| File | What it does |
| - | - |
| `public/tv.html` | TV screen: lobby, poker table, ledger, sounds and music. ES5 JavaScript for old TV browsers. |
| `public/play.html` | Phone controller: join, host table options, poker controls, rebuy and cash out. |
| `src/game.js` | Rooms, players, game menu; hands input to the active game. Works with any standard WebSocket. |
| `src/games/poker.js`, `src/games/handeval.js` | Hold'em rules, betting, side pots, hand ranking. |
| `src/function.js` | Neon Function entry (pages + `/ws` WebSocket). |
| `src/local.js` | Local Node server for development. |
| `test/sim2.mjs` | Plays poker with a fake TV and 3 bot phones (with rebuys) and checks the money always balances: run the server with `CP_FAST=1 npm start`, then `node test/sim2.mjs`. |

## Phone testing

`/test` combines the actual TV screen and actual phone controller in one phone
view. Join the separate test room in the lower panel, then select a game and its
settings there. Poker can add three clearly named simulated players that check or
call, so one person can test the table. They leave when returning to the lobby
and never take Kario Mart controller slots. Kario Mart keeps the real TV race
renderer above the touch controls. **TV only** hides the controller for inspection
(rotate the phone for a wider preview), and
**Enable sound** supplies the required user gesture for menu audio.

The test controller uses separate session storage. Ordinary party identities and
saved preferences are preserved. On phone user agents, `/` opens `/test`; `/tv`
always opens the TV page. TV, Silk/Fire TV, Roku, webOS and Tizen user agents keep
the TV entry. A room link or `/?tv=1` also keeps the TV entry. No TV layout changes
are required. Phone testing is approved for deployment; physical-device checks
remain useful for touch feel, audio unlock and WebGL performance.

## TV compatibility

The game is a plain web page, so it works on any TV that has a modern web browser. It scales to 720p, 1080p and 4K, leaves a 5% margin for TVs that crop the edges, and reacts to the remote's OK / Enter and Play buttons.

| TV / device | How to open it |
| - | - |
| Fire TV (Fire OS: Stick 4K/4K Max, Cube, Omni TVs) | Install **Silk Browser** from the Appstore, open the link, bookmark it. |
| Fire TV on Vega OS (Stick 4K Select, newer sticks) | Use Silk if it's in your Appstore; otherwise a laptop over HDMI. A native Vega app (WebView wrapper) is possible later. |
| Samsung (Tizen) | Built-in **Internet** app. |
| LG (webOS) | Built-in **Web Browser** app. |
| Google TV / Android TV | Install a browser (e.g. TV Bro) or cast a Chrome tab from a laptop. |
| Roku, Apple TV | No usable browser: plug in a laptop with HDMI, or AirPlay/cast a browser tab. |
| Any TV | A laptop on HDMI, browser in full screen (F11). |

Typing the long URL with a remote is painful, so bookmark it once, or add a short custom domain in Neon (Functions → Custom domains).

## Known limits

- The QR image comes from api.qrserver.com (keeps the server tiny). If it doesn't load, players can type the room code at `/play`.
- Rooms live in memory. If Neon restarts the function, the TV and phones reconnect to the same room code, but scores reset.
- Neon may run more than one copy of the function under heavy load; for a living-room game this doesn't come up, but a very busy deploy would need a shared store (Postgres) for rooms.
- Up to 8 players per room.
- TV browsers only allow sound after a button press, so press OK once when the lobby opens.

## Roku app (play straight from the TV)

`roku/` is a native Roku channel, so no computer or screen casting is needed. It connects over a secure WebSocket like the phones do, and falls back to HTTP long-polling (`/api/tv/*`) on Rokus whose OS lacks `roWebSocket`.

Install it once (sideload, free, about 5 minutes):

1. **Turn on developer mode.** Start on the Roku Home screen and press, at an easy pace, Home ×3, Up ×2, Right, Left, Right, Left, Right (use the physical remote). Note the IP address shown, choose **Enable installer and restart**, accept the license, and set a password (username is `rokudev`). The Roku restarts.
2. **Upload the app.** On a phone or laptop on the same Wi‑Fi, open `http://<roku-ip>`, sign in as `rokudev`, choose `couchparty-roku.zip`, tap **Install**.
3. **Play.** CouchParty opens on the TV and stays in your Roku home row as "dev". Scan the QR code with phones to join.

Remote: OK starts or continues, Left/Right move, Play/Pause toggles music, Back exits.

Build the zip: `cd roku && zip -r ../couchparty-roku.zip manifest source components images fonts sounds`.
Roku only allows one sideloaded app at a time; installing another replaces it. Sideloaded apps are meant for development, and Roku can occasionally drop one, for example after an update. If it disappears, upload the zip again.

## Running across several server copies

Neon can run more than one copy of the function at once, each with its own memory. `src/relay.js` keeps that from splitting a game:

- Each room lives in memory on one copy, its owner, recorded in Postgres (`cp_rooms`, with a heartbeat every 5 s).
- A phone or TV that lands on another copy is relayed: its messages go to the owner through `cp_msgs`, and replies come back the same way (polled every 120 ms while relaying).
- When everyone lands on the owner, the usual case, messages never touch the database.
- If an owner stops heartbeating for 20 s, the next join or TV reconnect takes the room over. The game in progress is lost, and players rejoin the lobby.
- Long-poll TVs always go through the database, since each poll can land on any copy.

Without `DATABASE_URL` (local `npm start`) everything stays in memory. Test with two simulated copies: `CP_FAST=1 node test/relay.mjs` (needs `@electric-sql/pglite`).

## Kario Mart (3D)

### Holistic review and follow-up improvements

Phone controls use the approved four-circle diamond: top X/Drift, right A/Drive,
bottom B/Brake or reverse, left Y/Item. The circular joystick floats from the initial
touch and moves radially. Braking belongs to B; vertical thumb movement only steers.
Auto acceleration is configured before the race. The phone and same-device modes
share the controller stylesheet and retain independent pointer ownership.

The broader design refresh and screen inventory are documented in
[the UI audit](docs/UI-DESIGN-AUDIT.md). It is prepared for review; substantial
changes require explicit approval before deployment.

This pass reviewed setup/joining, controller input, driving recovery, power-ups, race clocks/results,
audio controls and graphics lifecycle. Findings were prioritized by player impact and reproducibility:

| Finding | Implemented improvement |
| --- | --- |
| Solo returned directly to setup without displaying race statistics | Results table with places, race times, best laps, highlighted local player, rematch and course selection; victory music continues |
| Setup choices were forgotten and high pixel density was always requested | Validated saved driver/course/speed/opponent/auto-gas preferences, graphics presets and Standard default |
| One mute switch could not balance engine/effects against music | Independent saved music/effects mix buses, plus saved touch steering sensitivity |
| A lost controller packet stream could leave throttle/steering held | Two-second remote input watchdog and phone blur/background input clearing; fresh packets restore control |
| Players had little guidance when facing backward or getting stuck | Sustained wrong-way HUD warning, solo Recover/R with a five-second cooldown, and a short how-to panel |
| Star/Ghost modified shared materials and did not restore all original properties | Per-kart effect material copies; exact opacity/transparency/depth-write/glow restoration |
| Time Trial ghost cleanup disposed geometry shared with live karts | Ghost cleanup now disposes only its owned material copies |
| Repeated races did not explicitly release their WebGL contexts | Idempotent disposal, context release and scene clearing |
| Lap timing omitted the crossing frame; finished karts could update lap records again | Race clocks advance before physics progression, and finished progression is frozen |

`npm run test:kart-review` exercises these behavior regressions with the real engine update path,
synthetic controller loss/reconnect, shared materials/geometry, timing, cleanup and storage failure.
The solo DOM fixture also covers results/rematch, safe text, preferences and recovery. These checks
do not establish rendered layout, subjective audio quality, real Wi-Fi latency or mobile GPU frame rate.

Remaining priorities need hands-on validation or further asset authoring: mobile portrait/landscape
layout and touch feel; sustained two/four-player frame budgets and thermal behavior; controller loss
on real Wi-Fi; musical balance on speakers/headphones; denser authored course scenery and full driver
animation rigs; and AI/item-balance tuning based on human play sessions. Browser use is disabled in
this work session, so no browser screenshot or on-device playthrough is claimed.

### Play and test on one device

Open `/kart-solo` (also linked from the TV home and phone join pages). It is a CouchParty practice
mode using the same CouchEngine, courses, drivers, items, graphics and audio. No room, phone relay or
separate TV is required. Choose a driver/course/speed and opponents, then tap **LET’S RACE** to unlock
audio. The game appears above a touch steering pad and drift/item/brake buttons. Auto acceleration
can be disabled to show a gas button. Desktop keys: A/D or arrows to steer, Space to drift, E/Enter
for items, S/Down to brake, W/Up for gas, Shift to aim backward and Escape to pause.

Solo mode pauses and clears held inputs when the tab loses focus. Pause/resume also controls the
instrumental music; Setup disposes the race before starting another. Victory music loops on the
post-race setup/results screen and stops for the next race. Practice never writes Time Trial records.
The existing TV + phone party flow is unchanged. `npm run test:kart-solo` checks simultaneous pointer
input, keyboard input, cancellation, blur/pause, restart and victory playback with an event-capable DOM
fixture, not browser screenshots or on-device playtesting.

Race audio now uses a quiet sine/triangle motor, softer tire friction, road/rough-surface/air layers,
landing thumps and a compressor on the Web Audio bus. Original fuller instrumental arrangements use
procedurally synthesized piano, mallet, brass-like, string and bass sounds with percussion/room/echo.
These are synthesized instruments, not recorded acoustic performances. Recorded victory/menu music
is retained; see `audio/MUSIC-CREDITS.md`. `audio/kart-instrumental-preview.wav` is a dry arrangement
preview, rendered with `node scripts/render-instrumental-preview.mjs`.

All eight drivers now have independently blinking eyes and character-specific hit/boost/airborne/
celebration head reactions. Mario retains his separate arm controls. These are group-based animation
rigs, not complete skeletal animation packs. `npm run test:kart-audio-upgrades` checks synthesis,
audio-node targets, four arrangements, music pause/final lap and all driver reactions.

Split-screen 3D kart racing for up to 4 phones; extra players watch. Phones steer by tilting (or with ◀ ▶ buttons),
with drift, item and brake buttons; gas is automatic by default. Items: banana, green/red/blue shells, boost, star, lightning.

- The race runs on the TV in three.js (`web/kart`, built to `web-dist/kart.js` with `node build-kart.mjs`).
- TVs load it through `/game-assets/`, pinned to a commit (`web-dist/KART_REF`). The server streams the public GitHub file with the correct MIME type; this avoids jsDelivr's repository size limit. Music uses the same delivery route. Local development serves these files directly from disk.
- Needs a TV browser with 3D graphics (Fire TV, smart TV browser, laptop). The Roku app shows a note and backs out.
- Credits: engine adapted from the MIT-licensed Arcade-Kart-Racer-3D; see `web/kart/NOTICE.md`.

The Mario cast's names, colors, selection IDs and stats share one roster in `src/games/kart-roster.js`.
The race uses `characterSculpt.ts` through `driverModel.ts`, with character-specific bodies in `kartBody.ts`.
The TV resolves player appearance from the selected driver ID, so older room colors cannot recolor the karts.
`node scripts/render-kart-portraits.mjs` renders selection portraits from those same sculptures;
add `--karts` (and optionally `--rear`) for full kart previews in `public/kart-models/`.
Run `npm run test:kart-models` to check menu selection through race assembly, shading and wheel animation.

Driving uses a continuous steering dead zone, quicker counter-steering, and gentler small corrections at
high speed while retaining full lock. Drift release eases rotation and side-slip together and preserves
mini-turbo rewards. Chase-camera aim, heading, drift offset and glider framing settle smoothly; spin-outs
hold the camera direction. Exponential response keeps these transitions consistent across rendering rates.
`npm run test:kart-driving` checks steering and camera response at 30/60/120 FPS, while
`npm run test:kart-spin` covers forward-facing recovery across weapons and courses.

The shared race/studio light rig uses Neutral tone mapping for stronger color retention, a clearer
sun-to-fill contrast, coated paint and reflective shop windows. Dynamic shadows work in multiplayer;
one 2048px world shadow map is updated per frame and reused across the player views. Its projection is
explicitly refreshed after sizing the shadow camera, so coverage reaches the whole racing surface.
Terrain-conforming static contact decals and kart blob shadows remain on low quality; these decals
are an approximation, not baked lightmaps. `npm run test:kart-multiplayer-art` checks course coverage,
terrain contact shading, preview rosters and two/three/four-player rendering layouts.

Open `/kart-art?view=race&players=2` or `/kart-art?view=race&players=4` for auto-driving split-screen demos
using the actual race renderer, cameras and HUD; no phones or shared rooms are needed.

The presentation pass adds tileable normal/roughness maps to asphalt, terrain and tires, subtle
plaster/fabric normals on village/Mario assets, and visual suspension, acceleration pitch, corner lean
and impact reactions. Skin/face geometry and driving physics are preserved. Small detail maps are
cached and shared; geometry and draw counts do not grow for surface detail. These are procedural
material upgrades, not a complete new painted texture set or a fully skeletal character-animation pack.

`raceHud.ts` mounts persistent DOM nodes: updating the race clock no longer rebuilds the item, lap,
player and place graphics. It adds angled player badges, outlined placement numbers, a drift-charge
bar, pickup/overtake animation and a reduced-motion alternative. Kart menu/controller headings use
the same heavier typography. `npm run test:kart-presentation` exercises normal data, map reuse,
persistent/inert HUD text, event-driven animation and the cosmetic motion at 30/60/120 FPS.

Modern visual references: [Mario Kart World](https://www.nintendo.com/en-gb/Games/Nintendo-Switch-2-games/Mario-Kart-World-2790000.html)
and [Sonic Racing: CrossWorlds](https://asia.sega.com/SonicRacingCrossWorlds/en/courses.html).
The SEGA stadium reference illustrates the larger remaining gap: layered architecture, dense trackside
detail, signage, controlled reflections and a strong course-specific visual identity. Those require
further environment authoring; microtextures alone cannot reproduce them. No reference game assets
are included in the runtime. `presentation-study.png` is an offline Blender/illustrative-typography
study, with sample HUD values, not a screenshot of the DOM HUD. Recreate it with the offline split
export/render scripts, then `node scripts/pack-split-preview.mjs --modern`.
The static `public/art-review/four-player-lighting-study.png` is an **offline Blender study**, not a
browser screenshot: geometry and poses come from the game, but material shading, lighting and HUD
differ. Reproduce it with `node scripts/export-split-scene.mjs`, Blender in background mode running
`scripts/render-split-scene.py`, and `node scripts/pack-split-preview.mjs`.

Items use `itemModels.ts`: shells, mushrooms, Super Star, Bob-omb, Blooper, Boo, Bullet Bill and question boxes.
The TV HUD and phone controller use transparent icons rendered from those meshes (`public/kart-items.json`).
Bullet Bill also replaces the visible kart while that power-up is active.
`courseScenery.ts` supplies Mushroom Village, Sunshine Harbor, Snowbell Village and Rainbow Metro with
roadside towns, shops, residents, street lamps and course landmarks. Static scenery is batched by material;
building placement leaves the road and shortcuts clear.
Run `npm run build:kart-art` for offline item and course renders, and `npm run test:kart-world`
for item throws, pickup boxes, shared icons and village/shortcut clearance checks.
Preview images in `public/item-previews/` and `public/course-previews/` are offline renders of game meshes.

Race countdowns use original, pre-rendered chimes in `countdownAudio.ts` (three rising cues and a GO chord).
`npm run build:countdown-preview` exports the same audio to `audio/kart-countdown-preview.wav`.
At race finish, the TV starts `audio/kart-victory.mp3` and keeps it looping across replay, podium,
Cup standings and final results, even after the 3D engine is disposed. Starting a new race or returning
to the lobby changes the music. The recording is credited on the TV and in `audio/MUSIC-CREDITS.md`.
`npm run test:kart-audio` checks the countdown samples and the celebration playback lifecycle.

Each circuit has two orange trick ramps, a cyan glider ramp, a warning-marked stone crusher and a moving
mushroom delivery cart (`courseFeatures.ts`). Aim for the middle of a ramp at speed; tap Drift **after takeoff**
to perform a trick and earn a landing boost. Gliders open automatically; steer normally while airborne.
The crusher leaves both outside lanes clear, and the cart can be dodged. Star/Boo/Bullet Bill protection
and airborne height are respected by hazard and kart collisions.

Time Trial saves the fastest complete run and best lap on the **current TV/browser** (`timeTrial.ts`).
The next trial shows a translucent, non-colliding ghost of that run. Course, speed and lap count have separate
records. These records do not sync to phones or other TVs; unavailable/full browser storage falls back to a
session best without interrupting the race. `npm run test:kart-features` simulates complete laps on all courses,
checks trick/glider/hazard behavior and validates ghost playback and saved-record failures.
`node scripts/render-kart-portraits.mjs --glider` renders the actual kart/glider assembly to `public/kart-features/`.

## Deploying page changes

The first focused art benchmark is Mario, his kart, the Mushroom/Green Shell and the first four
Mushroom Village shop sites. `scripts/build-hero-slice.py` authors the meshes through Blender's Python API,
UV unwraps each asset and bakes color, ambient occlusion and roughness atlases. These are explicitly designed
surfaces and details authored by script, not a claim of manual sculpting or Nintendo-equivalent production art.
The editable scene is `art-source/hero-slice.blend`; portable textured GLBs and PNG atlases are in
`public/hero-assets/`. `hero-assets.json` bundles compact geometry and the atlases for reliable loading.
Browser textures upgrade from a small embedded preview to the full baked image during the race intro.
`heroAssets.ts` preserves independent arm/eye controls for steering, blinking and a podium pose, and batches
the static pieces by material. Other drivers retain the previously approved models and faces.

Rebuild with Blender `--background --python-exit-code 1 --python scripts/build-hero-slice.py`.
Re-export edits to the baked source with `--background art-source/hero-slice.blend --python-exit-code 1
--python scripts/export-hero-slice.py`. `npm run test:kart-hero` validates topology, UVs, atlas bytes, textured
GLBs and live mesh/animation assembly. `/kart-art?view=race` runs the actual CouchEngine with an AI-driven
Mario on Mushroom Village; it creates no shared room and writes no Time Trial records. This is the racing
camera view for judging the benchmark. `/kart-art?collection=course&model=meadow&feature=market` focuses
the authored shop district. Offline Blender asset studies remain labeled separately from gameplay views.

Each course has an interactive shortcut (`shortcutAdventure.ts`): Garden Dash and Metro Express are
always open, with rough ground that makes the cut slower than the main road without a boost. A Mushroom
or an earned, charged mini-turbo can make the cut worthwhile. Their entrance arches have no gate leaves
or collision barrier. Tideway alternates dry and flooded sand; Crystal Cut has slippery ice and snowdrifts
that boosts flatten briefly.
Mushroom signs mark the approach; dashed minimap lines show the routes and their current state.
Time Trial starts each racer with **3 mushrooms for the entire run**, with no random boxes or coin pickups.
Garden Dash and Metro Express use v3 Time Trial keys for the open-route rules; the other courses retain v2.
Old records remain stored under their old keys. `npm run test:kart-shortcuts` drives every cut with real physics
and an actual Mushroom, compares open rough cuts with the main road and a charged drift boost, and checks
progress, entrance clearance, tides, snow and exact three-charge consumption.
Open `/kart-art?collection=course&model=meadow&feature=shortcut` to inspect the new route in the game renderer.

The full art pass uses Blender-remeshed character surfaces in `sculpt-assets.json`, swept kart bodywork,
separate shell plates, fabric/rubber roughness maps, rounded village buildings, tiled roof ridges,
modeled spectators and paved track verges. `artDirection.ts` supplies the shared physical lighting,
reflection environment and tone mapping. `/kart-art` is a phone-friendly WebGL studio using the same
runtime models, proportions and light rig; it includes every character, kart, item and course.

To rebuild the continuous sculpts, run `node scripts/prepare-sculpt-assets.mjs`, then Blender in background
mode with `--python-exit-code 1 --python scripts/sculpt-assets.py`. Blender is an authoring dependency only;
players receive the compact sculpt meshes in the game bundle, with no Blender or model downloads at runtime.
`npm run test:kart-art` checks sculpt coverage, body preservation, mesh orientation, geometry/draw budgets,
track materials, road texture repetition and paving. Existing race/audio tests cover retained behavior.

`node scripts/export-art-scenes.mjs` followed by Blender `--python scripts/render-art-studio.py`
(append `-- --items` for items) produces independent studio studies of the runtime meshes in `public/art-review/`.
Those are Blender renders with studio lights, **not gameplay screenshots**. The older PNG course and portrait
renderers are also offline asset previews. Browser rendering must be checked separately; disabled browser
access must never be worked around or described as a successful live visual test.
The shipped menu portraits and item icons are rendered with Blender using `render-game-icons.py`
(`-- --portraits` for the character portraits), then embedded using `node scripts/pack-rendered-icons.mjs`.
The simpler CPU scripts remain useful for geometry inspection; rebuilding them alone will replace the
studio UI artwork, so rerun the Blender icon render and pack step before an art release.

The game picker only selects and opens a game. Kario Mart’s mode, speed, driver,
course, laps and items are chosen inside its setup menus. Personal steering and
automatic acceleration live on the in-game driver step, alongside **Ready**.

Poker setup happens after selecting **Start Texas Hold’em**: the host chooses the
buy-in, blinds and rebuys, then taps **Deal the first hand**. The TV shows the table
choices before any cards are dealt. During play, numbered seats and their bets
surround the oval table; the phone shows its matching seat number.

The server fetches the TV and phone pages from this repo at the commit in its `PAGES_REF` setting.
After changing a page: `npm run build`, commit `web-dist/pages`, push, then set `PAGES_REF` to that commit.
Server code changes still need a function deploy.
