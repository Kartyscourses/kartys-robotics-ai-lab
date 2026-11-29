/* Kartys Maze Lab: a 10x10 Q-learning maze.
   Same learning rules as the first version of this site (alpha 0.2, gamma 0.95,
   epsilon 1 -> 0.05, rewards +100 / -1 / -10), now with child-friendly labels. */
(function () {
  "use strict";
  var KRL = window.KRL = window.KRL || {};

  KRL.mountMaze = function (mount) {
    mount.innerHTML =
      '<div class="maze-wrap">' +
      '  <div class="card" style="padding:12px">' +
      '    <canvas id="rl-canvas" width="600" height="600" role="img" aria-label="Maze. The blue robot starts at S, top left. The star goal G is at the bottom right. Grey boxes are walls."></canvas>' +
      '    <div class="legend">' +
      '      <span><i class="sw" style="background:#2563eb;border-radius:50%"></i> Robot</span>' +
      '      <span><i class="sw" style="background:#dbeafe"></i> S = Start</span>' +
      '      <span><i class="sw" style="background:#fde047"></i> G = Star (goal)</span>' +
      '      <span><i class="sw" style="background:#475569"></i> Wall</span>' +
      '    </div>' +
      '  </div>' +
      '  <aside class="card">' +
      '    <div class="rl-stats">' +
      '      <div><span>🏋️ Practice rounds</span><strong id="rl-episodes">0</strong></div>' +
      '      <div><span>🎲 Curiosity (epsilon)</span><strong id="rl-epsilon">1.000</strong></div>' +
      '      <div><span>⭐ Reached the star (last 100)</span><strong id="rl-success">—</strong></div>' +
      '    </div>' +
      '    <div class="rl-buttons">' +
      '      <button class="btn btn-blue" id="rl-train-100">Practise 100 times<small>Train 100</small></button>' +
      '      <button class="btn btn-blue" id="rl-train-1000">Practise 1,000 times<small>Train 1,000</small></button>' +
      '      <button class="btn btn-green rl-wide" id="rl-run">▶ Go the best way<small>Run greedy</small></button>' +
      '      <button class="btn btn-yellow" id="rl-watch">👀 Watch 1 practice<small>Slow, with random tries</small></button>' +
      '      <button class="btn btn-red" id="rl-stop" disabled>■ Stop</button>' +
      '      <button class="btn btn-ghost rl-wide" id="rl-reset">↺ Forget everything<small>Reset Q-table</small></button>' +
      '    </div>' +
      '    <label class="rl-row"><span>🐢 Speed 🐇</span><input id="rl-speed" type="range" min="30" max="400" value="250" style="direction:rtl" aria-label="Walking speed"></label>' +
      '    <label class="rl-row" style="justify-content:flex-start"><input id="rl-show-q" type="checkbox"> <span>Show arrows (what the robot learnt)</span></label>' +
      '    <div class="rl-log" id="rl-log" aria-live="polite"></div>' +
      '  </aside>' +
      '</div>';

    var $ = function (s) { return mount.querySelector(s); };
    var canvas = $("#rl-canvas"), ctx = canvas.getContext("2d");
    var logEl = $("#rl-log"), speedEl = $("#rl-speed"), showQEl = $("#rl-show-q");
    var btnTrain100 = $("#rl-train-100"), btnTrain1000 = $("#rl-train-1000"), btnRun = $("#rl-run");
    var btnWatch = $("#rl-watch"), btnStop = $("#rl-stop"), btnReset = $("#rl-reset");
    var statEpisodes = $("#rl-episodes"), statEpsilon = $("#rl-epsilon"), statSuccess = $("#rl-success");

    var ROWS = 10, COLS = 10, N_ACTIONS = 4;
    var ACTIONS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    var WALLS = new Set([
      "1,1","1,2","1,3","1,4","1,5","1,6","1,7",
      "3,3","3,4","3,5","3,6",
      "5,1","5,2","5,3","5,4","5,5","5,7","5,8",
      "7,2","7,3","7,4","7,5","7,6","7,7","7,8"
    ]);
    var START = { r: 0, c: 0 }, GOAL = { r: 9, c: 9 };
    var Q = new Float32Array(ROWS * COLS * N_ACTIONS);
    var ALPHA = 0.2, GAMMA = 0.95, MIN_EPSILON = 0.05, EPS_DECAY = 0.995, MAX_STEPS = 400;

    var epsilon = 1, episodes = 0, recent = [], display = { r: START.r, c: START.c };
    var busy = false, stopRequested = false, showQ = false, alive = true;

    function idx(r, c) { return r * COLS + c; }
    function isWall(r, c) { return r < 0 || c < 0 || r >= ROWS || c >= COLS || WALLS.has(r + "," + c); }
    function qMax(s) { var m = -Infinity; for (var a = 0; a < N_ACTIONS; a++) m = Math.max(m, Q[s * N_ACTIONS + a]); return m; }
    function bestAction(s) { var b = 0; for (var a = 1; a < N_ACTIONS; a++) if (Q[s * N_ACTIONS + a] > Q[s * N_ACTIONS + b]) b = a; return b; }
    function chooseAction(s) { return Math.random() < epsilon ? Math.floor(Math.random() * N_ACTIONS) : bestAction(s); }
    function sleep(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }

    function log(msg) {
      var p = document.createElement("p"); p.textContent = msg; logEl.prepend(p);
      while (logEl.children.length > 6) logEl.lastElementChild.remove();
    }
    function updateStats() {
      statEpisodes.textContent = episodes.toLocaleString("en-IN");
      statEpsilon.textContent = epsilon.toFixed(3);
      var rate = recent.length ? Math.round(recent.reduce(function (a, b) { return a + b; }, 0) / recent.length * 100) : null;
      statSuccess.textContent = rate === null ? "—" : rate + "%";
    }
    function setBusy(b) {
      busy = b;
      [btnTrain100, btnTrain1000, btnRun, btnWatch, btnReset].forEach(function (x) { x.disabled = b; });
      btnStop.disabled = !b;
    }

    /* One practice round (episode). Optional onStep lets us animate it slowly. */
    function stepOnce(state) {
      var s = idx(state.r, state.c), a = chooseAction(s);
      var nr = state.r + ACTIONS[a][0], nc = state.c + ACTIONS[a][1], reward = -1, done = false, bumped = false;
      if (isWall(nr, nc)) { nr = state.r; nc = state.c; reward = -10; bumped = true; }
      else if (nr === GOAL.r && nc === GOAL.c) { reward = 100; done = true; }
      var target = reward + (done ? 0 : GAMMA * qMax(idx(nr, nc)));
      var qi = s * N_ACTIONS + a;
      Q[qi] += ALPHA * (target - Q[qi]);
      state.r = nr; state.c = nc;
      return { done: done, bumped: bumped };
    }
    function finishEpisode(done) {
      epsilon = Math.max(MIN_EPSILON, epsilon * EPS_DECAY);
      episodes++; recent.push(done ? 1 : 0); if (recent.length > 100) recent.shift();
    }
    function runEpisode() {
      var st = { r: START.r, c: START.c }, steps = 0, res = { done: false };
      while (!res.done && steps < MAX_STEPS) { res = stepOnce(st); steps++; }
      finishEpisode(res.done); return res.done;
    }

    async function train(total) {
      if (busy) return; setBusy(true); stopRequested = false;
      var done = 0;
      log("Practising " + total.toLocaleString("en-IN") + " times… 🏋️");
      try {
        while (done < total && !stopRequested && alive) {
          var chunk = Math.min(100, total - done);
          for (var i = 0; i < chunk; i++) runEpisode();
          done += chunk; updateStats(); render(); await sleep(0);
        }
        log(stopRequested ? "Stopped after " + done + " practice rounds." :
          "Done! " + done.toLocaleString("en-IN") + " practice rounds finished. Now press ▶ Go the best way.");
      } finally { setBusy(false); updateStats(); render(); }
    }

    async function watchOne() {
      if (busy) return; setBusy(true); stopRequested = false;
      var st = { r: START.r, c: START.c }, steps = 0, res = { done: false }, bumps = 0;
      log("Watching one practice round. Sometimes it tries random moves to explore. 🎲");
      try {
        while (!res.done && steps < 150 && !stopRequested && alive) {
          res = stepOnce(st); steps++; if (res.bumped) bumps++;
          display = { r: st.r, c: st.c }; render();
          await sleep(Math.max(40, Number(speedEl.value) / 2));
        }
        if (!stopRequested) finishEpisode(res.done);
        log(res.done ? "It reached the star in " + steps + " steps (bumped walls " + bumps + " times)." :
          "It did not reach the star this time (" + steps + " steps). Practice helps!");
      } finally { setBusy(false); updateStats(); render(); }
    }

    async function runGreedy() {
      if (busy) return; setBusy(true); stopRequested = false;
      var r = START.r, c = START.c, steps = 0;
      log("Going the best way (greedy): picking the highest score in every box. ▶");
      try {
        for (; steps < MAX_STEPS && !stopRequested && alive; steps++) {
          display = { r: r, c: c }; render();
          if (r === GOAL.r && c === GOAL.c) { log("⭐ Hooray! Reached the star in " + steps + " steps!"); break; }
          var a = bestAction(idx(r, c)), nr = r + ACTIONS[a][0], nc = c + ACTIONS[a][1];
          if (isWall(nr, nc)) { log("Oops, it bumped a wall. It needs more practice. Press 'Practise 1,000 times'."); break; }
          r = nr; c = nc;
          await sleep(Number(speedEl.value));
        }
        if (steps >= MAX_STEPS) log("It walked too long without finding the star. Practise more!");
      } finally { display = { r: r, c: c }; render(); setBusy(false); }
    }

    function resetQ() {
      if (busy) return;
      Q.fill(0); epsilon = 1; episodes = 0; recent = []; display = { r: START.r, c: START.c };
      updateStats(); render(); log("The robot forgot everything. Start practising again!");
    }

    function render() {
      var w = canvas.width, h = canvas.height, cw = w / COLS, ch = h / ROWS;
      ctx.clearRect(0, 0, w, h);
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
        ctx.fillStyle = isWall(r, c) ? "#475569" : (r === START.r && c === START.c) ? "#dbeafe" : (r === GOAL.r && c === GOAL.c) ? "#fde047" : "#f8fafc";
        ctx.fillRect(c * cw, r * ch, cw, ch);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1; ctx.strokeRect(c * cw + 0.5, r * ch + 0.5, cw - 1, ch - 1);
      }
      if (showQ) {
        ctx.lineWidth = 4; ctx.strokeStyle = "#7c3aed"; ctx.fillStyle = "#7c3aed";
        for (var rr = 0; rr < ROWS; rr++) for (var cc = 0; cc < COLS; cc++) {
          if (isWall(rr, cc) || (rr === GOAL.r && cc === GOAL.c)) continue;
          var s = idx(rr, cc); if (qMax(s) === 0 && Q[s * 4] === 0) continue;
          var d = ACTIONS[bestAction(s)], cx = cc * cw + cw / 2, cy = rr * ch + ch / 2;
          var ex = cx + d[1] * cw * 0.3, ey = cy + d[0] * ch * 0.3;
          ctx.beginPath(); ctx.moveTo(cx - d[1] * cw * 0.15, cy - d[0] * ch * 0.15); ctx.lineTo(ex, ey); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(ex + d[1] * 8, ey + d[0] * 8);
          ctx.lineTo(ex - d[0] * 8, ey + d[1] * 8); ctx.lineTo(ex + d[0] * 8, ey - d[1] * 8); ctx.closePath(); ctx.fill();
        }
      }
      ctx.fillStyle = "#14213d"; ctx.font = "bold " + Math.floor(cw * 0.42) + "px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("S", START.c * cw + cw / 2, START.r * ch + ch / 2);
      ctx.fillText("⭐", GOAL.c * cw + cw / 2, GOAL.r * ch + ch / 2);
      var ax = display.c * cw + cw / 2, ay = display.r * ch + ch / 2;
      ctx.beginPath(); ctx.arc(ax, ay, cw * 0.3, 0, Math.PI * 2); ctx.fillStyle = "#2563eb"; ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ax - cw * 0.1, ay - ch * 0.05, cw * 0.05, 0, 7); ctx.arc(ax + cw * 0.1, ay - ch * 0.05, cw * 0.05, 0, 7); ctx.fill();
    }

    btnTrain100.addEventListener("click", function () { train(100); });
    btnTrain1000.addEventListener("click", function () { train(1000); });
    btnRun.addEventListener("click", runGreedy);
    btnWatch.addEventListener("click", watchOne);
    btnStop.addEventListener("click", function () { stopRequested = true; });
    btnReset.addEventListener("click", resetQ);
    showQEl.addEventListener("change", function () { showQ = showQEl.checked; render(); });

    updateStats(); render();
    log("Ready! Step 1: press 'Practise 100 times'.");
    /* For automated checks only: read-only snapshot of progress. */
    KRL._mazeState = function () { return { episodes: episodes, epsilon: epsilon, success: statSuccess.textContent, log: logEl.textContent }; };
    return function destroy() { alive = false; stopRequested = true; };
  };
})();
