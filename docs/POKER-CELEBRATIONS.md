# Poker showdown celebrations

Approved for release, November 29, 2026. Physical TV checks remain pending.

Eight original real-time 3D scenes follow the approved storyboards: full-house
roof drop, surfing flush, four-card impact team, rocket-throne royal flush,
three-card band, roller-skating straight, straight-flush express, split-pot
handshake. These are procedural shaded card mascots and animated props, not
videos or pans across the generated concept images. The generated keyframes
remain the art direction; these simpler runtime models are not identical to them.

Every scene has an original synthesized musical sting and timed effects. No
recorded human vocals or copyrighted game recordings were added. Playback uses
the TV's existing unlocked audio context, respecting the browser interaction gate.

Server metadata is emitted only after awarding a hand. It distinguishes a royal
flush, a pocket-pair set, ordinary trips, and a genuinely tied pot. Distinct
winners of main and side pots do not imply a split. When any pot is tied, the
split gag takes priority; otherwise the highest winning category is celebrated.
Every actual payout is separately labeled, including odd chips and side pots.
Ordinary pair/high-card and fold wins get a brief chip celebration. Fold wins
never disclose hole cards. Hand ranking/payout arithmetic is unchanged.

The 1.7–4.8 second scenes fit within the existing seven-second showdown pause.
Repeated state snapshots do not replay a celebration. Next hand, leaving poker,
or hiding the document cancels frames and scheduled audio; scene geometry,
materials and textures are disposed. One renderer is reused. Reduced motion
shows a still without the score. Missing WebGL uses readable actual-card/payout
fallbacks; bundle-load failure still displays a payout banner. The bundle is
preloaded during poker setup, not during every other game's home screen.

Files: `src/games/poker-celebration.js`, `web/poker-celebration-scene.js`,
`web/poker-celebrations.js`, `public/poker-celebrations.css`. Integration is in
the poker server and TV page. A generated browser bundle is served through the
existing pinned game-asset route. No new dependencies or paid assets.

Validation: `npm run test:poker-celebrations`, `npm run test:poker-table`, party
flow/UI, phone-test, menu-music, build. Tests exercise metadata, real server
awards, timeline transforms, mesh budgets, resource disposal, DOM payout safety,
reduced motion, renderer failure, sound interruption and TV snapshot lifecycle.
Renderer tests use a captured renderer and do not certify actual WebGL pixels.
Native Blender inspection renders the real timeline geometry with different
lighting; these are not browser/device screenshots. Browser automation remains
disabled for this session. Physical TV performance and listening remain unchecked.

Review: `node scripts/build-poker-celebration-playback.mjs <output.html>` creates
an inline, self-contained player from the actual browser bundle. Play is explicit;
sound defaults off. Native inspection frames are included for unavailable WebGL.
To regenerate those frames, run `node scripts/export-poker-celebration.mjs <kind>
1.6` then Blender with `--background --python-exit-code 1 --python
scripts/render-poker-celebration.py` for each storyboard kind.
