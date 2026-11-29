# Poker celebration drafts

These files are **static generated concept keyframes plus proposed timing**.
The corresponding real-time 3D scenes and synthesized scores are now implemented
locally; see `../../docs/POKER-CELEBRATIONS.md` for status and validation. No new
deployment. The concept images themselves remain illustrations, not screenshots
of the implemented models, which are simpler than this art direction.

Generated with the built-in image-generation tool. The second board uses the
first board as a visual style reference. Full prompts: `prompts.md`.

- `concepts/hero-hands-board.png`: full house, flush, four of a kind, royal flush.
- `concepts/extra-hands-board.png`: three of a kind, straight, straight flush, split pot.
- `concepts/*.jpg`: individual review crops, generated from those boards.
- `storyboards.json`: proposed timing, three action beats and sound direction.

## Direction

Modern bowling-monitor character comedy: a short visual wind-up, a ridiculous
physical gag, then an unmistakable result. Shared card mascots, emerald and gold
stage, readable silhouettes, squash/stretch and a few strong sound accents.
Polish should come from character acting and staging, not just more particles.
The hand label, player name, actual winning cards and payout must be readable
separately from the decorative character scene.

References reviewed November 29, 2026:

- QubicaAMF describes YouToons inserting players into scoring animations and
  its themed animation library:
  https://www.qubicaamfbowling.com/vecchie-news/news/qubicaamf-introduces-bes-x-its-newest-bowler-entertainment-system
- Brunswick describes outcome-triggered strike/spare celebrations and synchronized
  visual presentation:
  https://brunswickbowling.com/bowling-centers/equipment-parts-supplies/sync-platform/guest-experience
- QubicaAMF's themed-environment brochure explains character-based animation sets:
  https://www.qubicaamfbowling.com/brochures/scoring-and-entertainment-systems-brochure-qubicaamf.pdf/@@download/file

No bowling-provider animation assets or recordings were downloaded into the game.

## Proposed presentation rules

- Main TV celebration after an authoritative showdown and pot award. No public
  effect based on an unrevealed private hand during betting.
- Strongest winning hand gets the hero scene. Other revealed strong hands can
  get small seat-level badges, with no win/payout implication when they lost.
- Exactly one hero sequence per resolved hand. Do not stack sequences for each
  lower category contained within a stronger hand.
- High card: ordinary payout presentation. Pair: brief wink/chip pop, about 1s.
  Two pair: matching duos high-five, about 1.4s. Keep the full scenes special.
- Shared pot ties get a friendly split treatment. If the tied hand itself is
  exceptional, the rare-hand scene can show all tied winners instead.
- Use actual server payouts; odd chips may mean shares differ by one. The
  decorative equal bowls do not replace payout numbers or odd-chip rules.
- No rank/suit inference from the illustration's mascots. Final displayed cards
  come from the real winning hand. Royal-flush flourishes should use that hand's
  single suit rather than the concept art's decorative four-suit halo.
- Reusable characters and stage; at least two payoff variations for frequent
  hands once the core style is approved.
- Proposed maximum duration 4.8s fits within the current normal 7s showdown
  window, leaving results visible before the next hand. No added betting delay.
- Original sound cues and brief performed human reactions, with music ducking
  and an option to reduce effects. No sound files have been created for this draft.
- Reduced motion: show the finished illustration/hand badge without camera
  shakes, flashes, or fast movement. Existing mute preferences remain respected.
- Cancel presentation on leaving the table, host end, new hand, or a newer
  authoritative result. Reconnect/state rebroadcast must not replay a win.

## Implementation findings for the later approved change

`public/tv.html` already contains a generic ball-and-pins celebration and a
per-hand replay guard. This draft proposes replacing the shared visual sequence
with category-specific mini-scenes; it does not change that code now.

`src/games/handeval.js` currently labels every category-8 score `Straight flush`,
including ace-high royal flushes. The final celebration metadata needs a correct
royal-flush distinction from the authoritative evaluated hand, with test cases
for wheel/ordinary/royal straight flushes. Changing the display label must not
change hand ordering or tie-break scores.

`src/games/poker.js` aggregates payouts by player across main and side pots.
`winners.length > 1` alone does not establish a split pot: different players may
have won different pots. A split scene needs actual per-pot tie/payout metadata.
The highest-ranked winning hand also need not be the first entry in that list.

The set label requires three of a kind made from a pocket pair plus a matching
board rank; board trips and other three-of-a-kind configurations use the broader
label. They can share the trio animation.

## Rebuild the inline review

`node scripts/build-poker-celebration-review.mjs <absolute-output.html>`

The review is self-contained, shows one large concept at a time, and contains
still images only. It has no audio, automatic motion or calls to external services.
