/*KARAOKE_CLAP_JS*/
/* Karaoke. The game menu opens it in a frame on the TV and on every phone (see CPKaraokeHost in tv.html and play.html).
 * It also runs alone as an unlisted test: /karaoke-test is the TV; /karaoke-test?room=CODE is a phone.
 * The voice goes straight from phone to TV over the local network; the room server only introduces them. */
(function () {
  var MAX_MICS = 4;
  // The most delay we let build up between phone and TV (network trip + sound waiting to play). The phone's own mic
  // delay and the TV's speaker delay come on top and can't be controlled from here; the clap test shows the total.
  var MAX_DELAY_MS = 100, SLOW_SECONDS = 4, RESET_EVERY_MS = 30000;
  function $(id) { return document.getElementById(id); }
  var room = (new URLSearchParams(location.search).get('room') || '').toUpperCase();
  // Our own testing only: add ?measure=1 to the TV link to see the delay readout and the clap test.
  var measure = new URLSearchParams(location.search).get('measure') === '1';
  // Kept out of the page as a constructor call so the build doesn't add the game pages' socket helpers.
  var Socket = window.WebSocket;

  // Inside Couchparty the page around this one already has the connection, the room and everyone's names.
  var party = null; try { party = window.parent !== window && window.parent.CPKaraokeHost || null; } catch (e) {}

  function connect(hello, onMessage, onState) {
    if (party) { party.open(function (m) { if (m.t === 'party:lost') onState(false); else onMessage(m); }); return { send: party.send, room: party.room }; }
    var ws, wait = 500, stopped = false;
    function open() {
      ws = new Socket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
      ws.onopen = function () { wait = 500; ws.send(JSON.stringify(hello())); };
      ws.onmessage = function (e) {
        var m; try { m = JSON.parse(e.data); } catch (err) { return; }
        if (m.t === 'error') stopped = m.msg.indexOf('Room') === 0;
        onMessage(m);
      };
      ws.onclose = function () { onState(false); if (!stopped) { setTimeout(open, wait); wait = Math.min(wait * 2, 8000); } };
    }
    open();
    return { send: function (m) { if (ws.readyState === 1) ws.send(JSON.stringify(m)); }, room: function () { return ws.bufferedAmount < 6000; } };
  }
  // Phone and TV talk directly when they can. The public address is a second try for computers that block their own network.
  function direct() { return new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }] }); }
  var DIRECT_MS = 3000; // then the voice goes through the room server instead
  function addWorklet(audio, id) { return Promise.resolve().then(function () { return audio.audioWorklet.addModule(URL.createObjectURL(new Blob([$(id).textContent], { type: 'text/javascript' }))); }); }
  function pack(buffer) { var b = new Uint8Array(buffer), t = ''; for (var i = 0; i < b.length; i++) t += String.fromCharCode(b[i]); return btoa(t); }
  function unpack(text) { var t = atob(text), b = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b.buffer; }
  // Candidates can arrive before the description they belong to.
  function applyRemote(peer, m) {
    if (m.kind === 'ice') {
      if (!peer.pc.remoteDescription) { peer.ice.push(m.data); return Promise.resolve(); }
      return peer.pc.addIceCandidate(m.data);
    }
    return peer.pc.setRemoteDescription(m.data).then(function () {
      return Promise.all(peer.ice.splice(0).map(function (c) { return peer.pc.addIceCandidate(c); }));
    });
  }
  // Short Opus packets, mono, no silence skipping or repair data that would wait for later packets.
  function lowDelay(description) {
    var sdp = description.sdp, match = /a=rtpmap:(\d+) opus\/48000/i.exec(sdp);
    if (match) {
      sdp = sdp.replace(new RegExp('a=fmtp:' + match[1] + ' [^\\r\\n]*'), 'a=fmtp:' + match[1] + ' minptime=10;useinbandfec=0;usedtx=0;stereo=0;sprop-stereo=0;maxaveragebitrate=128000');
      sdp = sdp.replace(/a=(max)?ptime:\d+\r\n/g, '').replace(/(m=audio[\s\S]*?a=fmtp:[^\r\n]*\r\n)/, '$1a=ptime:10\r\na=maxptime:10\r\n');
    }
    return { type: description.type, sdp: sdp };
  }
  function videoId(text) {
    text = String(text || '').trim();
    var m = /(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/.exec(text);
    return m && /youtu\.?be/.test(text) ? m[1] : null;
  }
  // On the test page singers have no names to type: each phone is known by the color the room gave it.
  var COLOR_NAMES = { '#FFC83D': 'Yellow', '#5EE6C8': 'Teal', '#8FB4FF': 'Blue', '#FF9F6B': 'Orange', '#FF7AB6': 'Pink', '#B79CFF': 'Purple', '#9BE36B': 'Green', '#F4F5FA': 'White' };
  function el(tag, className, text) { var e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; }
  function who(song) { return song.name && song.name !== 'Singer' ? song.name : COLOR_NAMES[song.color] || 'Singer'; }
  var ICONS = { Pause: 'M6 5h4v14H6zM14 5h4v14h-4z', Play: 'M7 4.5v15l12.5-7.5z' };
  function playKey(button, paused) { var name = paused ? 'Play' : 'Pause'; button.setAttribute('aria-label', name); button.querySelector('path').setAttribute('d', ICONS[name]); }
  function dot(song) { var d = el('i', 'dot'); d.style.background = song.color; return d; }
  function stayAwake() {
    if (!navigator.wakeLock || document.hidden) return;
    navigator.wakeLock.request('screen').catch(function () {});
  }

  function tv() {
    $('tv').hidden = false;
    var peers = {}, trials = {}, code = null, net, audio = null, yt = null, ytReady = null, songVolume = 70, playing = false, clapping = {}, last = '', canPlay = false;
    var queue = { now: null, next: [], turn: 0, paused: false }, current = null, loaded = null, making = false, waiting = false, card = null;
    $('tvDelay').hidden = !measure;
    function status(text) { $('tvStatus').textContent = text; }
    function singers() { return Object.keys(peers).filter(function (p) { return peers[p].element || peers[p].relay; }).length; }
    function refresh() { var n = singers(); status(!code ? 'Connecting…' : n ? n + (n === 1 ? ' mic' : ' mics') + ' on' : queue.now || party ? '' : 'Waiting for a phone'); }
    function drop(p) {
      var peer = peers[p]; if (!peer) return;
      delete peers[p]; delete clapping[p]; if (peer.pc) { peer.pc.onconnectionstatechange = null; peer.pc.close(); }
      if (peer.element) { peer.element.srcObject = null; } if (peer.mix) { peer.mix.source.disconnect(); peer.mix.out.disconnect(); } if (peer.relay) peer.relay.port.onmessage = null;
      resume(); refresh();
    }
    // The plain voice goes straight to the speakers. Echo and reverb are added beside it, so they never hold it back.
    // Only a boost above 100% or auto-tune sends the voice itself through Web Audio.
    function reverbSound() {
      var length = Math.floor(audio.sampleRate * 1.8), buffer = audio.createBuffer(2, length, audio.sampleRate);
      for (var c = 0; c < 2; c++) { var d = buffer.getChannelData(c); for (var i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3); }
      return buffer;
    }
    function mixer(peer) {
      if (peer.mix) return peer.mix;
      function gain(value) { var g = audio.createGain(); g.gain.value = value; return g; }
      var mix = peer.mix = { source: peer.relay || audio.createMediaStreamSource(peer.element.srcObject), voice: gain(1), dry: gain(0), echo: gain(0), reverb: gain(0), out: gain(1) };
      var delay = audio.createDelay(1), repeat = gain(0.35), soften = audio.createBiquadFilter(), hall = audio.createConvolver();
      delay.delayTime.value = 0.28; soften.type = 'lowpass'; soften.frequency.value = 4000; hall.buffer = reverbSound();
      mix.source.connect(mix.voice); mix.voice.connect(mix.dry); mix.dry.connect(mix.out);
      mix.voice.connect(mix.echo); mix.echo.connect(delay); delay.connect(soften); soften.connect(repeat); repeat.connect(delay); soften.connect(mix.out);
      mix.voice.connect(mix.reverb); mix.reverb.connect(hall); hall.connect(mix.out); mix.out.connect(audio.destination);
      return mix;
    }
    function tuner(peer) { // loads once per screen, on the first use of auto-tune
      var mix = mixer(peer); if (mix.tune || mix.loading) return; mix.loading = true;
      if (!tuneReady) { tuneReady = addWorklet(audio, 'tuneCode'); }
      tuneReady.then(function () {
        mix.tune = new AudioWorkletNode(audio, 'cp-tune', { channelCount: 1, channelCountMode: 'explicit', outputChannelCount: [1] }); mix.loading = false; mixVoice(peer);
      }).catch(function () { mix.loading = false; tuneReady = null; peer.fx.tune = false; mixVoice(peer); say(peer, { a: 'note', text: 'This TV can\'t do auto-tune.' }); });
    }
    function mixVoice(peer) {
      if (!peer.element && !peer.relay) return;
      var level = peer.voice / 100, fx = peer.fx, through = level > 1 || fx.tune || !!peer.relay;
      if (through || fx.echo || fx.reverb) mixer(peer);
      if (fx.tune && !peer.mix.tune) { tuner(peer); through = level > 1 || !!peer.relay; }
      var mix = peer.mix, tuned = !!(mix && fx.tune && mix.tune);
      if (mix) {
        if (tuned !== !!mix.tuned) {
          mix.tuned = tuned; mix.source.disconnect(); mix.tune.disconnect();
          if (tuned) { mix.source.connect(mix.tune); mix.tune.connect(mix.voice); } else mix.source.connect(mix.voice);
        }
        mix.out.gain.value = level; mix.dry.gain.value = through ? 1 : 0; mix.echo.gain.value = fx.echo ? 0.45 : 0; mix.reverb.gain.value = fx.reverb ? 0.5 : 0;
      }
      if (peer.element) { peer.element.muted = !!through; peer.element.volume = through ? 0 : Math.min(1, level); }
    }
    function loadYouTube() {
      if (!ytReady) ytReady = new Promise(function (resolve, reject) {
        window.onYouTubeIframeAPIReady = resolve;
        var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
        s.onerror = function () { ytReady = null; reject(new Error('YouTube did not load')); }; document.head.appendChild(s);
      });
      return ytReady;
    }
    function tell(text) { status(text); Object.keys(peers).forEach(function (p) { say(peers[p], { a: 'note', text: text }); }); }
    function say(peer, m) { if (peer.channel && peer.channel.readyState === 'open') peer.channel.send(JSON.stringify(m)); }
    // ---------- songs: the server keeps the queue, this screen plays it ----------
    function show(q) {
      queue = q; strip();
      if (!q.now) { clearTimeout(card); card = null; current = null; waiting = false; if (yt) yt.pauseVideo(); screen('welcome'); refresh(); return; }
      if (q.now.entry === current) return;
      var between = current !== null; current = q.now.entry; clearTimeout(card); card = null;
      if (!between) { start(); return; }
      if (yt) yt.pauseVideo();
      $('nextTitle').textContent = q.now.title; $('nextWho').textContent = ''; $('nextWho').appendChild(dot(q.now)); $('nextWho').appendChild(document.createTextNode(who(q.now) + ', you\'re on'));
      screen('nextUp'); card = setTimeout(start, 5000); strip();
    }
    function screen(id) { ['welcome', 'nextUp', 'player'].forEach(function (x) { $(x).hidden = x !== id; }); $('join').hidden = id === 'welcome' && !party; }
    function crew(players) {
      var list = $('crewList'); list.textContent = '';
      players.forEach(function (p) { var chip = el('span'), first = el('i', '', p.name.charAt(0).toUpperCase()); first.style.background = p.color; chip.appendChild(first); chip.appendChild(document.createTextNode(p.name)); list.appendChild(chip); });
    }
    if (party) { $('invite').hidden = true; $('crew').hidden = false; $('join').hidden = false; }
    function strip() {
      var list = $('upList'); list.textContent = ''; $('upLabel').hidden = !queue.next.length; $('upLabel').textContent = card ? 'THEN' : 'NEXT';
      queue.next.slice(0, 4).forEach(function (s) { var item = el('span'); item.appendChild(dot(s)); item.appendChild(document.createTextNode(s.title)); list.appendChild(item); });
      $('tvKeys').hidden = !queue.now; playKey($('tvPause'), queue.paused);
    }
    function start() {
      card = null; if (!queue.now) return; strip();
      if (!canPlay) { waiting = true; tell('Press any key on the TV to turn on sound.'); return; }
      waiting = false; screen('player'); refresh();
      if (yt) { loaded = current; yt.loadVideoById(queue.now.id); return; }
      if (making) return; // the player loads whatever is current once it's ready
      making = true;
      loadYouTube().then(function () {
        var mount = document.createElement('div'); $('player').appendChild(mount); var first = queue.now ? queue.now.id : undefined; loaded = current;
        var player = new window.YT.Player(mount, { videoId: first, width: '100%', height: '100%', playerVars: { autoplay: 1, playsinline: 1, rel: 0, origin: location.origin }, events: {
          onReady: function () { yt = player; making = false; yt.setVolume(songVolume); if (!queue.now || card) return; if (queue.now.id !== first) start(); else yt.playVideo(); },
          onStateChange: function (e) {
            if (card || loaded !== current) return;
            if (e.data === 0) finished(); else if (e.data === 1 || e.data === 2) { playing = e.data === 1; if (!held) net.send({ t: 'song:playing', on: playing }); }
          },
          onError: function (e) { if (loaded !== current) return; tell('"' + queue.now.title + '" can\'t play here. Skipping it.'); setTimeout(finished, 2500, current); }
        } });
      }).catch(function () { making = false; tell('This screen couldn\'t reach YouTube.'); });
    }
    function finished(entry) { if (queue.now && (entry === undefined || entry === current)) net.send({ t: 'song:ended', turn: queue.turn }); }
    // Songs would bury the claps, so they stop while anyone measures.
    var HELD = -1, leaving = null, held = false, tuneReady = null, relayReady = null;
    function resume() { if (held && !Object.keys(clapping).length) { held = false; if (yt) yt.playVideo(); } }
    // Back starts the song over, or goes to the one before when this one has barely begun.
    function goBack() {
      if (!queue.now) return;
      if (queue.back && (card || !yt || yt.getCurrentTime() < 5)) net.send({ t: 'song:back', turn: queue.turn });
      else if (yt && !card) { yt.seekTo(0, true); yt.playVideo(); }
    }
    function skip() { if (queue.now) net.send({ t: 'song:skip', turn: queue.turn }); }
    $('tvBack').onclick = goBack; $('tvSkip').onclick = skip;
    function toggle() {
      if (queue.now && card) { // between songs, pausing holds the countdown
        if (card === HELD) { net.send({ t: 'song:playing', on: true }); start(); } else { clearTimeout(card); card = HELD; net.send({ t: 'song:playing', on: false }); }
        return;
      }
      if (!yt || !queue.now) return;
      held = false; if (playing) yt.pauseVideo(); else yt.playVideo();
    }
    $('tvPause').onclick = toggle;
    document.addEventListener('keydown', function (e) { // space bar or a TV remote's play/pause key
      // A remote's Back button leaves for the game menu, in case no phone is left to do it. It takes two presses.
      if (party && (/^(Escape|GoBack|BrowserBack|Backspace)$/.test(e.key) || e.keyCode === 10009 || e.keyCode === 461)) {
        e.preventDefault(); if (leaving) { party.leave(); return; }
        status('Press again for the games.'); leaving = setTimeout(function () { leaving = null; refresh(); }, 3000); return;
      }
      if (e.key === 'MediaTrackNext') { e.preventDefault(); skip(); } else if (e.key === 'MediaTrackPrevious') { e.preventDefault(); goBack(); }
      else if (e.key === 'MediaPlayPause' || (e.key === ' ' && !/INPUT|BUTTON/.test(e.target.tagName))) { e.preventDefault(); toggle(); }
    });
    function command(p, m) {
      var peer = peers[p];
      if (m.a === 'voice' && m.v >= 0 && m.v <= 300) { peer.voice = m.v; mixVoice(peer); }
      else if (m.a === 'fx' && Object.prototype.hasOwnProperty.call(peer.fx, m.n)) { peer.fx[m.n] = m.on === true; mixVoice(peer); }
      else if (m.a === 'song' && m.v >= 0 && m.v <= 100) { songVolume = m.v; if (yt) yt.setVolume(m.v); }
      else if (m.a === 'clap') { if (m.on) { clapping[p] = 1; if (yt && playing) { held = true; yt.pauseVideo(); } } else { delete clapping[p]; resume(); } }
      else if (m.a === 'measured' && m.ms > 0 && m.ms < 1000) last = 'Clap to speaker <b>' + Math.round(m.ms) + ' ms</b>';
    }
    function dropTrial(p) { var t = trials[p]; if (!t) return; delete trials[p]; clearTimeout(t.gone); t.pc.onconnectionstatechange = null; t.pc.close(); }
    function offer(p, m) {
      dropTrial(p); var quiet = m.data.quiet === true && !!peers[p];
      if (!quiet) drop(p);
      if (!quiet && Object.keys(peers).length >= MAX_MICS) { net.send({ t: 'mic:signal', p: p, session: m.session, kind: 'answer', data: { full: MAX_MICS } }); return; }
      if (m.data.relay) { relayed(p, m.session); return; }
      var peer = { pc: direct(), ice: [], session: m.session, voice: 100, fx: { echo: false, reverb: false, tune: false }, prior: null, slow: 0 };
      (quiet ? trials : peers)[p] = peer;
      if (quiet) peer.gone = setTimeout(function () { if (trials[p] === peer) dropTrial(p); }, 10000);
      function signal(kind, data) { if (peers[p] === peer || trials[p] === peer) net.send({ t: 'mic:signal', p: p, session: peer.session, kind: kind, data: data }); }
      peer.pc.onicecandidate = function (e) { if (e.candidate) signal('ice', e.candidate.toJSON()); };
      peer.pc.onconnectionstatechange = function () { // a phone that vanished frees its place after a few seconds
        if (peers[p] !== peer) return; clearTimeout(peer.gone);
        if (/failed|closed/.test(peer.pc.connectionState)) drop(p);
        else if (peer.pc.connectionState === 'disconnected') peer.gone = setTimeout(function () { if (peers[p] === peer) drop(p); }, 5000);
      };
      peer.pc.ondatachannel = function (e) {
        if (e.channel.label === 'voice') { hearVoice(p, peer, e.channel); return; }
        peer.channel = e.channel;
        if (trials[p] === peer) { clearTimeout(peer.gone); delete trials[p]; drop(p); peers[p] = peer; if (peer.element) { mixVoice(peer); peer.element.play().catch(function () {}); } refresh(); }
        e.channel.onmessage = function (event) { var c; try { c = JSON.parse(event.data); } catch (err) { return; } if (c && peers[p] === peer) command(p, c); };
        e.channel.onclose = function () { if (peers[p] === peer) drop(p); };
      };
      peer.pc.ontrack = function (e) {
        // Hold as little sound as the network allows. Older browsers use the second name; others ignore both.
        try { e.receiver.jitterBufferTarget = 0; } catch (err) {} try { e.receiver.playoutDelayHint = 0; } catch (err) {}
        peer.receiver = e.receiver; peer.element = new Audio(); peer.element.autoplay = peers[p] === peer; peer.element.srcObject = new MediaStream([e.track]);
        if (peers[p] !== peer) return; // a quiet attempt stays silent until it takes over
        mixVoice(peer); peer.element.play().catch(function () { if (!canPlay) tell('Press any key on the TV to turn on sound.'); }); refresh();
      };
      applyRemote(peer, m).then(function () { return peer.pc.createAnswer(); }).then(function (a) { return peer.pc.setLocalDescription(lowDelay(a)); })
        .then(function () { signal('answer', { type: 'answer', sdp: peer.pc.localDescription.sdp }); }).catch(function () { if (peers[p] === peer) drop(p); else if (trials[p] === peer) dropTrial(p); });
    }
    // The browser's own voice path keeps about 50 ms waiting. The phone also sends plain sound pieces beside it, which this
    // page plays with far less. If those stop, the browser's path takes over again.
    function receiver(peer) {
      peer.relay = new AudioWorkletNode(audio, 'cp-receive', { numberOfInputs: 0, outputChannelCount: [1] });
      peer.relay.port.onmessage = function (e) { peer.stats = { buffer: e.data.waiting, dry: e.data.dry, rtt: peer.rtt || null }; };
      return peer.relay;
    }
    function swap(peer, source) {
      var mix = peer.mix; if (!mix) return;
      mix.source.disconnect(); if (mix.tune) mix.tune.disconnect(); mix.source = source; mix.tuned = false; source.connect(mix.voice);
    }
    function hearVoice(p, peer, channel) {
      channel.binaryType = 'arraybuffer';
      channel.onmessage = function (e) {
        if ((peers[p] !== peer && trials[p] !== peer) || !(e.data instanceof ArrayBuffer) || e.data.byteLength < 10 || e.data.byteLength > 2000 || e.data.byteLength % 2) return;
        peer.pieceAt = performance.now();
        if (peers[p] !== peer || !peer.element || audio.state !== 'running') return;
        if (!peer.relay) {
          if (!relayReady) relayReady = addWorklet(audio, 'relayCode');
          if (!peer.waitingFor) { peer.waitingFor = true; relayReady.then(function () { peer.waitingFor = false; if (peers[p] !== peer) return; swap(peer, receiver(peer)); mixVoice(peer); }).catch(function () { relayReady = null; }); }
          return;
        }
        var head = new DataView(e.data), sound = e.data.slice(8); peer.relay.port.postMessage({ n: head.getUint32(0), rate: head.getFloat32(4), sound: sound }, [sound]);
      };
    }
    function checkVoice(peer) {
      if (!peer.pc || !peer.relay || performance.now() - peer.pieceAt < 700) return;
      peer.relay.port.onmessage = null; peer.relay.disconnect(); peer.relay = null; if (peer.mix) swap(peer, audio.createMediaStreamSource(peer.element.srcObject)); mixVoice(peer);
    }
    // The backup route. The phone's settings come the same way as on the direct one, just through the server.
    function relayed(p, session) {
      var peer = peers[p] = { session: session, voice: 100, fx: { echo: false, reverb: false, tune: false } };
      function signal(kind, data) { if (peers[p] === peer) net.send({ t: 'mic:signal', p: p, session: session, kind: kind, data: data }); }
      if (!relayReady) relayReady = addWorklet(audio, 'relayCode');
      relayReady.then(function () {
        if (peers[p] !== peer) return;
        receiver(peer); peer.pinging = setInterval(function () { if (peers[p] !== peer) clearInterval(peer.pinging); else signal('data', { a: 'ping', at: Date.now() }); }, 1000);
        peer.channel = { readyState: 'open', send: function (text) { signal('data', JSON.parse(text)); } };
        mixVoice(peer); signal('answer', { relay: true }); refresh(); if (!canPlay) tell('Press any key on the TV to turn on sound.');
      }).catch(function () { relayReady = null; signal('answer', { failed: true }); drop(p); });
    }
    function relaySound(m) {
      var peer = peers[m.p]; if (!peer || peer.session !== m.session || !peer.relay) return;
      clearTimeout(peer.gone); peer.gone = setTimeout(function () { if (peers[m.p] === peer) drop(m.p); }, 5000);
      if (audio.state !== 'running') return;
      var sound; try { sound = unpack(m.d); } catch (e) { return; } if (sound.byteLength % 2) return;
      peer.relay.port.postMessage({ n: m.n, rate: m.rate, sound: sound }, [sound]);
    }
    // Browsers stay silent until someone clicks or presses a key, unless they already trust the site. One press anywhere does it.
    function soundOn() {
      if (canPlay || audio.state !== 'running') return;
      canPlay = true; $('sound').hidden = true; refresh();
      Object.keys(peers).forEach(function (p) { if (peers[p].element) peers[p].element.play().catch(function () {}); say(peers[p], { a: 'note', text: '' }); });
      if (waiting) start();
    }
    function unlock() { stayAwake(); if (!canPlay) audio.resume().then(soundOn); }
    function begin() {
      audio = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); stayAwake();
      audio.onstatechange = soundOn; audio.resume().catch(function () {}); soundOn();
      setTimeout(function () { if (!canPlay) { $('sound').hidden = false; $('sound').focus(); } }, 400);
      document.addEventListener('pointerdown', unlock, true); document.addEventListener('click', unlock, true); document.addEventListener('keydown', unlock, true);
      var saved = null; try { saved = sessionStorage.getItem('karaokeRoom'); } catch (e) {}
      net = connect(function () { return { t: 'tv:hello', room: code || saved || undefined }; }, function (m) {
        if (m.t === 'tv:room') {
          code = m.code; try { sessionStorage.setItem('karaokeRoom', code); } catch (e) {}
          var q = qrcode(0, 'L'); q.addData(m.join || location.origin + '/karaoke-test?room=' + code + (measure ? '&measure=1' : '')); q.make();
          $('qr').src = $('joinQr').src = q.createDataURL(8, 0); $('code').textContent = $('joinCode').textContent = code; refresh();
          net.send({ t: 'song:hello', queue: queue });
        } else if (m.t === 'party') { crew(m.players);
        } else if (m.t === 'songs') { show(m);
        } else if (m.t === 'song:toggle') { toggle();
        } else if (m.t === 'song:back') { goBack();
        } else if (m.t === 'mic:audio') { relaySound(m);
        } else if (m.t === 'mic:signal') {
          if (m.kind === 'offer') offer(m.p, m);
          else if (m.kind === 'data') { var from = peers[m.p]; if (from && from.relay && from.session === m.session) { if (m.data.a === 'pong') from.rtt = Date.now() - m.data.at; else command(m.p, m.data); } }
          else [peers[m.p], trials[m.p]].forEach(function (x) { if (x && x.pc && x.session === m.session) applyRemote(x, m).catch(function () {}); });
        }
      }, function (up) { if (!up && !singers()) status('Reconnecting…'); });
    }
    // The browser speeds playback up slightly to catch up by itself. If a mic still stays over the limit, throw the waiting
    // sound away by reconnecting it, but not over and over on Wi-Fi that is simply too slow.
    var resets = {};
    function watchDelay(p, ms) {
      var peer = peers[p]; if (!peer) return;
      if (ms <= MAX_DELAY_MS) { if (peer.slow >= SLOW_SECONDS) say(peer, { a: 'note', text: 'Wi-Fi is keeping up again.' }); peer.slow = 0; return; }
      if (++peer.slow < SLOW_SECONDS) return;
      if (Date.now() - (resets[p] || 0) > RESET_EVERY_MS) { resets[p] = Date.now(); say(peer, { a: 'reset' }); }
      else if (peer.slow === SLOW_SECONDS) say(peer, { a: 'note', text: 'Slow Wi-Fi: your voice is ' + Math.round(ms) + ' ms late. Move closer to the router.' });
    }
    begin();
    setInterval(function () {
      Object.keys(peers).forEach(function (p) {
        var peer = peers[p]; checkVoice(peer); if (peer.relay && !peer.pc && peer.stats) $('tvDelay').innerHTML = (last ? last + ' · ' : '') + 'Backup route · Internet ' + (peer.stats.rtt === null ? '?' : Math.round(peer.stats.rtt / 2)) + ' ms · Waiting ' + Math.round(peer.stats.buffer) + ' ms'; if (!peer.receiver) return;
        peer.pc.getStats().then(function (report) {
          var rtt = null, now = null;
          report.forEach(function (s) {
            if (s.type === 'candidate-pair' && s.nominated && s.currentRoundTripTime !== undefined) rtt = s.currentRoundTripTime * 1000;
            if (s.type === 'inbound-rtp' && s.kind === 'audio') now = s;
          });
          if (now && peer.prior && now.jitterBufferEmittedCount > peer.prior.jitterBufferEmittedCount) {
            var buffer = (now.jitterBufferDelay - peer.prior.jitterBufferDelay) / (now.jitterBufferEmittedCount - peer.prior.jitterBufferEmittedCount) * 1000;
            var gaps = (now.concealedSamples - peer.prior.concealedSamples) / Math.max(1, now.totalSamplesReceived - peer.prior.totalSamplesReceived) * 100;
            if (peer.relay) { buffer = peer.stats ? peer.stats.buffer : 0; peer.rtt = rtt; } else peer.stats = { buffer: buffer, gaps: gaps, rtt: rtt };
            watchDelay(p, buffer + (rtt || 0) / 2);
            $('tvDelay').innerHTML = (last ? last + ' · ' : '') + 'Wi-Fi ' + (rtt === null ? '?' : Math.max(1, Math.round(rtt / 2))) + ' ms · Waiting ' + Math.round(buffer) + ' ms · Dropouts ' + Math.round(gaps) + '%';
          }
          peer.prior = now;
        }).catch(function () {});
      });
    }, 1000);
    window.CPKaraoke = { peers: peers };
  }

  function phone() {
    document.body.className = 'phone-surface'; $('phone').hidden = false;
    var stream = null, audio = null, meter = null, peer = null, pid = null, joined = false, measuring = false, asks = 0, blocked = false, retry = null;
    if (!party) try { pid = sessionStorage.getItem('karaokePid:' + room); } catch (e) {}
    function status(text, trouble) { $('phoneStatus').textContent = text; $('phoneStatus').className = trouble ? 'trouble' : 'muted'; }
    function mic(text) { $('micText').textContent = text; }
    function say(m) { if (!peer || !peer.channel || peer.channel.readyState !== 'open') return false; peer.channel.send(JSON.stringify(m)); return true; }
    var net = connect(function () { return { t: 'join', room: room, name: 'Singer', pid: pid || undefined }; }, function (m) {
      if (m.t === 'joined') { pid = m.pid; joined = true; if (!party) try { sessionStorage.setItem('karaokePid:' + room, pid); } catch (e) {} $('search').hidden = false; if (stream && !peer) call(); }
      else if (m.t === 'songs') showQueue(m);
      else if (m.t === 'party') showMe(m.you);
      else if (m.t === 'party:over') { if (stream) micOff(); }
      else if (m.t === 'song:results') showResults(m);
      else if (m.t === 'song:added') added(m);
      else if (m.t === 'error') status('This code has expired. Scan the TV again.', true);
      else if (m.t === 'mic:signal' && trial && m.session === trial.session) applyRemote(trial, m).catch(function () {});
      else if (m.t === 'mic:signal' && peer && m.session === peer.session && m.data.full) micOff('All ' + m.data.full + ' mics are taken. Try again when someone stops.');
      else if (m.t === 'mic:signal' && peer && m.session === peer.session && m.data.failed) again('Can\'t reach the TV. Reload the page on the TV.');
      else if (m.t === 'mic:signal' && peer && m.session === peer.session && peer.relay) peer.heard(m);
      else if (m.t === 'mic:signal' && peer && m.session === peer.session) applyRemote(peer, m).catch(function () {});
    }, function () { joined = false; });
    // The host's way back to the menu. It stops the song for everyone, so it asks first.
    var sure = null;
    function calm() { clearTimeout(sure); sure = null; $('games').className = 'plain'; $('games').textContent = '‹ Games'; }
    function showMe(you) { $('me').hidden = false; $('games').hidden = !you.isHost; $('myName').textContent = ''; $('myName').appendChild(dot(you)); $('myName').appendChild(document.createTextNode(you.name)); }
    $('games').onclick = function () { if (sure) { calm(); party.leave(); return; } $('games').className = 'plain sure'; $('games').textContent = 'Stop karaoke?'; sure = setTimeout(calm, 3000); };
    // While the voice takes the backup route, quietly keep trying the direct one and move over as soon as it works.
    var trial = null, trialTimer = null, trialWait = 5000;
    function endTrial() { clearTimeout(trialTimer); var t = trial; trial = null; if (t) { clearTimeout(t.timer); t.pc.onconnectionstatechange = null; t.pc.close(); if (t.sender) { t.source.disconnect(); t.sender.port.onmessage = null; } } }
    function nextTrial() { endTrial(); if (!peer || !peer.relay) return; trialTimer = setTimeout(function () { if (peer && peer.relay && joined && !document.hidden) connectDirect(true); else nextTrial(); }, trialWait); trialWait = Math.min(trialWait * 2, 60000); }
    function hangUp() { endTrial(); clearTimeout(retry); var old = peer; peer = null; if (old) { clearTimeout(old.timer); if (old.pc) { old.pc.onconnectionstatechange = null; old.pc.close(); } if (old.sender) { old.source.disconnect(); old.sender.port.onmessage = null; } } $('controls').hidden = true; }
    function again(text) { hangUp(); status(text, true); retry = setTimeout(function () { if (stream && !peer) call(); }, 4000); }
    function session() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 12).padEnd(8, '0'); }
    function connected() { $('controls').hidden = false; say({ a: 'voice', v: Number($('voiceVol').value) }); say({ a: 'song', v: Number($('songVol').value) }); fxButtons.forEach(sendFx); }
    function pieces(mine, rate, send) {
      mine.source = audio.createMediaStreamSource(stream); mine.sender = new AudioWorkletNode(audio, 'cp-send', { numberOfOutputs: 0, channelCount: 1, channelCountMode: 'explicit', processorOptions: { rate: rate } });
      mine.sender.port.onmessage = function (e) { if (peer === mine || trial === mine) send(e.data); }; mine.source.connect(mine.sender);
    }
    // The backup route: later than the direct one, but it works wherever the song list works.
    var relayReady = null, useRelay = false;
    function relayCall() {
      if (!joined || !stream) return;
      hangUp(); status('Connecting to the TV…'); useRelay = true;
      var mine = peer = { relay: true, session: session() }, live = false;
      function signal(kind, data) { if (peer === mine) net.send({ t: 'mic:signal', session: mine.session, kind: kind, data: data }); }
      mine.channel = { readyState: 'open', send: function (text) { signal('data', JSON.parse(text)); } };
      mine.timer = setTimeout(function () { if (peer === mine) again('The TV isn\'t answering. Scan its code again.'); }, 8000);
      mine.heard = function (m) {
        if (m.kind === 'data') { if (m.data.a === 'ping') signal('data', { a: 'pong', at: m.data.at }); else if (m.data.a === 'note' && !measuring) status(m.data.text); return; }
        if (m.kind !== 'answer' || live) return;
        live = true; clearTimeout(mine.timer); connected();
        // This route needs the page's own sound engine, which some phones only start after a tap.
        function route() { if (peer !== mine) return; if (audio.state === 'running') status('Your voice is a little late. Looking for a faster route…'); else status('Tap the screen to send your voice.', true); }
        audio.onstatechange = route; route();
        trialWait = 5000; nextTrial();
        pieces(mine, 24000, function (m) { if (net.room()) net.send({ t: 'mic:audio', session: mine.session, n: m.n, rate: m.rate, d: pack(m.sound) }); });
      };
      if (!relayReady) relayReady = addWorklet(audio, 'relayCode');
      relayReady.then(function () { signal('offer', { relay: true }); }).catch(function () { relayReady = null; if (peer === mine) again('Couldn\'t start the mic. Trying again…'); });
    }
    function call() {
      if (!joined || !stream) return;
      if (useRelay) { relayCall(); return; }
      connectDirect(false);
    }
    function connectDirect(quiet) {
      if (!quiet) { hangUp(); status('Connecting to the TV…'); }
      var mine = { pc: direct(), ice: [], session: session() };
      if (quiet) trial = mine; else peer = mine;
      function current() { return peer === mine || trial === mine; }
      function giveUp() { if (trial === mine) nextTrial(); else if (peer === mine) relayCall(); }
      function signal(kind, data) { if (current()) net.send({ t: 'mic:signal', session: mine.session, kind: kind, data: data }); }
      mine.channel = mine.pc.createDataChannel('karaoke');
      // Pieces that miss their moment are never sent again: late sound is worse than missing sound.
      var voice = mine.pc.createDataChannel('voice', { ordered: false, maxRetransmits: 0 });
      voice.onopen = function () {
        if (!relayReady) relayReady = addWorklet(audio, 'relayCode');
        relayReady.then(function () {
          if (!current()) return;
          pieces(mine, 48000, function (m) {
            if (voice.readyState !== 'open' || voice.bufferedAmount > 6000) return;
            var data = new Uint8Array(8 + m.sound.byteLength), head = new DataView(data.buffer); head.setUint32(0, m.n); head.setFloat32(4, m.rate); data.set(new Uint8Array(m.sound), 8); voice.send(data);
          });
        }).catch(function () { relayReady = null; }); // the browser's own path carries the voice instead
      };
      mine.channel.onopen = function () {
        if (!current()) return; clearTimeout(mine.timer); if (trial === mine) { trial = null; hangUp(); peer = mine; } useRelay = false; status(''); connected();
      };
      mine.channel.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (err) { return; } if (m.a === 'note' && !measuring) status(m.text); if (m.a === 'reset' && !measuring) call(); };
      mine.channel.onclose = function () { if (peer === mine) again('Lost the TV. Reconnecting…'); };
      mine.pc.onicecandidate = function (e) { if (e.candidate) signal('ice', e.candidate.toJSON()); };
      mine.pc.onconnectionstatechange = function () { if (mine.pc.connectionState === 'failed') giveUp(); };
      mine.timer = setTimeout(giveUp, quiet ? 8000 : DIRECT_MS);
      mine.pc.addTransceiver(stream.getAudioTracks()[0], { direction: 'sendonly', streams: [stream] });
      mine.pc.createOffer().then(function (o) { return mine.pc.setLocalDescription(lowDelay(o)); }).then(function () { signal('offer', { type: 'offer', quiet: quiet, sdp: mine.pc.localDescription.sdp }); })
        .catch(function () { if (trial === mine) nextTrial(); else if (peer === mine) again('Couldn\'t start the mic. Trying again…'); });
    }
    function micOff(text, trouble) {
      if (stream) stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); });
      stream = null; meter = null; hangUp(); if (audio) { audio.close(); audio = null; relayReady = null; useRelay = false; }
      $('mic').className = 'go'; mic('🎤 Turn on mic'); $('level').firstElementChild.style.transform = 'scaleX(0)'; status(text || '', trouble);
    }
    var iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent), otherBrowser = /CriOS/.test(navigator.userAgent) ? 'Chrome' : /FxiOS/.test(navigator.userAgent) ? 'Firefox' : '';
    function howToAllow() {
      if (iPhone && otherBrowser) return 'The mic is blocked. In the iPhone\'s Settings, open ' + otherBrowser + ' and turn on Microphone. Then come back and tap Turn on mic.';
      if (iPhone) return 'The mic is blocked. Tap the menu button next to the web address, open the website settings, and set Microphone to Allow. Then tap Turn on mic.';
      return 'The mic is blocked. Tap the icon next to the web address and allow the microphone. Then tap Turn on mic.';
    }
    // The first request comes from the page itself, and some phones never answer that one. So a tap always asks again, even
    // while an earlier request is still waiting. The first request to get a mic wins.
    function micOn(tapped) {
      if (stream) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { status('This app can\'t use the mic. Open the link in ' + (iPhone ? 'Safari' : 'Chrome') + '.', true); return; }
      var ask = ++asks;
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      audio.resume().catch(function () {}); stayAwake();
      // The phone's call clean-up is off: it treats singing and music as noise, and it adds delay.
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1, latency: { ideal: 0 } } }).then(function (s) {
        if (stream || !audio) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        asks++; blocked = false; stream = s; status(''); var track = s.getAudioTracks()[0]; try { track.contentHint = 'music'; } catch (e) {}
        track.onended = function () { micOff('The phone stopped the mic. Turn it on again.', true); };
        meter = audio.createAnalyser(); meter.fftSize = 1024; audio.createMediaStreamSource(s).connect(meter);
        $('mic').className = 'go live'; mic('🎤 On'); draw(); call();
      }).catch(function (e) {
        if (ask !== asks) return; // a newer request is waiting, or the mic was turned off meanwhile
        var refused = e && e.name === 'NotAllowedError'; blocked = refused && !!tapped;
        micOff(!refused ? 'Couldn\'t open the mic. Close other apps using it, then tap Turn on mic.' : tapped ? howToAllow() : 'Tap Turn on mic, then Allow.', true);
      });
    }
    function draw() {
      if (!meter) return; var data = new Float32Array(meter.fftSize), top = 0; meter.getFloatTimeDomainData(data);
      for (var i = 0; i < data.length; i++) top = Math.max(top, Math.abs(data[i]));
      $('level').firstElementChild.style.transform = 'scaleX(' + Math.min(1, Math.sqrt(top)) + ')'; requestAnimationFrame(draw);
    }
    // Ask for the mic straight away, so allowing it is a singer's only tap.
    document.addEventListener('pointerdown', function () { if (audio && audio.state === 'suspended') audio.resume().catch(function () {}); }, true);
    $('clap').hidden = !measure;
    if (document.hidden) document.addEventListener('visibilitychange', function first() { if (document.hidden) return; document.removeEventListener('visibilitychange', first); micOn(); }); else micOn();
    setTimeout(function () { if (!stream && !$('phoneStatus').textContent) status('To sing, tap Turn on mic.', true); }, 3000);
    window.addEventListener('pagehide', function () { if (stream) micOff('Mic is off.'); });
    $('mic').onclick = function () { if (stream) micOff(); else micOn(true); };
    // ---------- finding and queueing songs ----------
    var queue = { now: null, next: [], turn: 0 }, asked = '', tries = 0, slow = null, toastTimer = null, taken = {};
    function toast(text) { $('toast').textContent = text; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { $('toast').hidden = true; }, 2600); }
    function clock(s) { var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); }
    function row(tag, song, small, singer) {
      var r = el(tag, 'song'), pic = el('span', 'pic'), name = el('span', 'name'), line = el('small');
      pic.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + song.id + '/mqdefault.jpg)'; if (song.seconds) pic.appendChild(el('u', '', clock(song.seconds)));
      if (singer) line.appendChild(dot(song)); line.appendChild(document.createTextNode(small));
      name.appendChild(el('b', '', song.title)); name.appendChild(line); r.appendChild(pic); r.appendChild(name); return r;
    }
    function views() { var searching = !!asked; $('results').hidden = !searching; $('queue').hidden = searching || !queue.next.length; $('more').hidden = searching; $('clear').hidden = !asked && !$('songText').value; }
    function say2(text) { clearTimeout(slow); var r = $('results'); r.textContent = ''; r.appendChild(el('p', 'source', text)); views(); }
    function search(text) {
      asked = text; $('results').textContent = ''; $('results').appendChild(el('div', 'spin')); views(); clearTimeout(slow);
      slow = setTimeout(function () { say2('That took too long. Try again.'); }, 12000);
      net.send({ t: 'song:search', q: text });
    }
    function showResults(m) {
      if (m.q !== asked) return;
      if (m.error === 'wait' && tries++ < 2) { setTimeout(function () { if (asked === m.q) net.send({ t: 'song:search', q: m.q }); }, 1100); return; }
      if (m.error) { say2(m.error === 'limit' ? 'Today\'s searches are used up. Paste a YouTube link instead.' : m.error === 'off' ? 'Search isn\'t on yet. Paste a YouTube link instead.' : 'Search didn\'t work. Try again.'); return; }
      if (!m.songs.length) { say2('No songs found. Try other words.'); return; }
      clearTimeout(slow); var r = $('results'); r.textContent = '';
      m.songs.forEach(function (song) {
        var b = row('button', song, song.channel); b.type = 'button'; b.dataset.id = song.id; b.appendChild(el('span', 'do', '+'));
        b.onclick = function () { if (taken[song.id]) return; taken[song.id] = true; if (!stream && !blocked) micOn(true); net.send({ t: 'song:add', id: song.id }); };
        r.appendChild(b);
      });
      var source = el('p', 'source', '▶ Results from YouTube · '), terms = el('a', '', 'Terms'), privacy = el('a', '', 'Privacy');
      terms.href = 'https://www.youtube.com/t/terms'; privacy.href = 'https://policies.google.com/privacy'; terms.target = privacy.target = '_blank'; terms.rel = privacy.rel = 'noopener';
      source.appendChild(terms); source.appendChild(document.createTextNode(' · ')); source.appendChild(privacy); r.appendChild(source);
    }
    function added(m) {
      if (m.error) { delete taken[m.id]; toast(m.error === 'full' ? 'You have 5 songs waiting. Sing one first.' : 'That video can\'t play here. Try another.'); return; }
      [].forEach.call(document.querySelectorAll('#results .song'), function (b) { if (b.dataset.id === m.id) { b.classList.add('done'); b.lastElementChild.textContent = '✓'; } });
      var n = m.place + 1, end = n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
      toast((m.place ? 'Added. You\'re ' + n + end + '.' : 'Added. You\'re up!') + (stream ? '' : ' Turn on your mic.'));
    }
    function mine(s) { return s.p === pid ? 'You' : who(s); }
    function listNext(list, q) {
      if (q.next.length) list.appendChild(el('h2', '', 'Next'));
      q.next.forEach(function (s) {
        var r = row('div', s, mine(s), true);
        if (s.p === pid) { var x = el('button', 'do', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Remove ' + s.title); x.onclick = function () { net.send({ t: 'song:remove', entry: s.entry }); }; r.appendChild(x); }
        if (q.next.length > 1) { r.classList.add('moves'); r.entry = s.entry; r.appendChild(grip(r, s)); }
        list.appendChild(r);
      });
    }
    // Drag the handle to move a song. Only the handle takes the touch, so the list still scrolls everywhere else.
    var lifted = null, waitingQueue = null;
    function near(r, way) { var n = r[way]; return n && n.classList.contains('moves') ? n : null; }
    function moved(r) { var n = near(r, 'nextElementSibling'); net.send({ t: 'song:move', entry: r.entry, before: n ? n.entry : null }); }
    function grip(r, song) {
      var b = el('button', 'grip'); b.type = 'button'; b.setAttribute('aria-label', 'Move ' + song.title);
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v2.4H4zM4 14.6h16V17H4z"/></svg>';
      b.onpointerdown = function (e) {
        if (lifted || e.button) return;
        e.preventDefault(); b.setPointerCapture(e.pointerId);
        var y = e.clientY, hold = y - r.getBoundingClientRect().top, before = near(r, 'nextElementSibling'), frame, box = $('sheet').contains(r) ? $('sheet') : document.scrollingElement;
        lifted = r; r.classList.add('lifted');
        // The other songs step around the lifted one; moving it in the page itself would drop the touch.
        function place() {
          r.style.transform = ''; var n, h = r.offsetHeight, top = y - hold;
          while ((n = near(r, 'previousElementSibling')) && top < n.getBoundingClientRect().top + n.offsetHeight / 2) r.after(n);
          while ((n = near(r, 'nextElementSibling')) && top + h > n.getBoundingClientRect().top + n.offsetHeight / 2) r.before(n);
          r.style.transform = 'translateY(' + (top - r.getBoundingClientRect().top) + 'px)';
        }
        function glide() { // near an edge, the list scrolls along
          var top = box === $('sheet') ? box.getBoundingClientRect().top : 0, by = y < top + 70 ? -7 : y > innerHeight - 150 ? 7 : 0;
          if (by) { var was = box.scrollTop; box.scrollTop += by; if (box.scrollTop !== was) place(); }
          frame = requestAnimationFrame(glide);
        }
        function drop(e) {
          b.onpointermove = b.onpointerup = b.onpointercancel = b.onlostpointercapture = null; cancelAnimationFrame(frame);
          lifted = null; r.classList.remove('lifted'); r.style.transform = '';
          var kept = waitingQueue; waitingQueue = null;
          if (e.type !== 'pointerup') showQueue(kept || queue);
          else if (near(r, 'nextElementSibling') !== before) moved(r);
          else if (kept) showQueue(kept);
        }
        b.onpointermove = function (e) { y = e.clientY; place(); };
        b.onpointerup = b.onpointercancel = b.onlostpointercapture = drop; frame = requestAnimationFrame(glide);
      };
      b.onkeydown = function (e) {
        var up = e.key === 'ArrowUp', n = up || e.key === 'ArrowDown' ? near(r, up ? 'previousElementSibling' : 'nextElementSibling') : null;
        if (!n || lifted) return;
        e.preventDefault(); if (up) r.after(n); else r.before(n); moved(r); refocus = [r.parentNode.id, r.entry];
      };
      return b;
    }
    var refocus = null;
    // The bar with the song and its buttons stays on every screen; tapping the song opens the whole queue.
    function sheet(open) { $('sheet').hidden = $('dim').hidden = !open; $('barSong').setAttribute('aria-expanded', String(open)); }
    function showQueue(q) {
      if (lifted) { waitingQueue = q; return; } // don't pull the list from under a finger
      queue = q; views(); $('queue').textContent = ''; listNext($('queue'), q);
      var shown = !!q.now || !!q.back, list = $('sheetList'); $('bar').hidden = !shown; document.body.classList.toggle('with-bar', shown);
      if (!q.now) sheet(false);
      list.textContent = ''; if (q.now) { list.appendChild(el('h2', '', 'Now')); list.appendChild(row('div', q.now, mine(q.now), true)); listNext(list, q); }
      $('barSong').querySelector('b').textContent = q.now ? q.now.title : 'No song playing';
      $('barSong').querySelector('small').textContent = !q.now ? 'Search for one' : q.next.length ? 'Next: ' + q.next[0].title : 'Nothing next';
      if (refocus) { [].forEach.call($(refocus[0]).children, function (r) { if (r.entry === refocus[1]) r.lastElementChild.focus(); }); refocus = null; }
      $('barSong').disabled = $('phPause').disabled = $('phSkip').disabled = !q.now; playKey($('phPause'), q.paused);
    }
    $('barSong').onclick = function () { sheet($('sheet').hidden); }; $('dim').onclick = function () { sheet(false); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sheet(false); });
    $('phBack').onclick = function () { net.send({ t: 'song:back', turn: queue.turn }); };
    $('phPause').onclick = function () { net.send({ t: 'song:toggle' }); };
    $('phSkip').onclick = function () { net.send({ t: 'song:skip', turn: queue.turn }); };
    function clear() { clearTimeout(slow); asked = ''; $('songText').value = ''; views(); }
    $('clear').onclick = clear; $('songText').oninput = function () { if (!this.value) clear(); else views(); };
    $('search').onsubmit = function (e) {
      e.preventDefault(); var text = $('songText').value.trim(), id = videoId(text); if (!text) return;
      $('songText').blur(); taken = {}; tries = 0;
      if (id) { clear(); net.send({ t: 'song:add', id: id }); } else if (text.length < 2) toast('Type a little more.'); else search(text.slice(0, 80));
    };
    var fxButtons = [].slice.call(document.querySelectorAll('[data-fx]'));
    function sendFx(b) { say({ a: 'fx', n: b.dataset.fx, on: b.getAttribute('aria-pressed') === 'true' }); }
    fxButtons.forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); sendFx(b); }; });
    $('voiceVol').oninput = function () { say({ a: 'voice', v: Number(this.value) }); };
    $('songVol').oninput = function () { say({ a: 'song', v: Number(this.value) }); };
    function clapTest() {
      var context = audio, source = audio.createMediaStreamSource(stream), chunks = [], size = 0, timer, node;
      var url = URL.createObjectURL(new Blob(['registerProcessor("clap",class extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage(i[0][0].slice());return true}})'], { type: 'text/javascript' }));
      function result(html) { $('clapResult').innerHTML = html; }
      function finish(ms) {
        clearInterval(timer); if (node) { node.port.onmessage = null; source.disconnect(); } URL.revokeObjectURL(url); measuring = false; $('clap').disabled = false; say({ a: 'clap', on: false });
        if (ms) { say({ a: 'measured', ms: ms }); result('<b>' + Math.round(ms) + ' ms</b>from your clap to hearing it on the TV.'); }
        else result('No clear answer. Turn the TV up, stand closer, and clap once a second.');
      }
      measuring = true; $('clap').disabled = true; say({ a: 'clap', on: true }); result('Quiet for a moment…');
      context.audioWorklet.addModule(url).then(function () {
        // The song needs a moment to stop before the claps count.
        setTimeout(function () {
          if (!stream || audio !== context) { finish(null); return; }
          node = new AudioWorkletNode(context, 'clap', { numberOfOutputs: 1 }); node.port.onmessage = function (e) { chunks.push(e.data); size += e.data.length; };
          source.connect(node); node.connect(context.destination); // it outputs silence; some browsers only run connected nodes
          result('Clap 5 times, about one a second.');
          timer = setInterval(function () {
            if (!stream || audio !== context) { finish(null); return; }
            var all = new Float32Array(size), at = 0; chunks.forEach(function (c) { all.set(c, at); at += c.length; });
            var found = window.CPClap.measure(all, context.sampleRate);
            if (found.claps >= 5 || size > context.sampleRate * 14) finish(found.ms); else if (found.claps) result('Clap 5 times, about one a second. (' + found.claps + ')');
          }, 400);
        }, 1200);
      }).catch(function () { finish(null); });
    }
    $('clap').onclick = function () { if (stream && !measuring) clapTest(); };
  }
  document.addEventListener('visibilitychange', stayAwake);
  if (party ? party.role === 'phone' : /^[A-Z0-9]{4}$/.test(room)) phone(); else tv();
}());
