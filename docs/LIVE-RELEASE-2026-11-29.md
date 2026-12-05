# Verified live controller release

## Manual serves, race completion and map collisions: current deployment 71

Deployed with Bryan's explicit "Okay deploy" approval at 2026-12-02 04:46 UTC
(December 1 in Chicago). PAGES_REF is
`0ccfd8b57c7089113c6132c49765eb05149d3fc2`; KART_REF is
`baee1940ea3773725e81c5c871dbf5f824e82d13`; MENU_REF remains
`ff881166778f400e52781b4285c7352227ca7ef8`.

Human volleyball servers now wait for an explicit fresh SERVE press; other
players see WAIT, bots serve automatically, and reconnect/disconnect transitions
reject stale serve inputs. Match music continues while waiting. Kario Mart
waits for every human racer to finish instead of ending 25 seconds after the
first finisher. Times and finishing order remain stable; the host may still
explicitly end an abandoned race.

Karts now follow the rendered terrain and road triangles, including during
spin recovery, rather than following the road height while underground in
off-road hills. Registered sponsor panels, tree trunks, grandstand supports and
procedural building boxes use spatially indexed swept collision bounds;
rotated bounds preserve open corners, airborne racers clear low obstacles,
and contacts preserve tangential movement. Tree placement avoids shortcuts.
Ramp support applies when slow, stationary or reversing; speed only gates
takeoff, rather than whether the ramp exists.

Preflight discovered newer live deployment 70 and origin/main artwork commits.
Merged origin/main through `6f27efc` to preserve Daisy/Yoshi portraits and models,
eight biome landmark GLBs and ten PBR item GLBs. Existing Mario/Luigi/Peach
weighted steering rigs remain; Daisy/Yoshi do not require those older rigs.
The original development checkout was left untouched.

Checks passed: four-map rendered-triangle ray intersections (2,910 samples),
ground/spin/ramp contact, swept/rotated collisions, open driving lanes and
shortcut centers; 2/3/4-human race completion; driving, spin, shortcut, race
features, steering rig/loading, full volleyball coverage and Safari join
regressions. The HTTP/WebSocket checks passed with loopback access. Builds and
diff checks passed. Live exact page hashes/runtime header, gameplay bundle
bytes, 23 driver/map/item GLBs, music, six menu films and Safari ranges passed.
Disposable live-room poker, manual volleyball serving/movement/stale-input
recovery/results and Kario Mart steering/HUD/exit passed. The published Join
form reached a new room with simulated older Safari and denied storage/history.
Physical device rendering/playback was not tested. Collision preview is a
terrain diagnostic, not a gameplay screenshot.

## Poker setup and volleyball music/results: deployment 68

Deployed with Bryan's explicit approval at 2026-12-02 00:58 UTC (December 1 in
Chicago). PAGES_REF is `142e67ebc57175e7e008041dfff75fb13a3f99cd`;
KART_REF is `4271a89663eb00ef228fb70e8fedca12ae973cc7`; MENU_REF remains
`ff881166778f400e52781b4285c7352227ca7ef8`.

Poker setup on the TV now has native controls for computer players, buy-in,
blinds, rebuys and rebuy limits, plus Deal and Back buttons. Changes synchronize
with the host's phone. All computer counts 0–11 are available within the twelve
seat capacity; summaries distinguish joined humans from computers. Native
control key events no longer accidentally trigger the global Deal command.

Bolleyvall includes original match and victory music, with TV-owned playback
for network matches and separate solo playback, muted until interaction and
paused in the background. End results show per-player points won, aces, spikes,
blocks, passes, sets, saves and errors, plus duration, rallies and longest rally.
Counters reflect actual contacts and scoring; partial games are marked as ended
early. The TV, phone and solo share the results interface.

The release merges all deployed join fixes. Build and targeted poker/volleyball/
join/privacy/control regressions passed. Live exact page pins/hashes, both new
music tracks, volleyball bundle, all six retained movie bytes/ranges, and the
published Join form under simulated older Safari and denied storage/history
passed. Disposable-room checks also passed interactive TV poker setting updates,
private-card play and results, volleyball scoring counters in final results,
and Kario Mart menu/steering/HUD/exit. Physical-device audio/playback remains
unverified.

The pending feature checkout is now reconciled and deployed; the isolated
`dist/join-hotfix` checkout remains the older hotfix history and must not be
deployed over this release.

## Safari join compatibility: deployment 67

Deployed at 2026-12-02 00:54 UTC (December 1 in Chicago). PAGES_REF is
`1a09aefcded0acfe4c20cf0ede865fb19e7cfa96`; function source is
`9fa1eeb`. KART_REF and MENU_REF remain
`ff881166778f400e52781b4285c7352227ca7ef8`.

Bryan reported Safari kept Join disabled. Tests established that joining works
with cookies and both storage APIs denied. Reproduced an older-Safari failure:
the optional player roster's unsupported `replaceChildren` call threw after a
successful server join, before the lobby opened. The code now uses compatible
child removal, isolates optional roster failures, tolerates blocked history
updates and only clears the connection deadline after usable state rendering.
Join shows explicit progress and recovers to an actionable error if rendering
fails. This reproduces a matching failure condition, not a physical-device
diagnosis of Bryan's browser version.

Deployment 66 reported completed but repeatedly served the prior phone page.
Deployment 67 adds a public `x-couchparty-pages` response header; the runtime pin
and exact page bytes now match the intended commit. The published phone form
reached a fresh live room with older Safari APIs, denied storage/history/audio
and Safari-style request headers in the DOM/network fixture. Page hashes, all
six retained movie bytes/ranges, roster/phone-test fixtures and the build passed.
Physical Safari touch inspection remains outstanding. Pending poker/volleyball
feature changes remain outside this deployment.

## Phone join recovery: deployment 65

Deployed at 2026-12-02 00:45 UTC (December 1 in Chicago) as a focused repair
after Bryan reported that Join did nothing. PAGES_REF is
`32220b7ae0c9f8b6cc9bab449362f84702567404`. KART_REF and MENU_REF remain
`ff881166778f400e52781b4285c7352227ca7ef8`; server/game logic is unchanged.

Removed a global touchend cancellation that swallowed a second button's native
click when taps were less than 350 ms apart, including color followed by Join.
Audio initialization failures can no longer interrupt joining. A 12-second
deadline releases a stalled Join button and explains retrying; cached-tab
restoration replaces its socket, and old socket events cannot disturb a new join.

Before release, nine fresh live joins and the published phone form succeeded,
so this was not reproduced as a general server outage. Fixtures reproduced and
checked touch cancellation, denied audio, stalled connections, retry, first-state
confirmation and cached-tab recovery. After release the actual published phone
script's touch handlers and denied-audio Join form reached a new live room.
Exact deployed pages and all six unchanged movie bytes/ranges passed. Physical
phone touch behavior remains unverified. Reload TV and phone to receive the fix.

This isolated worktree is `dist/join-hotfix`, branch
`codex/couchparty-join-recovery`; its commits also advance the remote
`codex/couchparty-controller-release`. The other release checkout still holds
uncommitted poker controls and volleyball music/results awaiting approval;
reconcile this hotfix history before publishing them. Neither feature is live.

## Steering grips and three speed classes: deployment 64

Deployed with Bryan's explicit approval at 2026-12-01 18:18 UTC. PAGES_REF is
`ef7738447d7e5c75d6dcfed01784acce361bd314`; KART_REF and MENU_REF are
`ff881166778f400e52781b4285c7352227ca7ef8`.

Mario, Luigi and Peach now have weighted arm skeletons and runtime two-bone
steering IK. Hands follow fitted wheel rims through turns, body movement,
shrinking and celebrations. Multiplayer instances clone independent skeletons;
loading failures preserve the playable fallback. Other procedural drivers retain
their existing poses. Original painted textures and face geometry are preserved.

Menus offer only 50cc, 100cc and 150cc, each with its own racing film. The home
film and cover use the current sculpted models and gripping poses. Kart bounds
were checked across the rendered animation to prevent overlapping opponents.

The approved six-second close-up preview showed all three drivers steering.
Build, runtime grip/loading/multiplayer fixtures, driving/solo/menu regressions,
native rendered hand contact and decoded film checks passed before publication.
Live exact TV/phone/solo pages, six menu films, video ranges and all three rigged
driver model bytes passed. Disposable-room smoke checks passed for poker,
volleyball and Kario Mart, including the three-class menu, 150cc race start,
steering relay, item/wrong-way HUD and player roster. Physical phone/TV rendering
remains unverified.

## Cinematic racing preview: deployment 63

Deployed at 2026-12-01 05:56 UTC. PAGES_REF is
`64c2caccf57fdd2ba7d3764adf500fae78f5b406`; MENU_REF is
`64174e2b571960c9eae7890fe2815710bf7dd127`.
KART_REF remains `51941dd09e5befe6549600deb1987c20f4781937`.

The Kario Mart home/speed preview is now an eight-second, five-shot racing short:
rear-chase rocket launch with exhaust/tyre puffs, side/rear drift close-up and
item-box pickup, green-shell shot with an opponent hit/spin/recovery, a boosted
ramp jump with an aerial rotation, and an overtaking/confetti finish. The camera
uses deliberate cuts and fits the principal subjects at eleven action points.
This changes offline menu artwork, not gameplay mechanics or the other games'
films. The four cc choices still control the preview's pace, and existing lazy
loading, reduced-motion and stop-on-gameplay behavior remains intact.

The finalized H.264 film is 609,737 bytes at 512x288, 24 FPS, 192 frames. Native
encoded launch/shell/jump/finish frames were inspected. Existing menu lifecycle
fixtures, native frame-count decoding, build and published byte checks passed.
Live exact TV/phone/solo pages, all menu-film bytes and Safari-style ranges/HEAD
passed. Physical TV/browser playback remains unverified. A playable eight-second
preview was included with the completion message.

## Standard cc classes and full racing animation: deployment 62

Deployed at 2026-12-01 05:31 UTC. PAGES_REF is
`7878ebf32b998a30c7882e5fb3274f166cd33c42`; KART_REF and MENU_REF are
`51941dd09e5befe6549600deb1987c20f4781937`.

Bryan rejected invented tier names and a scene of wiggling cars. TV, phone and
solo now use 50cc / 100cc / 150cc / 200cc. Existing chill/fast/turbo IDs preserve
saved settings/records; the new 200cc ID has a genuinely faster 1.45 multiplier,
versus existing .8 / 1 / 1.2. Solo stores and starts the new class correctly.

The replacement 5-second, 512x288, 24 FPS racing film is 328,072 bytes. Karts
travel 60 metres through a continuous S-bend, with articulated rolling wheels,
front-wheel countersteering, a drift/spark trail, two overtakes and a tracking
camera. Camera framing was checked against all kart bounds at five action points.
The MP4 was decoded and native frames inspected. It is an offline animated menu
film, not a gameplay recording. Home and speed menus use the new pinned film;
speed choices play it at the four corresponding rates. The obsolete animated
overlay streaks were removed.

Passed all four-course 200cc simulation laps, speed/solo persistence and lifecycle
fixtures, driving/UI/phone/menu regressions, and builds. Live checks passed exact
pages/bundles/models/movie bytes and ranges, all game flows, plus a dedicated
disposable room selecting 200cc and reaching race/results. Physical-device
playback/layout remains unverified. A playable preview was delivered in chat.

## Animated speed choices: deployment 61

Deployed at 2026-12-01 05:01 UTC under automatic-deployment authorization.
PAGES_REF is `c1fa78f95e4dc2d5499e8f22af71ea822b83fd47`.
MENU_REF and game bundle pins remain those listed for deployment 60 below.

Speed labels are now Sunday Drive / Grand Prix / Full Throttle in the server
menu, TV/phone choices, confirmation screens and solo select. Internal speed
IDs and actual physics remain chill / fast / turbo at their existing settings.
Speed choices play the rendered kart clip at .8 / 1 / 1.2 playback rate with
colored speed bars and moving streaks. Selected and hovered previews share the
same lazy-loading/motion/error handling as the home menu. Solo has a preview
below its settings, which stops when racing starts and resumes on setup return.

Passed speed-name/ID and TV/phone/solo media/DOM lifecycle fixtures, existing home
menu, party UI, solo controller and phone-test regressions, plus build. Verified
live exact TV/phone/solo pages, all three menu films/ranges, the live server's
speed names, disposable game sessions and the actual minified phone steering
fixture. Physical phone/TV playback and visual layout remain unverified.

## Animated game menu previews: deployment 60

Deployed at 2026-12-01 04:52 UTC under Bryan's automatic-deployment instruction.
PAGES_REF is `4dc5a89d9eb4616ccf22bc933bfca207e581dce3`;
MENU_REF is `e8d8fab5734e70bc263aa043f7cfdfbed4d4e44e`.
Game bundles remain pinned to `9d5faa487203f56f2e4791d66d7483928d8f3254`.

Original silent Blender-rendered three-second films now play on game-card hover,
phone selection/keyboard focus, and TV remote selection. Poker deals a royal
flush and moves chips; Kario Mart animates the existing exported kart meshes and
road; Bolleyvall uses the existing rigged athlete assets for a jump/spike/bounce.
The films are offline menu artwork, not gameplay recordings or new game models.
Only one movie plays per menu surface. Other clips load lazily; game transitions,
hidden pages, reduced motion and playback failures preserve the original covers.
Roster updates retain the DOM so films and keyboard focus do not reset.

Files are 70,867 / 192,442 / 80,729 bytes (poker/kart/volley), H.264 at 480x270,
20 FPS. The asset route now supports video MIME and single byte ranges, including
Safari's initial two-byte request and suffix requests. Native decoded frames
were inspected. Menu lifecycle/selection/error/motion fixtures, asset/range/cache
tests, party UI/flow, phone test and build passed. Verified live exact pages and
movie bytes/ranges plus disposable poker, volleyball and kart game sessions.
Physical TV/phone/browser playback remains unverified. The Neon edge omits
Content-Length for HEAD; GET/range integrity is independently checked.

## Wrong-way audio: deployment 59

Deployed at 2026-12-01 02:25 UTC after Bryan explicitly requested automatic
deployment of completed changes. PAGES_REF is
`12e1e1939f752a0a72a782835d9db1e8d80f007a`; game assets are
`9d5faa487203f56f2e4791d66d7483928d8f3254`.

A descending double chime accompanies the wrong-way banner, repeating every
3.5 seconds while any human driver needs the warning. One shared cue avoids
overlapping warnings in split screen. Correcting direction stops reminders;
race-phase and finished-player guards apply. The cue uses the effects/mute bus.
The latest published Luigi/Peach models from deployment 58 were preserved by
merging origin/main, along with the existing controller and gameplay fixes.

Passed: cue scheduling/envelope tests, 30/60/120 FPS reminder cadence, existing
wrong-way detector/HUD tests, audio regressions and game build. Live exact asset
and page integrity, disposable poker/volleyball/kart sessions, roster and
steering timing DOM/API fixtures all passed. Physical speaker listening remains
unverified.

## Simplified shortcut text: deployment 56

Bryan explicitly approved this combined production release after the automatic
review rejection. Deployed at 2026-11-30 08:13 UTC. PAGES_REF is
`f10d06d47da3c3b394e0963aa42e5377c36a1b26`; game assets are
`4601fd803086f86d905531a588ad7e1a25a5b218`.

Shortcut signs now show route names and large arrows, with mushroom models as
visual hints. Requirement wording and shortcut explanation paragraphs were
removed from the TV and phone menus; Time Trial keeps its compact item quota.

The intervening live deployment 55 used
`7ef4647a73b495abd163bbb205b2a0e6d935014d`. That source was merged to retain
its improved music, voices, pickup/roulette effects, drifting and keyboard
controls. The merge retains our fullscreen, roster, direct steering/timing,
deployed/reserve inventory, wrong-way alerts and open rough-ground shortcuts.
Audio dispatch was reconciled to avoid duplicate cues and retain bounded overlap.

Verified live: exact page/bundle/model bytes; absence of shortcut requirement
text; poker and volleyball sessions; roster/disconnect state; Kario Mart setup,
steering, reserve HUD and wrong-way messages; diagnostics and game exit. The
actual live minified controller also passed its controlled-clock steering test.
Local driving, audio, voice, inventory, shortcut, full-course and UI checks passed.
Physical-device appearance and sound quality remain unverified.

## Open shortcuts: deployment 53

Deployed at 2026-11-30 05:27 UTC. PAGES_REF is now
`bf6806343bfd426a927f9b70195ddd65183ca634`; game assets are
`f63a7eb449f3175826a2494037828c533325810b`. Garden Dash and Metro Express
have permanently open arches, with no gate bars, timing cycle, collision clamp
or unlock requirement. Unboosted rough-ground speed is 36% of base speed; existing
Mushrooms and earned mini-turbos bypass the surface penalty while active.
Signs, minimap status and race instructions match the new rules. These two
courses use v3 Time Trial keys; earlier records are retained separately.

Real-physics comparisons at standard speed, 120 FPS (local simulation):

| Route | Main road | Unboosted cut | One Mushroom | Charged level-2 drift boost |
| --- | ---: | ---: | ---: | ---: |
| Garden Dash | 3.35s | 5.93s | 1.87s | 2.57s |
| Metro Express | 3.71s | 5.53s | 1.64s | 2.13s |

Checks also passed at 30/60 FPS, including always-open forward/reverse entrances,
physical arch clearance, no penalty bypass merely by holding drift, lap progress,
all four full courses, wrong-way handling and controller recovery. Live TV/phone/
solo pages, updated instructions, exact game bundle bytes, removal of old gate
artwork and the live minified steering fix were verified. Physical-device visual
inspection remains outstanding.

## Wrong-way alert: deployment 52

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
