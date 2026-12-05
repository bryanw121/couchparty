/* Local-only WebRTC controls. Signaling uses the room server; inputs use no cloud hop.
 * No camera/microphone permission, public STUN server or paid TURN service is used.
 * ES5 syntax keeps unsupported TV browsers on the existing WebSocket transport. */
(function () {
  var Peer = window.RTCPeerConnection;
  function description(value) { return { type: value.type, sdp: value.sdp }; }
  function valid(m) { return m && m.t === 'kin' && typeof m.seq === 'number' && isFinite(m.seq) && m.seq >= 0 && m.seq % 1 === 0; }
  function pad(m) { return { steer: Math.max(-1, Math.min(1, Number(m.s) || 0)), gas: !!m.g, brake: !!m.b, drift: !!m.d, item: !!m.i, aim: m.a === 'back' ? 'back' : 'front' }; }
  function remote(entry, m) {
    if (m.kind === 'ice') {
      if (!entry.pc.remoteDescription) { entry.ice.push(m.data); return Promise.resolve(); }
      return entry.pc.addIceCandidate(m.data);
    }
    return entry.pc.setRemoteDescription(m.data).then(function () {
      var list = entry.ice.splice(0); return list.reduce(function (p, candidate) { return p.then(function () { return entry.pc.addIceCandidate(candidate); }); }, Promise.resolve());
    });
  }
  window.CPDirectKart = {
    phone: function (options) {
      var entry = null, race = null, retryAt = 0, lastAck = 0, session = null, controlSession;
      function drop() { var old = entry; entry = null; retryAt = Date.now() + 5000; if (old) { old.pc.onconnectionstatechange = null; if (old.channel) old.channel.onclose = null; old.pc.close(); } options.status('Steering: server fallback'); }
      return {
        start: function (id, generation) {
          if (race !== id || controlSession !== generation) { drop(); race = id;controlSession=generation; retryAt = 0; }
          if (!Peer || entry || Date.now() < retryAt || !race) return;
          var current; try { current = { pc: new Peer({ iceServers: [] }), ice: [] }; current.channel = current.pc.createDataChannel('couchparty-controls', { ordered: true }); } catch (e) { drop(); return; }
          entry = current; session = Date.now().toString(36) + Math.random().toString(36).slice(2); var token = session, raceId = race;
          current.pc.onicecandidate = function (e) { if (entry === current && e.candidate) options.signal({ t: 'rtc:signal', raceId: raceId, session: token, kind: 'ice', data: e.candidate.toJSON() }); };
          current.pc.onconnectionstatechange = function () { if (entry === current && /failed|disconnected|closed/.test(current.pc.connectionState)) drop(); };
          current.channel.onopen = function () { if (entry === current) { lastAck = performance.now(); options.status('Steering: direct connection'); } };
          current.channel.onclose = function () { if (entry === current) drop(); };
          current.channel.onmessage = function (e) { if (entry !== current) return; var m; try { m = JSON.parse(e.data); } catch (err) { return; } if (m.t === 'ack' && typeof m.at === 'number') { lastAck = performance.now(); options.status('Steering: direct · ' + Math.max(0, Math.round(lastAck - m.at)) + ' ms round trip'); } };
          current.pc.createOffer().then(function (offer) { if (entry !== current) return; return current.pc.setLocalDescription(offer); }).then(function () { if (entry === current) options.signal({ t: 'rtc:signal', raceId: raceId, session: token, kind: 'offer', data: description(current.pc.localDescription) }); }).catch(function () { if (entry === current) drop(); });
          // An unanswered/unsupported offer must not leave a permanent connecting peer.
          setTimeout(function () { if (entry === current && current.channel.readyState !== 'open') drop(); }, 8000);
        },
        receive: function (m) { var current = entry; if (!current || m.session !== session || m.raceId !== race || (m.kind !== 'answer' && m.kind !== 'ice')) return; remote(current, m).catch(function () { if (entry === current) drop(); }); },
        send: function (m) {
          if (!entry || entry.channel.readyState !== 'open') return false;
          if (performance.now() - lastAck > 650 || entry.channel.bufferedAmount > 16384) { drop(); return false; }
          try { var packet = {}; for (var k in m) packet[k] = m[k]; packet.controlSession=controlSession;packet.at = performance.now(); entry.channel.send(JSON.stringify(packet)); return true; } catch (e) { drop(); return false; }
        },
        stop: function () { drop(); race = null; }
      };
    },
    tv: function (options) {
      var peers = {}, last = {}, early = {};
      function apply(m, id, race) {
        if (race !== options.race()) return false;
        if(options.controlSession&&m.controlSession!==options.controlSession(id))return false;
        if (valid(m)) { var prior = last[id]; if (prior && prior.race === race && prior.controlSession===m.controlSession && m.seq <= prior.seq) return false; last[id] = { race: race, seq: m.seq,controlSession:m.controlSession }; }
        return options.input(id, pad(m), race) !== false;
      }
      function drop(id) { var e = peers[id]; delete peers[id]; if (e) { e.pc.onconnectionstatechange = null; if (e.channel) e.channel.onclose = null; e.pc.close(); if(!options.controlSession||e.controlSession===options.controlSession(id))options.input(id, { steer: 0, gas: false, brake: false, drift: false, item: false }, e.race); } }
      return {
        receive: function (m) {
          if (!Peer || m.raceId !== options.race()) return;
          var id = m.p, entry = peers[id];
          if(options.controlSession&&m.controlSession!==options.controlSession(id))return;
          if (m.kind === 'offer') {
            drop(id); try { entry = { pc: new Peer({ iceServers: [] }), ice: [], race: m.raceId, session: m.session,controlSession:m.controlSession }; } catch (e) { return; } peers[id] = entry;
            entry.ice=early[id]&&early[id].session===m.session?early[id].ice:[];delete early[id];var current = entry;
            entry.pc.onicecandidate = function (e) { if (peers[id] === current && e.candidate) options.signal({ t: 'rtc:signal', p: id, raceId: current.race, session: current.session, kind: 'ice', data: e.candidate.toJSON() }); };
            entry.pc.onconnectionstatechange = function () { if (peers[id] === current && /failed|disconnected|closed/.test(current.pc.connectionState)) drop(id); };
            entry.pc.ondatachannel = function (event) {
              if (peers[id] !== current || current.channel || event.channel.label !== 'couchparty-controls') { event.channel.close(); return; }
              current.channel = event.channel;
              current.channel.onclose = function () { if (peers[id] === current) drop(id); };
              current.channel.onmessage = function (e) {
                if (peers[id] !== current || typeof e.data !== 'string' || e.data.length > 1024) return;
                var packet; try { packet = JSON.parse(e.data); } catch (err) { return; }
                if (!valid(packet) || packet.raceId !== current.race) return;
                apply(packet, id, current.race);
                try { current.channel.send(JSON.stringify({ t: 'ack', at: packet.at })); } catch (err) { drop(id); }
              };
            };
            remote(entry, m).then(function () { return current.pc.createAnswer(); }).then(function (answer) { return current.pc.setLocalDescription(answer); }).then(function () { if (peers[id] === current) options.signal({ t: 'rtc:signal', p: id, raceId: current.race, session: current.session, kind: 'answer', data: description(current.pc.localDescription) }); }).catch(function () { if (peers[id] === current) drop(id); });
          } else if (entry && entry.session === m.session && m.kind === 'ice') remote(entry, m).catch(function () { if (peers[id] === entry) drop(id); });
          else if((!entry||entry.session!==m.session)&&m.kind==='ice'){if(!early[id]||early[id].session!==m.session)early[id]={session:m.session,ice:[]};if(early[id].ice.length<32)early[id].ice.push(m.data);}
        },
        server: function (m) { var e = peers[m.p]; if (e && e.channel && e.channel.readyState === 'open'&&!valid(m)) return; apply(m, m.p, m.raceId || options.race()); },
        stop: function () { Object.keys(peers).forEach(drop); last = {};early={}; }
      };
    }
  };
}());
