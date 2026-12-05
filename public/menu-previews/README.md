# CouchParty menu films

Original, silent H.264 menu films. Poker and volleyball are three seconds,
480×270 at 20 FPS. The racing film is eight seconds, 512×288 at 24 FPS.

- `poker.mp4`: a royal-flush deal with chips sliding into the pot.
- `kart.mp4`: a five-shot racing short with a smoky rocket launch, drift close-up,
  mystery-box pickup, bouncing green-shell hit and spin, boost-ramp aerial trick,
  overtaking, and a confetti finish. Wheels and steering are articulated and the
  particles live in the 3D scene. Generated using `export-menu-karts.mjs` and
  `render-racing-menu.py`. This remains the home-screen game preview.
- `kart-50.mp4`, `kart-100.mp4`, `kart-150.mp4`: eight-second highlights of
  real races at each class (50cc meadow, 100cc sunset, 150cc neon), 480×270 at
  30 FPS. Each is three cuts of action from one race: item throws, hits, boost pads
  and, at 150cc, a glide off a ramp. They are filmed in the game itself, with the
  game's own karts, tracks and CPUs, through `/kart-art?view=film&speed=chill|fast|turbo&course=…`
  (autopilot driver that also fires its items). To redo one: run the local server,
  then `node scripts/speed-films/record.mjs <dir> fast sunset 60` (needs Playwright
  and Chrome), `node scripts/speed-films/cut.mjs <dir> fast 2.8` (picks the shots
  from the race log and saves their frames), and Blender
  `-b --python scripts/speed-films/montage.py -- <dir>/fast-frames kart-100.mp4`.
  Record the new hashes under `gameplay` in `model-provenance.json`; posters
  (`kart-*.jpg`, 320×180) are frames from the same cuts.
- `volley.mp4`: a posed jump, cross-net spike and ball bounce using the existing
  CC0 athlete adaptations. See `../volley-assets/CREDITS.md` for provenance.

Apart from the three speed films, these are offline Blender menu films, not gameplay recordings. They use the
existing cover artwork as the fallback and introduce no new game models.
`export-menu-karts.mjs` intercepts the runtime GLB attachment point when exporting
under Node: it applies the actual hide list and records each current GLB path and
SHA-256. The renderer imports those files, including their textures, into the
kart suspension. It refuses fallback-only or stale exports. Run
`node test/menu-model-export.mjs` to verify the preview uses the rigged game files
and excludes fallback character geometry.
After a completed render batch, `scripts/record-menu-model-provenance.mjs`
records the imported driver hashes and resulting movie/cover hashes in
`model-provenance.json`. Menu tests reject changed models or artwork until that
record is regenerated from completed render logs.
Poker and volleyball use `scripts/render-menu-previews.py -- poker` (or `volley`).
The three GLB drivers have weighted upper-arm, forearm and hand joints. Runtime
two-bone IK in `driverGrip.ts` holds each glove on the rotating wheel; per-driver
wheel fits live in `driver-grips.json`. `rig-driver-grips.py` reproduces the rigs
from the recorded source commit, preserving the original embedded texture bytes.
Editable Blender rigs are in `art-source/driver-grips/`. `test/driver-grip.mjs`
checks body lean, shrinking, world transforms, repeated steering, independent
player skeletons and preservation of face weights and texture images.

For racing, first run `node scripts/export-menu-karts.mjs` and
`node scripts/bake-driver-grips.mjs`, then run Blender with
`--python scripts/render-racing-menu.py` (home), or add `-- --class=50` / `100` /
`150`. Render the matching still cover with `scripts/render-kart-cover.py`.
The legacy `render-menu-previews.py -- kart` path is disabled to prevent
accidentally overwriting these films with the old fallback animation.
The bake samples the actual runtime IK into temporary GLB bone tracks; the native
renderer validates glove/rim contact on every frame. `render-driver-grip-review.py`
renders a six-second close-up of the three drivers turning both ways.
`scripts/inspect-menu-previews.py` decodes the resulting movies for native frame
inspection. Review PNGs are local outputs and are not shipped.

The TV follows remote selection or mouse hover. Phone buttons follow selection,
hover or keyboard focus. Hidden pages, game setup/gameplay, decoding errors and
reduced-motion preferences retain the still artwork. Only one movie plays per
menu surface, and unselected movies have no `src` until needed. The asset route
supports byte ranges for Safari. No audio track is included.
