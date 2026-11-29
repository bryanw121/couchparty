# Poker table stability and rebuy controls

Approved for the November 29 release. Browser/TV visual checks remain pending.

- Permanent seat identities establish clockwise order. Display positions are
  spaced evenly around the current circle: three players have 120-degree gaps,
  four have 90-degree gaps, and so on. A late buy-in inserts into an unused seat
  in the rotation and redistributes spacing without reordering existing players.
  New players wait for the next hand. Turn and dealer pointers survive insertion.
- Busted humans keep their seats and choose Rebuy or Sit out. If fewer than two
  funded players remain, the table waits for those decisions. Host End still
  works. Knockouts and rebuys retain the held seat and spacing. Explicit sit-out
  removes the player from the displayed circle and evenly redistributes the
  remaining players in their existing order; their ledger entry is retained.
- Rebuy limit defaults to two per player, excluding the initial buy-in. Setup
  choices are 0, 1, 2, 3, or 5. The server checks the allowance and bust status;
  duplicate requests cannot buy chips twice or replenish an unresolved all-in.
- A player at their limit can request an exception. Only the current room host
  may grant one additional rebuy or decline the request. Approval supplies one
  credit, not chips; the player still chooses whether to spend the buy-in.
  Repeated approval packets do not grant duplicate credits.
- The existing 30-second server turn limit remains authoritative. The TV and
  phone show the current countdown; the phone highlights the final five seconds
  and says whether timeout checks or folds. Disconnected turns retain the
  existing shorter grace period.
- D, SB, and BB are explicit seat markers and are also named on the owner's
  phone. Heads-up D/SB share a seat; BB is the other seat. These role markers
  move with the hand while players stay in their physical seats.
- Setup can add up to 0, 1, 2, 3, or 5 server-controlled computer opponents,
  within the 12-seat capacity. One human can start against a bot. Defaults add
  no bots. Bots use only their own cards and the board, act on server timers,
  and follow the same finite rebuy allowance without host overrides.

Validation: `npm run test:poker-table`, `npm run test:party-flow`,
`npm run test:party-ui`, `npm run test:phone-test`, and `npm run build`.
The focused test runs actual all-in busts (including a double knockout), finite
rebuys, host approval/denial, private cards, chip accounting, late joins,
heads-up blind rules, enforced timeouts, bot turns, and real TV/phone render
functions in jsdom. It also drives the phone countdown from 30 to 5 seconds and
checks timer cleanup. These checks do not establish physical-device rendering.

`scripts/build-poker-table-review.mjs` generates script-free snapshots of the
actual setup, bank, host approval, countdown, and TV table using sample data.
