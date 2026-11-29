# CouchParty screen audit and design refresh

Reviewed 2026-11-28. This covers the existing TV, phone, solo and art-viewer
surfaces. There are two games in this repository: Kario Mart and play-money
Texas Hold'em. No unrelated VTeam screens or data services are involved.

## Poker and cover follow-up

Follow-up: Kario Mart's personal steering and automatic acceleration preferences
now appear only on its in-game driver step. The shared game picker contains no
game settings. Existing mode/speed/course/rules menus remain inside Kario Mart.
The driver-step preferences retain sensor permission/fallback and saved choices.

Bryan requested a better Kario Mart cover, a dedicated poker setup after selecting
and starting the game, and players seated around the table instead of a roster.

- `public/kart-cover.jpg` is an offline Blender render of the actual Mario, Luigi
  and Peach kart meshes, lit together on a track. It replaces the tiny cartoon
  cover on both TV and phone game pickers. Rebuild with `export-art-scenes.mjs`
  and `scripts/render-kart-cover.py`; it is artwork, not a gameplay screenshot.
- Poker now transitions lobby → setup → game. No poker engine, buy-in or deal
  starts until the host confirms “Deal the first hand.” Stakes only change in
  setup; choices survive returning to game selection. Invalid values, guest
  changes and attempts to switch games from setup are rejected by the server.
- TV setup shows the chosen stakes while the host configures them on their phone.
- Two through twelve seats sit around an oval felt table in server seat order.
  Each seat has its number, player name, stack, dealer/turn/winner state and last
  action. Bets sit closer to the center at the matching seat angle, with matching
  chip color and player label. The phone identifies its matching seat number.
- Automated real-room and DOM checks cover this flow and 2–12 seat/bet placement.
  Browser and device layout checks remain pending. Updated review scenes include
  three players, a full twelve-player table, setup on phone/TV, and private cards.

## Design decisions

Phone testing follow-up (approved for deployment): `/test` hosts the actual TV and controller
pages in a separate room. Phone home entry redirects there; explicit `/tv`, room
links, TV override, desktop and known TV user agents preserve the TV entry. The
existing TV composition is unchanged. Test player identity/preferences use
separate session storage. Three clearly named simulated poker players check/call
in setup/play and leave on return to the lobby; they do not join kart races.
Parent messages accept only the same-origin TV frame. Changing view/size releases
held driving inputs. The sound button calls the same-origin TV sound unlock from
a user gesture. Page exit closes simulated players; cache restoration starts a
fresh test session. Automated route/DOM tests pass; actual Safari/Android touch,
iframe audio unlock, orientation and WebGL performance still need device review.

Menu audio follow-up: TV home and Kario Mart setup now use “Jazzy blues” by
LushoGames (CC0, OpenGameArt), replacing the initial procedural menu study.
Source URL, license and original-file digest are recorded in the music credits
and `audio/main-menu-source.json`; the recording is stored unchanged in the repo.
The first TV interaction enables playback. Switching setup screens preserves
position; poker/victory tracks crossfade over 720 ms. Race starts stop all menu
tracks and cancel fades, and race key presses cannot restart menu music.
Asset checks verify the original recording's bytes/digest and credits;
playback fixtures cover the interaction gate and transition lifecycle. Listening
and musical balance on real TV speakers/headphones remain user review tasks.

The shared direction is a welcoming living-room arcade: midnight blue surfaces,
warm cream text, mint actions, muted rose and gold accents, rounded panels,
deliberate spacing and original room/card artwork. Artwork supports joining and
game selection; it does not compete with live gameplay or private cards.

The approved controller keeps its own purple shell, circular joystick and four
equal round buttons: top X/Drift, right A/Drive, bottom B/Brake or reverse, left
Y/Item. Only the game and player/driver identity appear in its header. The joystick
floats from the initial touch and moves radially; vertical movement never brakes.
Auto acceleration is configured before racing. A still accelerates in manual
mode; B always overrides it. This supersedes the earlier two-button/pedal drafts.

## Screen inventory

| Surface/state | Finding | Implemented response |
| --- | --- | --- |
| TV home / room creation | Unrelated flat panels, no welcoming hero | Original illustrated lounge header, cohesive game tiles and room-code panel; QR remains operational |
| TV player joining / empty room | Player list and waiting state blend into background | Clear joining rail, softly raised player chips, distinct start hint; actual player count stays dynamic |
| Phone join / validation | Utility form with little identity | Lounge artwork, compact introduction, grouped fields, clear input focus and validation banners |
| Phone host lobby / table options | Plain stacked selectors and weak selected state | Illustrated game covers, mint selection, grouped settings, 44px choices |
| Phone guest waiting | Mostly empty text | Lounge illustration, stronger status heading and supporting text |
| Phone connecting / reconnection | Plain spinner and message | Matching room illustration and themed status; reconnect behavior preserved |
| Kart mode, speed and rules menus | Visually disconnected from the main app | Cohesive menu surfaces, selection borders, headings and step indicators; original mode/speed artwork retained |
| Kart driver selection / course voting | Existing approved artwork should be preserved | Keep character portraits, faces, course art, votes and roster semantics; harmonize surrounding cards |
| Phone kart preferences | Auto acceleration not wired to manual joystick throttle | Configurable pre-race On/Off; packet throttle now respects it in both steering modes |
| Phone live kart controller | Superseded large rectangular two-button layout | Approved four-circle diamond, radial floating joystick, minimal header and capture-loss protection |
| Kart live race / HUD | Existing race art already had a separate tuning pass | Keep 3D rendering, HUD, shaders, physics, music and timing; no speculative gameplay redesign |
| Kart loading / unsupported device | Compatibility state must remain available | Existing truthful loading/unsupported UI and server handoff retained |
| Kart replay / podium / cup standings | Should match menus while preserving music | Surrounding menu/standings styling harmonized; victory music and timing unchanged |
| TV poker / board / current turn | Flat felt and undifferentiated seats | Layered felt texture, rail, subtle card-club mark, physical cards, distinct turn and winner states |
| TV poker with 9–12 players | Dense rows require their existing compact layout | Retain compact seat/table rules while refreshing surfaces and contrast |
| Phone poker / private cards | Cards and actions lack depth and separation | Tactile cards, restrained felt glow, readable turn banner, grouped betting controls |
| Poker hidden cards / folded / all-in / rebuy / cash out / spectators | State clarity and privacy are critical | Patterned card backs; preserve card hiding and action gating, keep bank/spectator explanations visible |
| TV and phone results | Generic end screens | Unified result panels, warmer winner heading and lounge artwork on phone; actual ledger/rank semantics retained |
| Solo setup / preferences / help | Separate visual language | Matching room artwork, surfaces, inputs and accents |
| Solo controls / pause / recovery | Must agree with the phone controller | Shared four-button stylesheet and floating radial origin; keep pause/recover and saved preferences |
| Solo results / rematch | Already implemented recently | Harmonize results panel and local-player highlight; retain race-again workflow |
| Art studio | Separate pale utility controls | Coordinated warm/light controls and typography; existing 3D assets and viewer behavior preserved |
| Invalid page (404) | Bare “Not found” response | Branded, responsive recovery page with Join and TV links; health/API behavior unchanged |

## Artwork and maintainability

- `public/party-lounge.svg` and `public/poker-night.svg` are original SVG artwork,
  authored for this refresh with no stock/generative subscription or download.
- `public/party-theme.css` owns shared presentation. `public/kart-controller.css`
  is shared between phone and solo controls to prevent layout drift.
- `scripts/presentation.mjs` embeds these into production and local pages. Inline
  art IDs are namespaced per instance; no extra image request is required.
- Existing approved character/item/track art remains in use. The poker game tile
  now uses the new card illustration instead of its old small placeholder art.

## Validation and review boundaries

Automated DOM fixtures execute the real phone/TV render functions, including
joining, hosting, waiting, poker turn controls, hiding cards, menus, controller,
results and connection states. They generate fifteen static review scenes with
sample data and no live connections. They are previews, not device screenshots.
The review helper uses the `jsdom` development dependency; it is not included
in the production function or the game bundles.

Transport-free room tests exercise real joining/host permission checks, 12-player
poker card privacy and chip accounting, results/rejoining, four kart seats and
spectators. Controller tests cover manual/automatic acceleration, brake priority,
multi-touch, radial movement, capture cancellation and focus changes. Existing
solo/audio/game checks remain relevant.

The original SVGs were rendered and inspected offline. Full browser visual checks
and hands-on Safari/Android/TV testing have not been completed in this session.
Required follow-ups are viewport/overscan checks at 720p/1080p/4K, 12-player seat
density, short phone landscape layouts, phone keyboard/zoom behavior, controller
feel, and unsupported-vibration behavior on real hardware. A local socket attempt
was blocked by environment loopback restrictions; transport-free lifecycle tests
passed instead. No live poker room or production deployment was used for testing.

## Deployment gate

Prepared on `codex/couchparty-design-refresh` for review. Do not deploy this broad
redesign until Bryan approves the concrete review. Approval to implement the
controller or prepare the refresh does not authorize deploying the rest of the
redesign. Runtime asset pins must be updated using the normal two-commit release
flow only after that approval.
