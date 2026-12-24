/*KARAOKE_CLAP_JS*/
/* Unlisted karaoke sound test. /karaoke-test is the TV; /karaoke-test?room=CODE is a phone.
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

  function connect(hello, onMessage, onState) {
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
    return { send: function (m) { if (ws.readyState === 1) ws.send(JSON.stringify(m)); } };
  }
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
    if (/^[\w-]{11}$/.test(text)) return text;
    var m = /(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/.exec(text);
    return m && /youtu\.?be/.test(text) ? m[1] : null;
  }
  function stayAwake() {
    if (!navigator.wakeLock || document.hidden) return;
    navigator.wakeLock.request('screen').catch(function () {});
  }

  function tv() {
    $('tv').hidden = false;
    var peers = {}, code = null, net, audio = null, yt = null, ytReady = null, songVolume = 70, playing = false, clapping = {}, last = '', pending = null, canPlay = false;
    $('tvDelay').hidden = !measure;
    function status(text) { $('tvStatus').textContent = text; }
    function singers() { return Object.keys(peers).filter(function (p) { return peers[p].element; }).length; }
    function refresh() { var n = singers(); status(n ? n + (n === 1 ? ' mic' : ' mics') + ' on' : 'Waiting for a phone'); }
    function drop(p) {
      var peer = peers[p]; if (!peer) return;
      delete peers[p]; delete clapping[p]; peer.pc.onconnectionstatechange = null; peer.pc.close();
      if (peer.element) { peer.element.srcObject = null; } if (peer.mix) { peer.mix.source.disconnect(); peer.mix.out.disconnect(); }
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
      var mix = peer.mix = { source: audio.createMediaStreamSource(peer.element.srcObject), voice: gain(1), dry: gain(0), echo: gain(0), reverb: gain(0), out: gain(1) };
      var delay = audio.createDelay(1), repeat = gain(0.35), soften = audio.createBiquadFilter(), hall = audio.createConvolver();
      delay.delayTime.value = 0.28; soften.type = 'lowpass'; soften.frequency.value = 4000; hall.buffer = reverbSound();
      mix.source.connect(mix.voice); mix.voice.connect(mix.dry); mix.dry.connect(mix.out);
      mix.voice.connect(mix.echo); mix.echo.connect(delay); delay.connect(soften); soften.connect(repeat); repeat.connect(delay); soften.connect(mix.out);
      mix.voice.connect(mix.reverb); mix.reverb.connect(hall); hall.connect(mix.out); mix.out.connect(audio.destination);
      return mix;
    }
    function tuner(peer) { // loads once per screen, on the first use of auto-tune
      var mix = mixer(peer); if (mix.tune || mix.loading) return; mix.loading = true;
      if (!tuneReady) { tuneReady = Promise.resolve().then(function () { return audio.audioWorklet.addModule(URL.createObjectURL(new Blob([$('tuneCode').textContent], { type: 'text/javascript' }))); }); }
      tuneReady.then(function () {
        mix.tune = new AudioWorkletNode(audio, 'cp-tune', { channelCount: 1, channelCountMode: 'explicit', outputChannelCount: [1] }); mix.loading = false; mixVoice(peer);
      }).catch(function () { mix.loading = false; tuneReady = null; peer.fx.tune = false; mixVoice(peer); say(peer, { a: 'note', text: 'This TV can\'t do auto-tune.' }); });
    }
    function mixVoice(peer) {
      if (!peer.element) return;
      var level = peer.voice / 100, fx = peer.fx, through = level > 1 || fx.tune;
      if (through || fx.echo || fx.reverb) mixer(peer);
      if (fx.tune && !peer.mix.tune) { tuner(peer); through = level > 1; }
      var mix = peer.mix, tuned = !!(mix && fx.tune && mix.tune);
      if (mix) {
        if (tuned !== !!mix.tuned) {
          mix.tuned = tuned; mix.source.disconnect(); mix.tune.disconnect();
          if (tuned) { mix.source.connect(mix.tune); mix.tune.connect(mix.voice); } else mix.source.connect(mix.voice);
        }
        mix.out.gain.value = level; mix.dry.gain.value = through ? 1 : 0; mix.echo.gain.value = fx.echo ? 0.45 : 0; mix.reverb.gain.value = fx.reverb ? 0.5 : 0;
      }
      peer.element.muted = !!through; peer.element.volume = through ? 0 : Math.min(1, level);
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
    function load(id) {
      if (!canPlay) { pending = id; tell('Press any key on the TV to turn on sound.'); return; }
      tell('Loading song…');
      loadYouTube().then(function () {
        if (yt) { yt.loadVideoById(id); return; }
        $('player').hidden = false; $('welcome').hidden = true;
        var mount = document.createElement('div'); $('player').appendChild(mount);
        var player = new window.YT.Player(mount, { videoId: id, width: '100%', height: '100%', playerVars: { autoplay: 1, playsinline: 1, rel: 0, origin: location.origin }, events: {
          onReady: function () { yt = player; yt.setVolume(songVolume); $('tvCode').textContent = 'Room ' + code; showPlaying(); yt.playVideo(); },
          onStateChange: function (e) { playing = e.data === 1 || e.data === 3; showPlaying(); if (e.data === 1) tell('Song playing'); else if (e.data === 2) tell(held ? 'Measuring delay…' : 'Song paused'); else if (e.data === 0) tell('Song finished'); },
          onError: function (e) { tell(e.data === 101 || e.data === 150 ? 'That video only plays on YouTube. Try another one.' : 'That video didn\'t play (YouTube error ' + e.data + '). Try another one.'); }
        } });
      }).catch(function () { tell('This screen couldn\'t reach YouTube.'); });
    }
    // Songs would bury the claps, so they stop while anyone measures.
    var held = false, tuneReady = null;
    function resume() { if (held && !Object.keys(clapping).length) { held = false; if (yt) yt.playVideo(); } }
    function toggle() { if (!yt) return; held = false; if (playing) yt.pauseVideo(); else yt.playVideo(); }
    function label(on) { return on ? '⏸ Pause' : '▶ Play'; }
    function showPlaying() {
      $('tvPause').hidden = !yt; $('tvPause').textContent = label(playing);
      Object.keys(peers).forEach(function (p) { say(peers[p], { a: 'playing', on: playing, text: label(playing) }); });
    }
    $('tvPause').onclick = toggle;
    document.addEventListener('keydown', function (e) { // space bar or a TV remote's play/pause key
      if (e.key === 'MediaPlayPause' || (e.key === ' ' && !/INPUT|BUTTON/.test(e.target.tagName))) { e.preventDefault(); toggle(); }
    });
    function command(p, m) {
      var peer = peers[p];
      if (m.a === 'load' && videoId(m.id)) load(m.id);
      else if (m.a === 'toggle') toggle();
      else if (m.a === 'voice' && m.v >= 0 && m.v <= 300) { peer.voice = m.v; mixVoice(peer); }
      else if (m.a === 'fx' && Object.prototype.hasOwnProperty.call(peer.fx, m.n)) { peer.fx[m.n] = m.on === true; mixVoice(peer); }
      else if (m.a === 'song' && m.v >= 0 && m.v <= 100) { songVolume = m.v; if (yt) yt.setVolume(m.v); }
      else if (m.a === 'clap') { if (m.on) { clapping[p] = 1; if (yt && playing) { held = true; yt.pauseVideo(); } } else { delete clapping[p]; resume(); } }
      else if (m.a === 'measured' && m.ms > 0 && m.ms < 1000) last = 'Clap to speaker <b>' + Math.round(m.ms) + ' ms</b>';
    }
    function offer(p, m) {
      drop(p); if (Object.keys(peers).length >= MAX_MICS) { net.send({ t: 'mic:signal', p: p, session: m.session, kind: 'answer', data: { full: MAX_MICS } }); return; }
      var peer = peers[p] = { pc: new RTCPeerConnection({ iceServers: [] }), ice: [], session: m.session, voice: 100, fx: { echo: false, reverb: false, tune: false }, prior: null, slow: 0 };
      function signal(kind, data) { if (peers[p] === peer) net.send({ t: 'mic:signal', p: p, session: peer.session, kind: kind, data: data }); }
      peer.pc.onicecandidate = function (e) { if (e.candidate) signal('ice', e.candidate.toJSON()); };
      peer.pc.onconnectionstatechange = function () { // a phone that vanished frees its place after a few seconds
        clearTimeout(peer.gone); if (peers[p] !== peer) return;
        if (/failed|closed/.test(peer.pc.connectionState)) drop(p);
        else if (peer.pc.connectionState === 'disconnected') peer.gone = setTimeout(function () { if (peers[p] === peer) drop(p); }, 5000);
      };
      peer.pc.ondatachannel = function (e) {
        peer.channel = e.channel;
        e.channel.onmessage = function (event) { var c; try { c = JSON.parse(event.data); } catch (err) { return; } if (c && peers[p] === peer) command(p, c); };
        e.channel.onopen = function () { if (peers[p] === peer && yt) showPlaying(); };
        e.channel.onclose = function () { if (peers[p] === peer) drop(p); };
      };
      peer.pc.ontrack = function (e) {
        // Hold as little sound as the network allows. Older browsers use the second name; others ignore both.
        try { e.receiver.jitterBufferTarget = 0; } catch (err) {} try { e.receiver.playoutDelayHint = 0; } catch (err) {}
        peer.receiver = e.receiver; peer.element = new Audio(); peer.element.autoplay = true; peer.element.srcObject = new MediaStream([e.track]);
        mixVoice(peer); peer.element.play().catch(function () { if (!canPlay) tell('Press any key on the TV to turn on sound.'); }); refresh();
      };
      applyRemote(peer, m).then(function () { return peer.pc.createAnswer(); }).then(function (a) { return peer.pc.setLocalDescription(lowDelay(a)); })
        .then(function () { signal('answer', { type: 'answer', sdp: peer.pc.localDescription.sdp }); }).catch(function () { if (peers[p] === peer) drop(p); });
    }
    // Browsers stay silent until someone clicks or presses a key, unless they already trust the site. One press anywhere does it.
    function soundOn() {
      if (canPlay || audio.state !== 'running') return;
      canPlay = true; $('sound').hidden = true; refresh(); if (yt) showPlaying();
      Object.keys(peers).forEach(function (p) { if (peers[p].element) peers[p].element.play().catch(function () {}); say(peers[p], { a: 'note', text: 'You\'re on the TV. Sing!' }); });
      if (pending) { var id = pending; pending = null; load(id); }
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
          var q = qrcode(0, 'L'); q.addData(location.origin + '/karaoke-test?room=' + code + (measure ? '&measure=1' : '')); q.make();
          $('qr').src = q.createDataURL(8, 0); $('code').textContent = code; refresh();
        } else if (m.t === 'mic:signal') {
          if (m.kind === 'offer') offer(m.p, m);
          else if (peers[m.p] && peers[m.p].session === m.session) applyRemote(peers[m.p], m).catch(function () {});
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
    $('songForm').onsubmit = function (e) { e.preventDefault(); var id = videoId($('tvSong').value); if (id) load(id); else status('That isn\'t a YouTube link.'); };
    setInterval(function () {
      Object.keys(peers).forEach(function (p) {
        var peer = peers[p]; if (!peer.receiver) return;
        peer.pc.getStats().then(function (report) {
          var rtt = null, now = null;
          report.forEach(function (s) {
            if (s.type === 'candidate-pair' && s.nominated && s.currentRoundTripTime !== undefined) rtt = s.currentRoundTripTime * 1000;
            if (s.type === 'inbound-rtp' && s.kind === 'audio') now = s;
          });
          if (now && peer.prior && now.jitterBufferEmittedCount > peer.prior.jitterBufferEmittedCount) {
            var buffer = (now.jitterBufferDelay - peer.prior.jitterBufferDelay) / (now.jitterBufferEmittedCount - peer.prior.jitterBufferEmittedCount) * 1000;
            var gaps = (now.concealedSamples - peer.prior.concealedSamples) / Math.max(1, now.totalSamplesReceived - peer.prior.totalSamplesReceived) * 100;
            peer.stats = { buffer: buffer, gaps: gaps, rtt: rtt };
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
    var stream = null, audio = null, meter = null, peer = null, pid = null, wanted = null, joined = false, measuring = false, starting = false, retry = null;
    try { pid = sessionStorage.getItem('karaokePid:' + room); } catch (e) {}
    function status(text) { $('phoneStatus').textContent = text; }
    function say(m) { if (!peer || !peer.channel || peer.channel.readyState !== 'open') return false; peer.channel.send(JSON.stringify(m)); return true; }
    var net = connect(function () { return { t: 'join', room: room, name: 'Singer', pid: pid || undefined }; }, function (m) {
      if (m.t === 'joined') { pid = m.pid; joined = true; try { sessionStorage.setItem('karaokePid:' + room, pid); } catch (e) {} if (stream && !peer) call(); }
      else if (m.t === 'error') status('This code has expired. Scan the TV again.');
      else if (m.t === 'mic:signal' && peer && m.session === peer.session && m.data.full) micOff('All ' + m.data.full + ' mics are taken. Try again when someone stops.');
      else if (m.t === 'mic:signal' && peer && m.session === peer.session) applyRemote(peer, m).catch(function () {});
    }, function () { joined = false; });
    function hangUp() { clearTimeout(retry); var old = peer; peer = null; if (old) { old.pc.onconnectionstatechange = null; clearTimeout(old.timer); old.pc.close(); } $('controls').hidden = true; $('playPause').hidden = true; }
    function again(text) { hangUp(); status(text); retry = setTimeout(function () { if (stream && !peer) call(); }, 4000); }
    function call() {
      if (!joined || !stream) return;
      hangUp(); status('Connecting to the TV…');
      var mine = peer = { pc: new RTCPeerConnection({ iceServers: [] }), ice: [], session: Date.now().toString(36) + Math.random().toString(36).slice(2, 12).padEnd(8, '0') };
      function signal(kind, data) { if (peer === mine) net.send({ t: 'mic:signal', session: mine.session, kind: kind, data: data }); }
      mine.channel = mine.pc.createDataChannel('karaoke');
      mine.channel.onopen = function () {
        if (peer !== mine) return; clearTimeout(mine.timer); $('controls').hidden = false; status('You\'re on the TV. Sing!');
        say({ a: 'voice', v: Number($('voiceVol').value) }); say({ a: 'song', v: Number($('songVol').value) }); fxButtons.forEach(sendFx);
        if (wanted) { say({ a: 'load', id: wanted }); wanted = null; }
      };
      mine.channel.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (err) { return; } if (m.a === 'note' && !measuring) status(m.text); if (m.a === 'reset' && !measuring) { call(); return; } if (m.a === 'playing') { $('playPause').hidden = false; $('playPause').textContent = m.text; } };
      mine.channel.onclose = function () { if (peer === mine) again('Lost the TV. Reconnecting…'); };
      mine.pc.onicecandidate = function (e) { if (e.candidate) signal('ice', e.candidate.toJSON()); };
      mine.pc.onconnectionstatechange = function () { if (peer === mine && mine.pc.connectionState === 'failed') again('Can\'t reach the TV. Put this phone on the same Wi-Fi.'); };
      mine.timer = setTimeout(function () { if (peer === mine) again('Can\'t reach the TV. Put this phone on the same Wi-Fi.'); }, 12000);
      mine.pc.addTransceiver(stream.getAudioTracks()[0], { direction: 'sendonly', streams: [stream] });
      mine.pc.createOffer().then(function (o) { return mine.pc.setLocalDescription(lowDelay(o)); }).then(function () { signal('offer', { type: 'offer', sdp: mine.pc.localDescription.sdp }); })
        .catch(function () { if (peer === mine) again('Couldn\'t start the mic. Trying again…'); });
    }
    function micOff(text) {
      if (stream) stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); });
      stream = null; meter = null; hangUp(); if (audio) { audio.close(); audio = null; }
      $('mic').className = 'go'; $('mic').textContent = '🎤 Turn on mic'; $('level').firstElementChild.style.transform = 'scaleX(0)'; status(text || 'Mic is off.');
    }
    function micOn() {
      if (starting) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { status('This browser can\'t use the mic. Open the link in Safari or Chrome.'); return; }
      starting = true;
      audio = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); audio.resume(); stayAwake();
      // The phone's call clean-up is off: it treats singing and music as noise, and it adds delay.
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1, latency: { ideal: 0 } } }).then(function (s) {
        stream = s; starting = false; var track = s.getAudioTracks()[0]; try { track.contentHint = 'music'; } catch (e) {}
        track.onended = function () { micOff('The phone stopped the mic. Turn it on again.'); };
        meter = audio.createAnalyser(); meter.fftSize = 1024; audio.createMediaStreamSource(s).connect(meter);
        $('mic').className = 'go live'; $('mic').textContent = '🎤 Mic is on'; draw(); call();
      }).catch(function (e) {
        starting = false; micOff(e && e.name === 'NotAllowedError' ? 'Allow the microphone for this site, then tap again.' : 'Couldn\'t open the mic. Close other apps using it.');
      });
    }
    function draw() {
      if (!meter) return; var data = new Float32Array(meter.fftSize), top = 0; meter.getFloatTimeDomainData(data);
      for (var i = 0; i < data.length; i++) top = Math.max(top, Math.abs(data[i]));
      $('level').firstElementChild.style.transform = 'scaleX(' + Math.min(1, Math.sqrt(top)) + ')'; requestAnimationFrame(draw);
    }
    // Ask for the mic straight away, so allowing it is a singer's only tap.
    document.addEventListener('pointerdown', function () { if (audio && audio.state === 'suspended') audio.resume(); }, true);
    $('clap').hidden = !measure; micOn();
    window.addEventListener('pagehide', function () { if (stream) micOff('Mic is off.'); });
    $('mic').onclick = function () { if (stream) micOff(); else micOn(); };
    $('phoneSongForm').onsubmit = function (e) {
      e.preventDefault(); var id = videoId($('phoneSong').value);
      if (!id) { // in-app search would need a Google API key, so words open YouTube's own search
        var words = $('phoneSong').value.trim(); if (!words) return;
        window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent(words + ' karaoke'), '_blank', 'noopener');
        status('Pick a video, tap Share, copy the link, then paste it here.'); $('phoneSong').value = ''; return;
      }
      $('phoneSong').blur(); if (!say({ a: 'load', id: id })) wanted = id;
    };
    var fxButtons = [].slice.call(document.querySelectorAll('[data-fx]'));
    function sendFx(b) { say({ a: 'fx', n: b.dataset.fx, on: b.getAttribute('aria-pressed') === 'true' }); }
    fxButtons.forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); sendFx(b); }; });
    $('playPause').onclick = function () { say({ a: 'toggle' }); };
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
  if (/^[A-Z0-9]{4}$/.test(room)) phone(); else tv();
}());
