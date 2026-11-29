/* Kartys Play Labs: safe, pretend simulators made for this site.
   Part pictures come from the open-source wokwi-elements library (MIT licence),
   served from this site. The behaviour is our own simple JavaScript:
   these labs SHOW what the code would do; they do not compile real code. */
(function () {
  "use strict";
  var KRL = window.KRL = window.KRL || {};
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var wokwiPromise = null;
  KRL.loadWokwi = function () {
    if (window.customElements && customElements.get("wokwi-led")) return Promise.resolve(true);
    if (!wokwiPromise) wokwiPromise = new Promise(function (res) {
      var s = document.createElement("script");
      s.src = "vendor/wokwi-elements/wokwi-elements.bundle.min.js";
      s.onload = function () { res(!!(window.customElements && customElements.get("wokwi-led"))); };
      s.onerror = function () { res(false); };
      document.head.appendChild(s);
    });
    return wokwiPromise;
  };

  /* Tiny beep using the browser's own sound engine (no files, no internet). Off by default. */
  var audioCtx = null;
  function beep(ms) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 880; g.gain.value = 0.05; o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + (ms || 120) / 1000);
    } catch (e) { /* sound is optional */ }
  }

  function codeBox(lines) {
    return '<pre class="code" aria-label="Code">' + lines.map(function (l, i) {
      return '<span data-line="' + i + '" style="display:block;border-radius:6px;padding:0 4px">' + (esc(l) || " ") + "</span>";
    }).join("") + "</pre>";
  }
  function highlight(root, i) {
    root.querySelectorAll("[data-line]").forEach(function (s) {
      var on = Number(s.getAttribute("data-line")) === i;
      s.style.background = on ? "#facc15" : "transparent"; s.style.color = on ? "#14213d" : "";
    });
  }
  function timerSet() {
    var ids = [];
    return { add: function (id) { ids.push(id); return id; }, clear: function () { ids.forEach(clearTimeout); ids.length = 0; } };
  }

  /* ---------- 1. Robot Path (arrow coding) ---------- */
  var PATH_LEVELS = [
    { size: 4, start: [0, 0], star: [0, 3], walls: [] },
    { size: 4, start: [0, 0], star: [3, 3], walls: [[0, 2], [1, 2]] },
    { size: 5, start: [4, 0], star: [0, 4], walls: [[3, 1], [2, 1], [2, 3], [1, 3]] },
    { size: 5, start: [0, 0], star: [4, 4], walls: [[0, 1], [1, 1], [3, 0], [3, 1], [3, 2], [1, 3], [2, 3]] },
    { size: 6, start: [5, 0], star: [0, 5], walls: [[4, 0], [4, 1], [4, 2], [2, 1], [2, 2], [2, 3], [2, 4], [0, 3], [4, 4], [5, 4], [3, 5]] }
  ];
  function mountRobotPath(root) {
    var level = 0, prog = [], running = false, t = timerSet();
    var DIRS = { "⬆️": [-1, 0], "⬇️": [1, 0], "⬅️": [0, -1], "➡️": [0, 1] };
    root.innerHTML =
      '<div class="row" style="justify-content:space-between"><h3 id="pp-title" style="margin:0"></h3><span class="pill" id="pp-count"></span></div>' +
      '<div class="pgrid" id="pp-grid" aria-label="Robot grid"></div>' +
      '<p class="msg" id="pp-msg" aria-live="polite"></p>' +
      '<div class="program" id="pp-prog" aria-label="Your program"></div>' +
      '<div class="arrowpad">' + Object.keys(DIRS).map(function (k) { return '<button class="btn btn-ghost" data-d="' + k + '" aria-label="Add move ' + k + '">' + k + "</button>"; }).join("") + "</div>" +
      '<div class="row" style="margin-top:10px"><button class="btn btn-green" id="pp-go">▶ Go!</button><button class="btn btn-ghost" id="pp-undo">⌫ Undo</button><button class="btn btn-ghost" id="pp-clear">🗑 Clear</button><button class="btn btn-blue" id="pp-next" hidden>Next level ➜</button></div>';
    var q = function (s) { return root.querySelector(s); };
    function isWall(L, r, c) { return r < 0 || c < 0 || r >= L.size || c >= L.size || L.walls.some(function (w) { return w[0] === r && w[1] === c; }); }
    function draw(pos) {
      var L = PATH_LEVELS[level], g = q("#pp-grid");
      g.style.gridTemplateColumns = "repeat(" + L.size + ",1fr)"; g.innerHTML = "";
      for (var r = 0; r < L.size; r++) for (var c = 0; c < L.size; c++) {
        var d = document.createElement("div");
        if (isWall(L, r, c)) { d.className = "wall"; d.textContent = "🧱"; }
        else if (L.star[0] === r && L.star[1] === c) { d.className = "star"; d.textContent = "⭐"; }
        if (pos[0] === r && pos[1] === c) d.textContent = "🤖";
        g.appendChild(d);
      }
      q("#pp-title").textContent = "Level " + (level + 1) + " of " + PATH_LEVELS.length;
    }
    function drawProg(active) {
      q("#pp-prog").innerHTML = prog.length ? prog.map(function (p, i) { return '<span class="' + (i === active ? "active" : "") + '">' + p + "</span>"; }).join("") : '<em style="color:#64748b;padding:8px">Tap the arrows to add moves</em>';
      q("#pp-count").textContent = prog.length + " moves";
    }
    function msg(t2, cls) { var m = q("#pp-msg"); m.textContent = t2; m.className = "msg " + (cls || ""); }
    function reset() { t.clear(); running = false; prog = []; draw(PATH_LEVELS[level].start); drawProg(-1); msg("Help the robot 🤖 reach the star ⭐. Tap arrows, then press Go!"); q("#pp-next").hidden = true; }
    function go() {
      if (running || !prog.length) { if (!prog.length) msg("First tap some arrows to make a plan.", "bad"); return; }
      running = true; var L = PATH_LEVELS[level], pos = L.start.slice(), i = 0;
      (function stepFn() {
        if (i >= prog.length) {
          running = false;
          if (pos[0] === L.star[0] && pos[1] === L.star[1]) return;
          msg("Not there yet! Add more moves and try again.", "bad"); draw(L.start); return;
        }
        var d = DIRS[prog[i]], nr = pos[0] + d[0], nc = pos[1] + d[1]; drawProg(i);
        if (isWall(L, nr, nc)) { running = false; msg("Oops! Bump! Move " + (i + 1) + " hits a wall. Fix it and try again.", "bad"); return; }
        pos = [nr, nc]; draw(pos); i++;
        if (pos[0] === L.star[0] && pos[1] === L.star[1]) {
          running = false; drawProg(-1);
          msg(level < PATH_LEVELS.length - 1 ? "⭐ You did it! Well done, coder!" : "🏆 All levels done! You are a super coder!", "good");
          q("#pp-next").hidden = level >= PATH_LEVELS.length - 1; return;
        }
        t.add(setTimeout(stepFn, 450));
      })();
    }
    root.querySelectorAll("[data-d]").forEach(function (b) { b.addEventListener("click", function () { if (running || prog.length >= 24) return; prog.push(b.getAttribute("data-d")); drawProg(-1); }); });
    q("#pp-go").addEventListener("click", go);
    q("#pp-undo").addEventListener("click", function () { if (!running) { prog.pop(); drawProg(-1); } });
    q("#pp-clear").addEventListener("click", function () { if (!running) reset(); });
    q("#pp-next").addEventListener("click", function () { level++; reset(); });
    reset();
    return function () { t.clear(); };
  }

  /* ---------- 2. Drone Sky (safe flight planning) ---------- */
  var DRONE_LEVELS = [
    { w: 6, h: 5, pad: [4, 0], flag: [0, 5], trees: [[2, 2], [3, 2]], people: [[0, 2]] },
    { w: 7, h: 5, pad: [4, 0], flag: [0, 6], trees: [[1, 0], [3, 6]], people: [[4, 3], [0, 3]] },
    { w: 7, h: 6, pad: [5, 3], flag: [0, 0], trees: [[1, 2], [3, 3], [4, 5]], people: [[4, 0], [0, 4], [2, 6]] }
  ];
  function mountDrone(root) {
    var level = 0, plan = [], running = false, t = timerSet();
    var CMDS = { "⤴️ Take off": "up", "⬆️": [-1, 0], "⬇️": [1, 0], "⬅️": [0, -1], "➡️": [0, 1], "⤵️ Land": "land" };
    root.innerHTML =
      '<div class="row" style="justify-content:space-between"><h3 id="dr-title" style="margin:0"></h3><span class="pill" id="dr-count"></span></div>' +
      '<canvas id="drone-canvas" width="560" height="400" role="img" aria-label="Drone map with take-off pad, flag, trees and people"></canvas>' +
      '<p class="msg" id="dr-msg" aria-live="polite"></p>' +
      '<div class="program" id="dr-plan" aria-label="Your flight plan"></div>' +
      '<div class="arrowpad" style="grid-template-columns:repeat(3,1fr)">' + Object.keys(CMDS).map(function (k) { return '<button class="btn btn-ghost" data-c="' + k + '">' + k + "</button>"; }).join("") + "</div>" +
      '<div class="row" style="margin-top:10px"><button class="btn btn-green" id="dr-go">▶ Fly my plan</button><button class="btn btn-ghost" id="dr-undo">⌫ Undo</button><button class="btn btn-ghost" id="dr-clear">🗑 Clear</button><button class="btn btn-blue" id="dr-next" hidden>Next mission ➜</button></div>' +
      '<p class="pretend">The red circles are safety zones around people. A good pilot never flies there.</p>';
    var q = function (s) { return root.querySelector(s); };
    var cv = q("#drone-canvas"), ctx = cv.getContext("2d");
    function L() { return DRONE_LEVELS[level]; }
    function near(r, c) { return L().people.some(function (p) { return Math.abs(p[0] - r) <= 1 && Math.abs(p[1] - c) <= 1; }); }
    function isTree(r, c) { return L().trees.some(function (p) { return p[0] === r && p[1] === c; }); }
    function draw(pos, flying) {
      var lv = L(), cw = cv.width / lv.w, ch = cv.height / lv.h;
      ctx.fillStyle = "#bbf7d0"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = "rgba(21,128,61,.25)";
      for (var r = 0; r < lv.h; r++) for (var c = 0; c < lv.w; c++) ctx.strokeRect(c * cw, r * ch, cw, ch);
      lv.people.forEach(function (p) {
        ctx.fillStyle = "rgba(220,38,38,.18)"; ctx.strokeStyle = "rgba(220,38,38,.7)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p[1] * cw + cw / 2, p[0] * ch + ch / 2, Math.min(cw, ch) * 1.45, 0, 7); ctx.fill(); ctx.stroke();
      });
      ctx.font = Math.floor(Math.min(cw, ch) * 0.6) + "px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      function put(e, p) { ctx.fillText(e, p[1] * cw + cw / 2, p[0] * ch + ch / 2); }
      lv.trees.forEach(function (p) { put("🌳", p); });
      lv.people.forEach(function (p) { put("🧍", p); });
      ctx.fillStyle = "#94a3b8"; ctx.fillRect(lv.pad[1] * cw + 6, lv.pad[0] * ch + 6, cw - 12, ch - 12);
      ctx.fillStyle = "#14213d"; put("H", lv.pad); put("🏁", lv.flag);
      if (flying) { ctx.save(); ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 10; }
      put("🚁", pos); if (flying) ctx.restore();
      q("#dr-title").textContent = "Mission " + (level + 1) + " of " + DRONE_LEVELS.length;
    }
    function drawPlan(a) {
      q("#dr-plan").innerHTML = plan.length ? plan.map(function (p, i) { return '<span class="' + (i === a ? "active" : "") + '" style="width:auto;padding:0 8px">' + p.split(" ")[0] + "</span>"; }).join("") : '<em style="color:#64748b;padding:8px">Plan: Take off, arrows, then Land on the 🏁</em>';
      q("#dr-count").textContent = plan.length + " steps";
    }
    function msg(t2, cls) { var m = q("#dr-msg"); m.textContent = t2; m.className = "msg " + (cls || ""); }
    function reset() { t.clear(); running = false; plan = []; draw(L().pad, false); drawPlan(-1); q("#dr-next").hidden = true; msg("Fly from H to the flag 🏁. Avoid trees 🌳 and keep away from people 🧍."); }
    function fly() {
      if (running) return; if (!plan.length) { msg("Make a plan first.", "bad"); return; }
      running = true; var pos = L().pad.slice(), air = false, i = 0;
      (function stepFn() {
        if (i >= plan.length) { running = false; msg(air ? "The drone is still flying! Always finish with ⤵️ Land." : "Plan finished, but the drone is not at the flag. Try again.", "bad"); return; }
        var cmd = CMDS[plan[i]]; drawPlan(i);
        if (cmd === "up") { if (air) { running = false; msg("Already flying! Take off only once.", "bad"); return; } air = true; }
        else if (cmd === "land") {
          if (!air) { running = false; msg("Take off first before landing.", "bad"); return; }
          air = false; draw(pos, false); running = false;
          if (pos[0] === L().flag[0] && pos[1] === L().flag[1]) {
            msg(level < DRONE_LEVELS.length - 1 ? "🏁 Safe landing! Mission complete, pilot!" : "🏆 All missions done safely! Great pilot!", "good");
            q("#dr-next").hidden = level >= DRONE_LEVELS.length - 1;
          } else msg("Landed, but not on the flag. Fix your plan.", "bad");
          return;
        } else {
          if (!air) { running = false; msg("The drone is on the ground. Start with ⤴️ Take off.", "bad"); return; }
          var nr = pos[0] + cmd[0], nc = pos[1] + cmd[1];
          if (nr < 0 || nc < 0 || nr >= L().h || nc >= L().w) { running = false; msg("Stop! That goes off the map. Keep the drone where you can see it.", "bad"); return; }
          if (isTree(nr, nc)) { running = false; msg("Stop! A tree is in the way. Fly around it.", "bad"); return; }
          if (near(nr, nc)) { pos = [nr, nc]; draw(pos, true); running = false; msg("🛑 Stop! Never fly near people. Change your path.", "bad"); return; }
          pos = [nr, nc];
        }
        draw(pos, air); i++; t.add(setTimeout(stepFn, 500));
      })();
    }
    root.querySelectorAll("[data-c]").forEach(function (b) { b.addEventListener("click", function () { if (!running && plan.length < 24) { plan.push(b.getAttribute("data-c")); drawPlan(-1); } }); });
    q("#dr-go").addEventListener("click", fly);
    q("#dr-undo").addEventListener("click", function () { if (!running) { plan.pop(); drawPlan(-1); } });
    q("#dr-clear").addEventListener("click", function () { if (!running) reset(); });
    q("#dr-next").addEventListener("click", function () { level++; reset(); });
    reset();
    return function () { t.clear(); };
  }

  /* ---------- 3. Arduino and Pico labs (wokwi-elements pictures) ---------- */
  function needsWokwi(root, build) {
    root.innerHTML = '<p class="msg">Loading the parts… 🔧</p>';
    var destroy = null, gone = false;
    KRL.loadWokwi().then(function (ok) {
      if (gone) return;
      if (!ok) { root.innerHTML = '<div class="box warn"><p>Sorry, this browser could not show the parts. Please update the browser, or try on another phone or computer.</p></div>'; return; }
      destroy = build(root);
    });
    return function () { gone = true; if (destroy) destroy(); };
  }

  function mountButtonLed(root) {
    return needsWokwi(root, function (r) {
      r.innerHTML =
        '<div class="lab-stage"><wokwi-pushbutton color="green" id="bl-btn" aria-label="Push button"></wokwi-pushbutton><span style="font-size:32px">➜</span><wokwi-led color="red" id="bl-led" label="LED"></wokwi-led></div>' +
        '<div class="row lab-controls" style="justify-content:center"><button class="btn btn-yellow" id="bl-toggle" style="min-width:220px">💡 Tap to switch ON</button></div>' +
        '<p class="msg" id="bl-msg">The LED is OFF. The circuit loop is open.</p>' +
        '<p class="pretend">Tip: you can also press and hold the small green button picture.</p>' +
        codeBox(["void loop() {", "  if (digitalRead(2) == LOW) {   // button pressed", "    digitalWrite(13, HIGH);       // LED on", "  } else {", "    digitalWrite(13, LOW);        // LED off", "  }", "}"]);
      var led = r.querySelector("#bl-led"), tog = r.querySelector("#bl-toggle"), m = r.querySelector("#bl-msg"), on = false;
      function set(v) { on = v; led.value = v; tog.textContent = v ? "🌑 Tap to switch OFF" : "💡 Tap to switch ON"; m.textContent = v ? "The LED is ON! The circuit loop is closed." : "The LED is OFF. The circuit loop is open."; highlight(r, v ? 2 : 4); }
      tog.addEventListener("click", function () { set(!on); });
      var pb = r.querySelector("#bl-btn");
      pb.addEventListener("button-press", function () { set(true); });
      pb.addEventListener("button-release", function () { set(false); });
      set(false);
      return null;
    });
  }

  function mountBlink(root) {
    return needsWokwi(root, function (r) {
      var t = timerSet(), running = false, ms = 1000, on = false;
      var lines = function () { return ["void setup() {", "  pinMode(13, OUTPUT);", "}", "", "void loop() {", "  digitalWrite(13, HIGH);   // LED on", "  delay(" + ms + ");", "  digitalWrite(13, LOW);    // LED off", "  delay(" + ms + ");", "}"]; };
      r.innerHTML =
        '<div class="lab-stage"><wokwi-arduino-uno id="bk-uno" style="width:min(100%,320px)"></wokwi-arduino-uno><wokwi-led color="yellow" id="bk-led" label="Pin 13"></wokwi-led></div>' +
        '<div class="lab-controls"><label for="bk-ms">⏱ Wait time: <span id="bk-val">1000</span> milliseconds (<span id="bk-sec">1</span> second)</label><input type="range" id="bk-ms" min="100" max="2000" step="100" value="1000"></div>' +
        '<div class="row"><button class="btn btn-green" id="bk-start">▶ Start</button><button class="btn btn-red" id="bk-stop" disabled>■ Stop</button></div>' +
        '<div id="bk-code"></div><p class="pretend">Pretend simulator: it shows what this code does. It does not compile real code.</p>';
      var uno = r.querySelector("#bk-uno"), led = r.querySelector("#bk-led"), codeEl = r.querySelector("#bk-code");
      uno.ledPower = true;
      function renderCode() { codeEl.innerHTML = codeBox(lines()); }
      function set(v) { on = v; led.value = v; uno.led13 = v; highlight(codeEl, v ? 5 : 7); }
      function tick() { if (!running) return; set(!on); t.add(setTimeout(function () { highlight(codeEl, on ? 6 : 8); t.add(setTimeout(tick, Math.max(0, ms - 60))); }, 60)); }
      r.querySelector("#bk-ms").addEventListener("input", function (e) { ms = Number(e.target.value); r.querySelector("#bk-val").textContent = ms; r.querySelector("#bk-sec").textContent = (ms / 1000).toString(); renderCode(); });
      r.querySelector("#bk-start").addEventListener("click", function () { if (running) return; running = true; this.disabled = true; r.querySelector("#bk-stop").disabled = false; tick(); });
      r.querySelector("#bk-stop").addEventListener("click", function () { running = false; t.clear(); set(false); this.disabled = true; r.querySelector("#bk-start").disabled = false; });
      renderCode(); set(false);
      return function () { running = false; t.clear(); };
    });
  }

  function mountTraffic(root) {
    return needsWokwi(root, function (r) {
      var t = timerSet(), running = false;
      var seq = [["green", "GO! 🟢", 3000, 1], ["yellow", "GET READY 🟡", 1200, 3], ["red", "STOP! 🔴", 3000, 5]];
      r.innerHTML =
        '<div class="lab-stage" style="flex-direction:column;gap:6px;background:#1e293b"><wokwi-led color="red" id="tl-red"></wokwi-led><wokwi-led color="yellow" id="tl-yellow"></wokwi-led><wokwi-led color="green" id="tl-green"></wokwi-led></div>' +
        '<p class="msg" id="tl-msg">Press Start.</p>' +
        '<div class="row" style="justify-content:center"><button class="btn btn-green" id="tl-start">▶ Start</button><button class="btn btn-red" id="tl-stop" disabled>■ Stop</button></div>' +
        codeBox(["void loop() {", "  light(GREEN);  delay(3000);", "  light(YELLOW); delay(1200);", "  light(RED);    delay(3000);", "}"]);
      var leds = { red: r.querySelector("#tl-red"), yellow: r.querySelector("#tl-yellow"), green: r.querySelector("#tl-green") };
      function show(i) { Object.keys(leds).forEach(function (k) { leds[k].value = false; }); if (i < 0) { r.querySelector("#tl-msg").textContent = "Stopped."; highlight(r, -1); return; } var s = seq[i]; leds[s[0]].value = true; r.querySelector("#tl-msg").textContent = s[1]; highlight(r, i + 1); }
      function run(i) { if (!running) return; show(i); t.add(setTimeout(function () { run((i + 1) % seq.length); }, seq[i][2])); }
      r.querySelector("#tl-start").addEventListener("click", function () { if (running) return; running = true; this.disabled = true; r.querySelector("#tl-stop").disabled = false; run(0); });
      r.querySelector("#tl-stop").addEventListener("click", function () { running = false; t.clear(); show(-1); this.disabled = true; r.querySelector("#tl-start").disabled = false; });
      return function () { running = false; t.clear(); };
    });
  }

  function mountServo(root) {
    return needsWokwi(root, function (r) {
      r.innerHTML =
        '<div class="lab-stage"><wokwi-potentiometer id="sv-pot"></wokwi-potentiometer><span style="font-size:32px">➜</span><wokwi-servo id="sv-servo"></wokwi-servo></div>' +
        '<div class="lab-controls"><label for="sv-range">🎛 Turn the knob: reading <span id="sv-read">0</span> → angle <span id="sv-ang">0</span>°</label><input type="range" id="sv-range" min="0" max="1023" value="0"></div>' +
        codeBox(["int knob = analogRead(A0);              // 0 to 1023", "int angle = map(knob, 0, 1023, 0, 180);", "arm.write(angle);                       // move the servo"]) +
        '<p class="pretend">You can drag the slider, or drag the knob picture.</p>';
      var pot = r.querySelector("#sv-pot"), servo = r.querySelector("#sv-servo"), rng = r.querySelector("#sv-range");
      function set(v) { v = Math.max(0, Math.min(1023, Math.round(v))); var a = Math.round(v * 180 / 1023); pot.value = v; servo.angle = a; rng.value = v; r.querySelector("#sv-read").textContent = v; r.querySelector("#sv-ang").textContent = a; }
      rng.addEventListener("input", function () { set(Number(rng.value)); });
      pot.addEventListener("input", function (e) { set(Number(e.detail != null ? e.detail : pot.value)); });
      set(0);
      return null;
    });
  }

  function mountDistance(root) {
    return needsWokwi(root, function (r) {
      var sound = false;
      r.innerHTML =
        '<div class="lab-stage"><wokwi-hc-sr04></wokwi-hc-sr04><div id="ds-gap" style="height:12px;background:repeating-linear-gradient(90deg,#94a3b8 0 8px,transparent 8px 14px);transition:width .1s"></div><div aria-hidden="true" style="font-size:48px">🧱</div><wokwi-led color="red" id="ds-led" label="Alarm"></wokwi-led><wokwi-buzzer id="ds-buz"></wokwi-buzzer></div>' +
        '<div class="lab-controls"><label for="ds-range">📏 Wall distance: <span id="ds-cm">100</span> cm</label><input type="range" id="ds-range" min="2" max="200" value="100"></div>' +
        '<p class="msg" id="ds-msg"></p>' +
        '<div class="row"><label style="display:flex;gap:8px;align-items:center;font-weight:800;min-height:44px"><input type="checkbox" id="ds-sound" style="width:26px;height:26px"> Play a soft beep</label></div>' +
        codeBox(["long cm = readDistance();     // ultrasonic sensor", "if (cm < 20) {", "  digitalWrite(LED, HIGH);    // too close!", "  tone(BUZZER, 880);", "} else {", "  digitalWrite(LED, LOW);", "  noTone(BUZZER);", "}"]);
      var led = r.querySelector("#ds-led"), buz = r.querySelector("#ds-buz"), rng = r.querySelector("#ds-range"), last = false;
      function set(cm) {
        r.querySelector("#ds-cm").textContent = cm; r.querySelector("#ds-gap").style.width = Math.max(4, cm / 2) + "px";
        var close = cm < 20; led.value = close; buz.hasSignal = close;
        r.querySelector("#ds-msg").textContent = close ? "⚠️ Too close! Alarm ON." : "All clear. Safe distance.";
        r.querySelector("#ds-msg").className = "msg " + (close ? "bad" : "good");
        highlight(r, close ? 2 : 5);
        if (close && !last && sound) beep(150); last = close;
      }
      rng.addEventListener("input", function () { set(Number(rng.value)); });
      r.querySelector("#ds-sound").addEventListener("change", function (e) { sound = e.target.checked; });
      set(100);
      return null;
    });
  }

  function mountPico(root) {
    return needsWokwi(root, function (r) {
      var t = timerSet(), running = false, on = false;
      r.innerHTML =
        '<div class="lab-stage"><div style="background:#15803d;color:#fff;border-radius:12px;padding:18px 22px;font-weight:900;text-align:center;min-width:150px">Raspberry Pi Pico<br><small style="font-weight:600">(drawing)</small></div><span style="font-size:32px">➜</span><wokwi-led color="green" id="pc-led" label="LED"></wokwi-led></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn btn-green" id="pc-start">▶ Start</button><button class="btn btn-red" id="pc-stop" disabled>■ Stop</button></div>' +
        codeBox(["from picozero import pico_led", "from time import sleep", "", "while True:", "    pico_led.on()", "    sleep(1)", "    pico_led.off()", "    sleep(1)"]) +
        '<p class="pretend">Pretend simulator: it shows what this Python code does. It does not run real Python.</p>';
      var led = r.querySelector("#pc-led");
      function tick() { if (!running) return; on = !on; led.value = on; highlight(r, on ? 4 : 6); t.add(setTimeout(function () { highlight(r, on ? 5 : 7); t.add(setTimeout(tick, 900)); }, 100)); }
      r.querySelector("#pc-start").addEventListener("click", function () { if (running) return; running = true; this.disabled = true; r.querySelector("#pc-stop").disabled = false; tick(); });
      r.querySelector("#pc-stop").addEventListener("click", function () { running = false; t.clear(); on = false; led.value = false; highlight(r, -1); this.disabled = true; r.querySelector("#pc-start").disabled = false; });
      return function () { running = false; t.clear(); };
    });
  }

  KRL.labs = {
    "robot-path": { title: "Robot Path: code with arrows", emoji: "🧭", track: "robotics", band: "b1", mount: mountRobotPath,
      how: ["Look at the grid. Find the robot 🤖 and the star ⭐.", "Tap the arrows to plan each move, one box at a time.", "Press ▶ Go! and watch.", "If it bumps a wall, press Undo or Clear and try again."] },
    "drone": { title: "Drone Sky: plan a safe flight", emoji: "🚁", track: "drone", band: "b1", mount: mountDrone,
      how: ["Start with ⤴️ Take off.", "Add arrows to fly to the flag 🏁. Go around trees 🌳.", "Never go into the red circles near people 🧍.", "Finish with ⤵️ Land on the flag, then press ▶ Fly my plan."] },
    "button-led": { title: "Light Lab: button and LED", emoji: "💡", track: "arduino", band: "b1", mount: mountButtonLed,
      how: ["Tap the big yellow button.", "The red LED switches on.", "Tap again to switch it off."] },
    "traffic": { title: "Traffic Light Lab", emoji: "🚦", track: "arduino", band: "b1", mount: mountTraffic,
      how: ["Press ▶ Start.", "Watch the order: green, yellow, red.", "Press ■ Stop when you are done."] },
    "blink": { title: "Blink Lab: Arduino LED", emoji: "✨", track: "arduino", band: "b2", mount: mountBlink,
      how: ["Press ▶ Start. The LED blinks.", "Move the slider. Watch the delay number in the code change.", "The yellow line shows which code line is running."] },
    "servo": { title: "Servo Lab: knob turns a motor", emoji: "🎛️", track: "arduino", band: "b3", mount: mountServo,
      how: ["Drag the slider (or the knob).", "The servo arm turns from 0° to 180°.", "See how map() changes 0–1023 into 0–180."] },
    "distance": { title: "Distance Lab: parking alarm", emoji: "📏", track: "arduino", band: "b2", mount: mountDistance,
      how: ["Move the slider to bring the wall closer.", "Closer than 20 cm? The alarm LED turns on.", "Tick 'soft beep' if you want sound."] },
    "pico": { title: "Pico Lab: Python blink", emoji: "🟢", track: "pi", band: "b2", mount: mountPico,
      how: ["Press ▶ Start.", "The yellow line shows which Python line is running.", "on() switches the LED on, off() switches it off, sleep(1) waits 1 second."] }
  };
})();
