(() => {
  "use strict";

  const mount = document.getElementById("app") || document.querySelector("main") || document.body;
  mount.innerHTML = "";

  const style = document.createElement("style");
  style.textContent = `
    .rl-app{--ink:#0f172a;--muted:#64748b;--line:#dbe3ef;--card:#ffffff;--blue:#2563eb;--green:#16a34a;--red:#dc2626;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:#f4f7fb;min-height:100vh;padding:24px;box-sizing:border-box}
    .rl-app *{box-sizing:border-box}
    .rl-head{max-width:1180px;margin:0 auto 18px;display:flex;justify-content:space-between;gap:18px;align-items:flex-start}
    .rl-kicker{margin:0 0 6px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);font-weight:800}
    .rl-head h1{margin:0;font-size:clamp(28px,4vw,44px);line-height:1.05;letter-spacing:-.03em}
    .rl-sub{margin:8px 0 0;color:var(--muted);max-width:680px}
    .rl-badge{align-self:center;background:#dbeafe;color:#1d4ed8;border:1px solid #bfdbfe;border-radius:999px;padding:9px 14px;font-weight:800;font-size:13px;white-space:nowrap}
    .rl-main{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(300px,.65fr);gap:18px;align-items:start}
    .rl-canvas-wrap{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:14px;box-shadow:0 18px 50px rgba(15,23,42,.08)}
    #rl-canvas{display:block;width:100%;height:auto;border-radius:14px;background:#0f172a}
    .rl-panel{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:16px;box-shadow:0 18px 50px rgba(15,23,42,.08);display:grid;gap:14px}
    .rl-stats{display:grid;grid-template-columns:1fr;gap:8px}
    .rl-stats>div{display:flex;justify-content:space-between;gap:12px;align-items:center;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px}
    .rl-stats span{font-size:12px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.06em}
    .rl-stats strong{font-size:18px}
    .rl-buttons{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .rl-buttons button,.rl-ghost{appearance:none;border:1px solid transparent;border-radius:12px;padding:11px 12px;font:inherit;font-weight:800;cursor:pointer;background:var(--blue);color:#fff;transition:.15s transform,.15s opacity}
    .rl-buttons button:hover:not(:disabled){transform:translateY(-1px)}
    .rl-buttons button:disabled{opacity:.45;cursor:not-allowed}
    .rl-secondary{background:#0f172a!important}
    .rl-danger{background:var(--red)!important}
    .rl-ghost{grid-column:1/-1;background:#fff!important;color:var(--ink)!important;border-color:var(--line)!important}
    .rl-row{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--muted);font-weight:700}
    .rl-row input[type=range]{width:150px;accent-color:var(--blue)}
    .rl-check{justify-content:flex-start;cursor:pointer}
    .rl-log{min-height:120px;max-height:180px;overflow:auto;background:#0f172a;color:#cbd5e1;border-radius:14px;padding:10px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace}
    .rl-log p{margin:0 0 6px}
    @media (max-width:860px){.rl-main{grid-template-columns:1fr}.rl-head{flex-direction:column}.rl-badge{align-self:flex-start}}
  `;
  document.head.appendChild(style);

  const wrap = document.createElement("div");
  wrap.className = "rl-app";
  wrap.innerHTML = `
    <header class="rl-head">
      <div>
        <p class="rl-kicker">Robotics Lab</p>
        <h1>Q-Learning Maze</h1>
        <p class="rl-sub">Train a tabular Q-learning agent to reach the green goal. Blue is the agent, “S” is start, “G” is goal.</p>
      </div>
      <div class="rl-badge">Q-learning</div>
    </header>
    <div class="rl-main">
      <div class="rl-canvas-wrap">
        <canvas id="rl-canvas" width="600" height="600" aria-label="Maze canvas"></canvas>
      </div>
      <aside class="rl-panel">
        <div class="rl-stats">
          <div><span>Episodes</span><strong id="rl-episodes">0</strong></div>
          <div><span>Epsilon</span><strong id="rl-epsilon">1.000</strong></div>
          <div><span>Success / last 100</span><strong id="rl-success">—</strong></div>
        </div>
        <div class="rl-buttons">
          <button id="rl-train-100">Train 100</button>
          <button id="rl-train-1000">Train 1,000</button>
          <button id="rl-run" class="rl-secondary">Run greedy</button>
          <button id="rl-stop" class="rl-danger" disabled>Stop</button>
          <button id="rl-reset" class="rl-ghost">Reset Q-table</button>
        </div>
        <label class="rl-row"><span>Run speed</span><input id="rl-speed" type="range" min="30" max="300" value="120"></label>
        <label class="rl-row rl-check"><input id="rl-show-q" type="checkbox"> <span>Show Q-value arrows</span></label>
        <div class="rl-log" id="rl-log" aria-live="polite"></div>
      </aside>
    </div>
  `;
  mount.appendChild(wrap);

  const $ = (sel, el = wrap) => el.querySelector(sel);
  const canvas = $("#rl-canvas");
  const ctx = canvas.getContext("2d");
  const logEl = $("#rl-log");
  const speedEl = $("#rl-speed");
  const showQEl = $("#rl-show-q");
  const btnTrain100 = $("#rl-train-100");
  const btnTrain1000 = $("#rl-train-1000");
  const btnRun = $("#rl-run");
  const btnStop = $("#rl-stop");
  const btnReset = $("#rl-reset");
  const statEpisodes = $("#rl-episodes");
  const statEpsilon = $("#rl-epsilon");
  const statSuccess = $("#rl-success");

  const ROWS = 10;
  const COLS = 10;
  const N_ACTIONS = 4;
  const ACTIONS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const WALLS = new Set([
    "1,1","1,2","1,3","1,4","1,5","1,6","1,7",
    "3,3","3,4","3,5","3,6",
    "5,1","5,2","5,3","5,4","5,5","5,7","5,8",
    "7,2","7,3","7,4","7,5","7,6","7,7","7,8"
  ]);
  const START = { r: 0, c: 0 };
  const GOAL = { r: 9, c: 9 };
  const N_STATES = ROWS * COLS;
  const Q = new Float32Array(N_STATES * N_ACTIONS);
  const ALPHA = 0.2;
  const GAMMA = 0.95;
  const MIN_EPSILON = 0.05;
  const EPS_DECAY = 0.995;
  const MAX_STEPS = 400;

  let epsilon = 1;
  let episodes = 0;
  let recent = [];
  let display = { ...START };
  let training = false;
  let stopRequested = false;
  let showQ = false;

  const idx = (r, c) => r * COLS + c;
  const isWall = (r, c) => r < 0 || c < 0 || r >= ROWS || c >= COLS || WALLS.has(`${r},${c}`);
  const qMax = (s) => {
    let m = -Infinity;
    for (let a = 0; a < N_ACTIONS; a++) m = Math.max(m, Q[s * N_ACTIONS + a]);
    return m;
  };
  const bestAction = (s) => {
    let best = 0;
    for (let a = 1; a < N_ACTIONS; a++) {
      if (Q[s * N_ACTIONS + a] > Q[s * N_ACTIONS + best]) best = a;
    }
    return best;
  };
  const chooseAction = (s) => Math.random() < epsilon
    ? Math.floor(Math.random() * N_ACTIONS)
    : bestAction(s);
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  function log(msg) {
    const p = document.createElement("p");
    p.textContent = msg;
    logEl.prepend(p);
    while (logEl.children.length > 8) logEl.lastElementChild.remove();
  }

  function updateStats() {
    statEpisodes.textContent = episodes.toLocaleString();
    statEpsilon.textContent = epsilon.toFixed(3);
    const rate = recent.length
      ? Math.round((recent.reduce((a, b) => a + b, 0) / recent.length) * 100)
      : null;
    statSuccess.textContent = rate === null ? "—" : `${rate}%`;
  }

  function setBusy(busy) {
    btnTrain100.disabled = busy;
    btnTrain1000.disabled = busy;
    btnRun.disabled = busy;
    btnReset.disabled = busy;
    btnStop.disabled = !busy;
  }

  function runEpisode() {
    let r = START.r;
    let c = START.c;
    let done = false;
    let steps = 0;

    while (!done && steps < MAX_STEPS) {
      const s = idx(r, c);
      const a = chooseAction(s);
      const [dr, dc] = ACTIONS[a];
      let nr = r + dr;
      let nc = c + dc;
      let reward = -1;

      if (isWall(nr, nc)) {
        nr = r;
        nc = c;
        reward = -10;
      } else if (nr === GOAL.r && nc === GOAL.c) {
        reward = 100;
        done = true;
      }

      const ns = idx(nr, nc);
      const target = reward + (done ? 0 : GAMMA * qMax(ns));
      const qIndex = s * N_ACTIONS + a;
      Q[qIndex] += ALPHA * (target - Q[qIndex]);

      r = nr;
      c = nc;
      steps++;
    }

    epsilon = Math.max(MIN_EPSILON, epsilon * EPS_DECAY);
    episodes++;
    recent.push(done ? 1 : 0);
    if (recent.length > 100) recent.shift();
    return done;
  }

  async function train(total) {
    if (training) return;
    training = true;
    stopRequested = false;
    setBusy(true);
    let completed = 0;
    log(`Training ${total.toLocaleString()} episodes...`);

    try {
      while (completed < total && !stopRequested) {
        const chunk = Math.min(100, total - completed);
        for (let i = 0; i < chunk; i++) runEpisode();
        completed += chunk;
        updateStats();
        render();
        await sleep(0);
      }
      log(stopRequested
        ? `Stopped after ${completed.toLocaleString()} episodes.`
        : `Training complete: ${completed.toLocaleString()} episodes.`);
    } finally {
      training = false;
      setBusy(false);
      updateStats();
      render();
    }
  }

  async function runGreedy() {
    if (training) return;
    training = true;
    stopRequested = false;
    setBusy(true);
    let r = START.r;
    let c = START.c;
    let steps = 0;
    log("Running greedy policy...");

    try {
      for (; steps < MAX_STEPS; steps++) {
        display = { r, c };
        render();
        if (r === GOAL.r && c === GOAL.c) {
          log(`Goal reached in ${steps} steps.`);
          break;
        }
        const a = bestAction(idx(r, c));
        const [dr, dc] = ACTIONS[a];
        const nr = r + dr;
        const nc = c + dc;
        if (isWall(nr, nc)) {
          log("Greedy policy hit a wall. Train more episodes.");
          break;
        }
        r = nr;
        c = nc;
        await sleep(Number(speedEl.value));
      }
      if (steps >= MAX_STEPS) log("Stopped: max steps reached.");
    } finally {
      display = { r, c };
      render();
      training = false;
      setBusy(false);
    }
  }

  function resetQ() {
    if (training) return;
    Q.fill(0);
    epsilon = 1;
    episodes = 0;
    recent = [];
    display = { ...START };
    updateStats();
    render();
    log("Q-table reset.");
  }

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    const cw = w / COLS;
    const ch = h / ROWS;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * cw;
        const y = r * ch;
        if (isWall(r, c)) ctx.fillStyle = "#334155";
        else if (r === START.r && c === START.c) ctx.fillStyle = "#dbeafe";
        else if (r === GOAL.r && c === GOAL.c) ctx.fillStyle = "#dcfce7";
        else ctx.fillStyle = "#f8fafc";
        ctx.fillRect(x, y, cw, ch);
        ctx.strokeStyle = "#cbd5e1";
        ctx.strokeRect(x + 0.5, y + 0.5, cw - 1, ch - 1);
      }
    }

    if (showQ) {
      ctx.lineWidth = 3;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (isWall(r, c) || (r === GOAL.r && c === GOAL.c)) continue;
          const s = idx(r, c);
          const a = bestAction(s);
          const [dr, dc] = ACTIONS[a];
          const cx = c * cw + cw / 2;
          const cy = r * ch + ch / 2;
          ctx.strokeStyle = "#2563eb";
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + dc * cw * 0.28, cy + dr * ch * 0.28);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = `bold ${Math.floor(cw * 0.35)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("S", START.c * cw + cw / 2, START.r * ch + ch / 2);
    ctx.fillText("G", GOAL.c * cw + cw / 2, GOAL.r * ch + ch / 2);

    const ax = display.c * cw + cw / 2;
    const ay = display.r * ch + ch / 2;
    ctx.beginPath();
    ctx.arc(ax, ay, cw * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = "#2563eb";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  btnTrain100.addEventListener("click", () => train(100));
  btnTrain1000.addEventListener("click", () => train(1000));
  btnRun.addEventListener("click", runGreedy);
  btnStop.addEventListener("click", () => { stopRequested = true; });
  btnReset.addEventListener("click", resetQ);
  showQEl.addEventListener("change", () => {
    showQ = showQEl.checked;
    render();
  });

  updateStats();
  render();
  log("Ready. Train the agent, then run the greedy policy.");
})();
