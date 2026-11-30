# Controller and display latency

Bryan reported delayed Kario Mart steering while mirroring a Mac to Roku with
AirPlay, particularly with multiple controllers. The device/network latency has
not been measured. This release includes the controller transport, relay,
diagnostics and Kario Mart rendering changes described below.

## Steering transport

Kario Mart already simulates the race on the TV browser. Previously every phone
input still traveled through the cloud server. If a phone connected to another
Neon isolate, it also crossed a Postgres message relay polling every 120ms.

The new path negotiates a WebRTC data channel from each seated phone to the
primary TV browser (the Mac in this setup). Only SDP/ICE signaling crosses the
room server. Once connected, steering and buttons bypass the cloud. There are no
STUN/TURN servers, accounts, camera/microphone requests or new paid services.
This deliberately targets local peers; routers, browser policies or networks
that prevent a direct connection continue using the existing WebSocket route.

Each channel is reliable and ordered. Inputs carry a race ID, controller-generation
ID and sequence number. Refresh/rejoin gets a new server-issued generation, so a
restarted counter works immediately and old connections remain rejected;
late cloud packets cannot overwrite newer direct controls. Missing acknowledgments
for 650ms, connection failure, or a 16KB data-channel backlog activates server
fallback. Closing a peer releases held controls. Retry is attempted via the HUD
updates after a 5-second cooldown. Offers that remain unanswered expire after 8s.
The server checks room, game, race, seated player, authenticated connection and
primary TV before routing bounded signaling messages. Phone IDs are server supplied.

Rapid item press/release edges are retained until the next simulation frame,
including aim at each edge; a short drift tap also survives frame batching.

Steering updates are coalesced over a 20ms window with a trailing timer that reads
the latest input state. A final thumb movement cannot remain unsent until the
250ms keepalive. Button edges bypass the throttle; forced neutral input cancels
pending steering, and inactive controls cannot send from a queued timer. This is
a scheduling bound in tests, not a guarantee about browser timer delays or total
phone-to-display latency.

## Shared relay and rendering

The cloud fallback polls at 40ms while traffic is active, backs off to 120ms when
idle, and batches outgoing writes. Pending movement with identical button levels
is replaced by the latest movement; button transitions and reliable messages are
ordering barriers. Replaceable snapshots are coalesced. SQL flushes are serialized
to avoid overlapping writes, while inbox reads need not wait for outgoing writes.
Faster active polling uses more DB reads; direct kart steering removes its per-input
DB traffic altogether. No external service or database configuration was changed.

Volleyball sends compact TV frames at a target 30Hz, and smaller controller status
updates around 10Hz plus action/phase changes. Full room/menu state remains reliable
on joins and transitions. Older clients still receive compatible full states.
Positions in wire frames retain millimeter precision. A separately tested display
prediction helper is retained for the volleyball presentation work; this release
keeps the published volleyball renderer.

Kario Mart caps render pixel count near 2.5 million, then adjusts resolution after
sustained frame pressure. HUD text stays at native resolution. Resolution recovers
gradually when frame timing improves. Actual Mac/TV frame performance is not yet
verified.

## Separating network delay from AirPlay delay

After deployment, add `?debug=latency` to the TV URL (or `&debug=latency` when a room
parameter is present). The QR join URL carries this flag to controllers. It shows:

- Full room-server round-trip time and direct-server/database-relay routing.
- Phone steering channel status and its direct acknowledgment round-trip time.
- Browser frame cadence and longest frame in the measurement interval.
- A comparison clock toggled by “Compare Mac / TV delay”. Photograph the Mac and
  mirrored TV in the same frame; subtract their displayed millisecond counters
  modulo 1,000,000. That difference estimates display mirroring delay.

The software does not automatically measure the TV panel or AirPlay encoder/decoder.
Compare steering on the Mac itself with the mirrored TV. If the Mac responds promptly
and the TV trails it, network/game optimizations cannot remove that video delay.

## Validation and limits

`npm run test:latency` covers concurrent rooms with 1/4/8 controllers, compact frame
delivery and transitions, coalescing without lost button edges, stalled-socket
backpressure, two-isolate relay routing with a local SQL stand-in, direct-control
state machines with paired RTC API fixtures, fallback, signaling permissions,
input sequencing, short taps, diagnostics and bounded adaptive rendering.

One local load run observed 61% less downstream traffic with four controllers and
76% less with eight, compared with the compatible full-state path. In a local
two-isolate simulation with 3ms SQL calls, a sample maximum ping fell from 289ms
to 133ms with faster polling; this is not a production or real Wi-Fi measurement.
These tests do not establish Safari interoperability, local-network reachability,
real GPU performance or AirPlay delay. Browser/device testing is still required.
