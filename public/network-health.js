/* Optional diagnostics: append ?debug=latency on TV or phone. ES5 for TV browsers. */
(function () {
  window.CPNetworkHealth = function () {
    if (!/(?:\?|&)debug=latency(?:&|$)/.test(location.search)) return { enabled:false, attach: function () {}, receive: function () {}, control:function(){} };
    var socket = null, timer = null, path = 'WebSocket', rtt = null, frames = 0, last = performance.now(), worst = 0, began = last, fps = 0, clock = false, control = '';
    var panel = document.createElement('aside'), summary = document.createElement('div'), button = document.createElement('button'), digits = document.createElement('div');
    panel.setAttribute('aria-label', 'Connection diagnostics');
    panel.style.cssText = 'position:fixed;top:12px;right:12px;z-index:10000;max-width:min(340px,calc(100vw - 24px));padding:12px;background:#071725ed;color:#fff;border-radius:10px;font:13px/1.5 system-ui;pointer-events:none';
    button.type = 'button'; button.textContent = 'Compare Mac / TV delay'; button.style.cssText = 'display:block;margin-top:6px;padding:8px;background:#fff;color:#071725;border:0;border-radius:5px;font:inherit;pointer-events:auto';
    digits.style.cssText = 'font:24px monospace'; digits.hidden = true;
    button.onclick = function () { clock = !clock; digits.hidden = !clock; button.textContent = clock ? 'Hide comparison clock' : 'Compare Mac / TV delay'; };
    panel.appendChild(summary); panel.appendChild(button); panel.appendChild(digits); document.body.appendChild(panel);
    function ping() { if (socket && socket.readyState === 1) socket.send(JSON.stringify({ t: 'net:ping', at: performance.now() })); }
    function draw(now) {
      if (!document.hidden) { frames++; worst = Math.max(worst, now - last); }
      last = now;
      if (now - began >= 1000) {
        fps = Math.round(frames * 1000 / (now - began));
        summary.textContent = (rtt === null ? 'Measuring network…' : 'Network ' + rtt + ' ms round trip') + ' · ' + path + ' | Browser ' + fps + ' fps · longest frame ' + Math.round(worst) + ' ms' + (control ? ' | ' + control : '');
        frames = 0; worst = 0; began = now;
      }
      if (clock) digits.textContent = ('000000' + Math.floor(now % 1000000)).slice(-6) + ' ms';
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    return {
      enabled:true,
      control:function(value){control=value;},
      attach: function (ws) { socket = ws; clearInterval(timer); timer = setInterval(ping, 1000); ws.addEventListener('close', function () { if (socket === ws) clearInterval(timer); }); },
      receive: function (m) { if (m.t === 'net:route') path = m.path === 'database-relay' ? 'Database relay' : 'Direct server'; if (m.t === 'net:pong' && typeof m.at === 'number') rtt = Math.max(0, Math.round(performance.now() - m.at)); }
    };
  };
}());
