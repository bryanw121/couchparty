# Controller and Kario Mart release

Bryan approved deployment on November 29, 2026 after reviewing the implementation
summaries. This release includes:

- Phone controller fullscreen, with a Home Screen web app explanation where the
  browser cannot enter fullscreen; main TV view fullscreen for desktop play.
- Joined player lists for every phone, with host, self and disconnected labels,
  expanded in the lobby and accessible during games.
- Larger, regularly spaced driving buttons anchored farther right.
- Kario Mart shoulders widened from 10 to 28 metres beyond the road edge;
  gradual correction farther out, extreme recovery at 65 metres, existing lap
  and shortcut validation retained.
- Deployed item shields separated from the pickup slot; one new item can be
  collected in reserve while deployed bananas/shells are still active. The
  deployed items are used first, then the reserve. Full inventories leave boxes
  available for other racers.
- Repeated synthesized roulette ticks and a selection chime on the effects bus.
- Local WebRTC steering with authenticated signaling and WebSocket fallback,
  input edge preservation, faster relay batching, optional latency diagnostics,
  adaptive Kario Mart resolution and compact volleyball network frames.

The published volleyball models, gameplay and controller actions are retained.
The MakeHuman athlete and indoor arena studies remain in the development
checkout for separate review.

Validation includes actual page DOM/API fixtures, real game/relay protocol tests,
item physics, all four course shoulders, racing/shortcuts, audio scheduling and
local HTTP/WebSocket smoke tests. These do not establish real iPhone/Mac rendering,
sound quality, physical-network WebRTC connectivity or TV display latency.
