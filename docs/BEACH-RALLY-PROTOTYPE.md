# Beach Rally prototype

Status: approved for the November 29 release. Original arcade
2v2 volleyball inspired by the manual movement/aiming concept Bryan identified
in temkosoft's *just volleyball*. No extracted source, artwork or audio.

Active character path: Blender-adapted legacy CC0 VRoid anime athletes, exported
as real skinned GLBs and loaded by `volley-skinned-athlete.js`. The original
procedural capsule athletes and their earlier screenshots were rejected; they
are development history, not the current character renderer. Provenance and
rebuild instructions for the current models are in `art-source/volley-anime/README.md`.
The Quaternius section below records the previous model pass; those assets are
retained only for development comparison using `?models=standard`.

The final sportswear uses a UV-baked compression-shell workflow, original
humanoid weights and a stable alpha cutoff. Source bodies remain intact under
the uniforms. Earlier cut-mesh/strap studies were rejected during native review.
`test/volley-skinned-assets.mjs` parses the actual GLBs, checks uniform atlas
coverage/alpha cutoff, independent skeletons, finite skinned vertices across six
moves and non-stretching bone lengths. The party countdown waits for TV asset
readiness; below-head aerial contacts use a pass instead of an overhead spike.

## Review paths

- Party flow: game picker → Beach Rally → first-to setting → Take the court.
- `/test`: actual TV view above actual controller, isolated test room.
- `/volley-solo`: same-device practice, three bots, no connection required once
  the bundled script has loaded. Keyboard controls included.

## Implementation

Server authority runs the shared deterministic simulation at 30 Hz and publishes
snapshots at 15 Hz. The browser only smooths positions; clients cannot submit
scores or positions. Same-device practice runs the same simulation at 60 Hz.
Inputs are bounded and diagonal movement normalized. A 600 ms stale-input
timeout complements explicit pointer/visibility/focus resets. Each touch owns
its capture, so unrelated finger releases cannot cancel someone else's hold.

Four alternating seats give two teams. Missing humans become bots. On disconnect
the bot takes over the existing slot; reconnecting with the same ID restores
control. Late arrivals spectate until the next match. Setup and ending a match
are host-only. TV remote OK can confirm setup.

Shots use ballistic arcs to a targeted landing position. Ground hits pass,
jump hits spike, Set targets the other teammate, Dive extends reach, and nearby
airborne players can block. Ground landing, sidelines, net contact, four touches,
service resets and win-by-two are implemented. Bots have deterministic shot
variation, including occasional sideline errors, to avoid endless perfect rallies.
The initial prototype forbids consecutive non-block contacts by one player.

The original Three.js beach scene has procedural sand/ball textures, physical
materials, sunlight and shadow maps, contact shadows, animated capsule avatars,
name labels, net strands, palms, ocean, umbrellas and a beach club hut. Assets
are bundled locally; only the matching pinned release scripts are fetched.
The phone controller loads a small separate bundle without Three.js.

Audio uses original Web Audio contact pops, a countdown and a point chime.
Sound is gesture-enabled on the TV/solo page. The existing main menu music
stops during volleyball and resumes at results/menu if it was playing. No new
recorded music, announcer voices, or licensed Steam audio were added.

## Validation and limitations

Automated checks cover aimed landing coordinates, input bounds/timeouts,
pass/set/spike/block/net/out rules, scoring/win-by-two, bot contacts and match
progression; real room setup permissions, spectators, disconnect/reconnect and
TV/phone frame lifecycle; actual controller multi-touch ownership, cancellation,
rotation/focus resets, keyboard release and team-relative aiming.

The actual scene builder also executes in a jsdom fixture with native 2D canvas
textures, exporting meshes for Blender artwork inspection. This does not validate
WebGL shaders or browser/device performance. Browser access is disabled in this
session; no alternate browser automation was used. Physical phone/TV testing,
audio listening and gameplay feel are still unverified.

Scope is one court, 2v2, four simple avatars, one bot level and a single game.
No team picker, rotations, best-of sets, replays, six-player teams, recorded human
voices or competitive latency compensation. Character/ball collisions are
purposefully generous arcade reach volumes. Bots fill seats, not human inputs.

## Animation and appearance pass (November 29)

The simple capsule arm swings have been replaced with four original jointed
athletes: articulated shoulders/elbows/hips/knees, varied faces and hairstyles,
numbered kits, fabric relief, knee pads, wrist tape and shaped shoes. A pure
presentation sampler blends run strides, ready stance, serve preparation,
pass/set/spike/block contact and follow-through, dive extension/recovery,
landing compression, ball-following heads, blinking and team point reactions.
Bounded two-bone arm IK reaches recorded contact positions without stretching
bones, changing hit volumes, moving the ball or changing any score.

The simulation publishes authoritative action/contact, jump, landing, dive and
wind-up cues. Point breaks settle airborne bodies instead of freezing them.
Completed party matches stay on the court for 2.6 seconds of celebrations before
the existing results screen opens. The scene uses warmer key/cool rim lighting,
stronger team colors, a closer camera, an original beach-club stand and crowd,
moving palms/waves and a reacting net. Contact rings, landing/dive sand and a fast
ball trail use bounded pools. Reduced-motion mode removes those particles,
environment motion, run bob and camera-relative decoration while retaining the
essential playable body poses. No bloom/postprocessing or unbounded effects pool.

**Watch the animations** on the solo page is a clearly labeled six-move animation
study, sharing the actual rigs/pose code. It is separate from the match simulation.
The menu now uses a native render of those actual runtime models/court. Native
artwork inspection omits instanced dust, sprites and Three.js lighting/shaders;
it must not be presented as a browser screenshot or a visual parity guarantee.

`test/volley-animation.mjs` samples all six moves across their timeline, checks
finite transforms and constant arm lengths at unreachable IK targets, checks
jump/landing cue provenance, and compares deterministic matches with/without
presentation sampling. Actual browser animation quality and TV/mobile frame rate
remain unverified. This work has not established superiority to *just volleyball*.

Bryan approved implementation and deployment after reviewing the model and poker
work. Use the normal source/assets/pages pin release. Device checks remain pending.
