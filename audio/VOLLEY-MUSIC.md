# Bolleyvall music

“Sunset Sideout” and its victory arrangement are original procedural compositions
made for Couch Party. No third-party recordings, samples or melodies are included.
The score lives in `scripts/volley-music-score.mjs`; instruments use the game's
existing harmonic synthesizer. Regenerate with `node scripts/render-volley-music.mjs`.

- `volley-match.mp3`: 112 BPM, 32 bars, approximately 68.57 seconds, stereo.
  Marimba hook, electric piano, bass, soft strings, kick/clap/shaker groove.
- `volley-victory.mp3`: 112 BPM, 8 bars, approximately 17.14 seconds, stereo.
  Brighter upper-register variation for the results screen.

Both loop; tails wrap into the start of the rendered buffer. Playback stays below
hit/countdown effects. Audio starts after user interaction. The TV owns the music
for network games; solo owns its player. Phone controllers do not duplicate it.
