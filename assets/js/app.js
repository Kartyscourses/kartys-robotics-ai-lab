/* Kartys Robotics Lab: page router and page builders. No tracking, no cookies.
   Only two small things are kept in this browser's own storage (never sent anywhere):
   the class number you picked and which lessons you ticked as done. */
(function () {
  "use strict";
  var KRL = window.KRL;
  var main = document.getElementById("main");
  var cleanup = null;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("krl-" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("krl-" + k, JSON.stringify(v)); } catch (e) { /* private mode: fine */ } }
  };
  function myClass() { return store.get("class", null); }
  function myBand() { var c = myClass(); return c ? KRL.classBand[c] : null; }
  function bandRank(b) { return { b1: 1, b2: 2, b3: 3 }[b] || 0; }
  function done() { return store.get("done", {}); }
  function lessonById(id) { return KRL.lessons.filter(function (l) { return l.id === id; })[0]; }

  /* ---------- read aloud (uses the device's own voice) ---------- */
  KRL.canSpeak = function () { return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined"; };
  KRL.speak = function (text) {
    if (!KRL.canSpeak()) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ""));
    var voices = speechSynthesis.getVoices();
    var v = voices.filter(function (x) { return /en[-_]IN/i.test(x.lang) && x.localService; })[0] ||
            voices.filter(function (x) { return /en[-_]IN/i.test(x.lang); })[0] ||
            voices.filter(function (x) { return /^en/i.test(x.lang) && x.localService; })[0];
    if (v) u.voice = v; u.lang = v ? v.lang : "en-IN"; u.rate = 0.9; u.pitch = 1.05;
    speechSynthesis.speak(u);
  };
  function readBtn(id) { return KRL.canSpeak() ? '<button class="btn btn-ghost read-btn" data-read="' + id + '">🔊 Read aloud</button>' : ""; }
  function wireRead() {
    main.querySelectorAll("[data-read]").forEach(function (b) {
      b.addEventListener("click", function () { var t = document.getElementById(b.getAttribute("data-read")); if (t) KRL.speak(t.innerText); });
    });
  }

  /* ---------- small builders ---------- */
  function bandPill(b) { var B = KRL.bands[b]; return '<span class="pill ' + b + '">' + B.emoji + " " + B.classes + "</span>"; }
  function lessonLink(l) {
    var d = done()[l.id] ? '<span class="badge-done" title="Done">✅</span>' : "";
    return '<a class="lesson-link" href="#/lesson/' + l.id + '"><span class="e">' + l.emoji + '</span><span><strong>' + esc(l.title) + "</strong><small>" +
      KRL.tracks[l.track].emoji + " " + KRL.tracks[l.track].name + " · " + KRL.bands[l.band].classes + " · " + l.time + (l.adult ? " · 🧑‍🏫 grown-up needed" : "") + "</small></span>" + d + "</a>";
  }
  function ext(url, label, cls) { return '<a class="btn ' + (cls || "btn-blue") + '" href="' + esc(url) + '" data-ext rel="noopener noreferrer" target="_blank">↗ ' + esc(label) + "</a>"; }
  function stepsList(arr, id) { return '<ol class="steps" id="' + (id || "") + '">' + arr.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>"; }
  function tickable() { main.querySelectorAll("ol.steps li").forEach(function (li) { li.style.cursor = "pointer"; li.title = "Tap when done"; li.addEventListener("click", function () { li.classList.toggle("done"); }); }); }

  /* ---------- pages ---------- */
  var pages = {};

  pages.home = function () {
    var c = myClass();
    return '<section class="hero"><span class="kicker">Free · Safe · No sign-up · No ads</span>' +
      '<h1>Learn robots, drones, Arduino and Raspberry Pi! 🤖🚁💡🍓</h1>' +
      "<p>Short, simple lessons for Class 1 to Class 8. Play games, try safe simulators, and build things with a grown-up.</p>" +
      '<a class="btn btn-white" href="#/classes">🎒 ' + (c ? "My Class " + c + " lessons" : "Pick my class") + '</a><a class="btn btn-yellow" href="#/maze">🧩 Try the Maze Lab</a>' +
      "</section>" +
      '<section class="card"><h2>🎒 Which class are you in?</h2><div class="grid g4">' +
      [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { var b = KRL.classBand[n]; return '<a class="classbtn ' + b + (c === n ? " on" : "") + '" href="#/class/' + n + '">Class ' + n + "<small>" + KRL.bands[b].name + "</small></a>"; }).join("") +
      "</div></section>" +
      '<h2>📚 Choose a topic</h2><div class="grid g4" style="margin-bottom:22px">' +
      Object.keys(KRL.tracks).map(function (k) { var T = KRL.tracks[k]; return '<a class="tile ' + T.color + '" href="#/track/' + k + '"><span class="big">' + T.emoji + "</span><strong>" + T.name + "</strong><span>" + esc(T.intro.split(". ")[0]) + ".</span></a>"; }).join("") +
      "</div>" +
      '<div class="grid g2"><section class="card"><h2>🧩 Maze Lab</h2><p>Watch a robot learn its way to the star by practising. Find out what "training" and "greedy" mean.</p><a class="btn btn-blue" href="#/maze">Open the Maze Lab</a></section>' +
      '<section class="card"><h2>🎮 Play Labs</h2><p>Code a robot with arrows, plan a safe drone flight, blink an LED and more. All safe, all on screen.</p><a class="btn btn-blue" href="#/labs">See all Play Labs</a></section></div>' +
      '<section class="card"><h2>👣 How to use this site</h2>' + stepsList(["Pick your class.", "Choose a lesson. Each lesson has: You will need, What to do, and You did it!", "Tap each step when you finish it. Tap 🔊 to hear it read aloud.", "Stuck? Tap 💬 Ask Robo Dost at the bottom."]) + "</section>" +
      '<section class="box warn"><h3>🦺 Safety first</h3><p>Real kits, drones and wires always need a grown-up. Never touch plug points. <a href="#/safety">Read all safety rules</a>.</p></section>';
  };

  pages.classes = function () {
    var c = myClass();
    return "<h1>🎒 Pick your class</h1><p>We will show you lessons that are right for your age. You can change it any time.</p>" +
      Object.keys(KRL.bands).map(function (b) {
        var B = KRL.bands[b];
        var nums = Object.keys(KRL.classBand).filter(function (n) { return KRL.classBand[n] === b; });
        return '<section class="card"><h2>' + B.emoji + " " + B.name + " <small style=\"font-size:16px;color:#475569\">(" + B.classes + ", " + B.ages + ")</small></h2><p>" + B.note + '</p><div class="grid g4">' +
          nums.map(function (n) { n = Number(n); return '<a class="classbtn ' + b + (c === n ? " on" : "") + '" href="#/class/' + n + '">Class ' + n + "</a>"; }).join("") + "</div></section>";
      }).join("");
  };

  pages["class"] = function (n) {
    n = Number(n); if (!(n >= 1 && n <= 8)) return pages.classes();
    store.set("class", n);
    var b = KRL.classBand[n], B = KRL.bands[b];
    var mine = KRL.lessons.filter(function (l) { return l.band === b; });
    var earlier = KRL.lessons.filter(function (l) { return bandRank(l.band) < bandRank(b); });
    var labs = Object.keys(KRL.labs).filter(function (k) { return bandRank(KRL.labs[k].band) <= bandRank(b); });
    if (bandRank(b) >= 2) labs.unshift("maze");
    return '<p class="breadcrumb"><a href="#/classes">← All classes</a></p>' +
      '<section class="hero" style="background:linear-gradient(135deg,#15803d,#1d4ed8)"><span class="kicker">' + B.emoji + " " + B.name + "</span><h1>Class " + n + " lessons</h1><p>" + B.note + "</p></section>" +
      Object.keys(KRL.tracks).map(function (t) {
        var ls = mine.filter(function (l) { return l.track === t; }); if (!ls.length) return "";
        return '<section class="card"><h2>' + KRL.tracks[t].emoji + " " + KRL.tracks[t].name + '</h2><div class="list-lessons">' + ls.map(lessonLink).join("") + "</div></section>";
      }).join("") +
      '<section class="card"><h2>🎮 Play Labs for you</h2><div class="grid g3">' + labs.map(function (k) {
        if (k === "maze") return '<a class="tile t-robotics" href="#/maze"><span class="big">🧩</span><strong>Maze Lab</strong><span>Train a robot to find the star</span></a>';
        var L = KRL.labs[k]; return '<a class="tile ' + KRL.tracks[L.track].color + '" href="#/lab/' + k + '"><span class="big">' + L.emoji + "</span><strong>" + esc(L.title) + "</strong></a>";
      }).join("") + "</div></section>" +
      (earlier.length ? '<details class="card"><summary style="font-weight:800;font-size:20px;cursor:pointer;min-height:44px">🔁 Revise easier lessons (' + earlier.length + ")</summary><div class=\"list-lessons\" style=\"margin-top:12px\">" + earlier.map(lessonLink).join("") + "</div></details>" : "");
  };

  pages.track = function (t) {
    var T = KRL.tracks[t]; if (!T) return pages.home();
    var mb = myBand();
    var html = '<section class="hero" style="background:linear-gradient(135deg,#1d4ed8,#0f766e)"><span class="kicker">Topic</span><h1>' + T.emoji + " " + T.name + "</h1><p>" + esc(T.intro) + "</p></section>";
    if (t === "drone") html += '<section class="box warn"><h3>🚁 Drone safety</h3><p>On this site you learn about drones with paper, drawings and a screen game. Real drones are flown only by grown-ups, or with a grown-up holding the controller with you.</p></section>';
    Object.keys(KRL.bands).forEach(function (b) {
      var ls = KRL.lessons.filter(function (l) { return l.track === t && l.band === b; }); if (!ls.length) return;
      var older = mb && bandRank(b) > bandRank(mb);
      var inner = '<div class="list-lessons">' + ls.map(lessonLink).join("") + "</div>";
      html += older ? '<details class="card"><summary style="font-weight:800;font-size:20px;cursor:pointer;min-height:44px">' + KRL.bands[b].emoji + " For older classes: " + KRL.bands[b].classes + " (ask a teacher)</summary><div style=\"margin-top:12px\">" + inner + "</div></details>"
        : '<section class="card"><h2>' + KRL.bands[b].emoji + " " + KRL.bands[b].name + ' <span class="pill ' + b + '">' + KRL.bands[b].classes + "</span></h2>" + inner + "</section>";
    });
    var labs = Object.keys(KRL.labs).filter(function (k) { return KRL.labs[k].track === t; });
    if (t === "robotics") labs.unshift("maze");
    html += '<section class="card"><h2>🎮 Play Labs</h2><div class="row">' + labs.map(function (k) { return k === "maze" ? '<a class="btn btn-blue" href="#/maze">🧩 Maze Lab</a>' : '<a class="btn btn-blue" href="#/lab/' + k + '">' + KRL.labs[k].emoji + " " + esc(KRL.labs[k].title) + "</a>"; }).join("") + "</div></section>";
    return html;
  };

  pages.lesson = function (id) {
    var l = lessonById(id); if (!l) return pages.home();
    var T = KRL.tracks[l.track], mb = myBand();
    var same = KRL.lessons.filter(function (x) { return x.track === l.track; }), i = same.indexOf(l);
    var older = mb && bandRank(l.band) > bandRank(mb);
    var labHtml = "";
    if (l.lab === "maze") labHtml = '<a class="btn btn-blue" href="#/maze">🧩 Open the Maze Lab</a>';
    else if (l.lab && KRL.labs[l.lab]) labHtml = '<h3>' + KRL.labs[l.lab].emoji + " Try it here: " + esc(KRL.labs[l.lab].title) + '</h3><div id="lesson-lab"></div>';
    return '<p class="breadcrumb"><a href="#/track/' + l.track + '">← ' + T.emoji + " " + T.name + "</a></p>" +
      (older ? '<div class="box warn"><strong>🧑‍🏫 This lesson is for ' + KRL.bands[l.band].classes + ".</strong> Please do it with a teacher or grown-up.</div>" : "") +
      '<article class="card" id="lesson-text"><div class="lesson-head"><span class="lesson-emoji" aria-hidden="true">' + l.emoji + '</span><div style="flex:1;min-width:220px"><h1>' + esc(l.title) + "</h1>" +
      bandPill(l.band) + '<span class="pill">⏱ ' + l.time + "</span>" + (l.adult ? '<span class="pill adult">🧑‍🏫 Grown-up needed</span>' : "") +
      '<p style="margin-top:8px"><strong>Goal:</strong> ' + esc(l.goal) + "</p></div>" + readBtn("lesson-text") + "</div>" +
      (l.safety ? '<div class="box warn"><h3>🦺 Safety</h3><ul>' + l.safety.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<div class="box need"><h3>🧺 You will need</h3><ul>' + l.need.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="box do"><h3>👣 What to do <small style="font-size:15px;color:#475569">(tap each step when done)</small></h3>' + stepsList(l.steps) + "</div>" +
      (l.code ? '<h3>⌨️ The code</h3><pre class="code">' + esc(l.code) + "</pre>" : "") +
      (l.link ? '<p>' + ext(l.link.url, l.link.label) + "</p>" : "") +
      '<div class="box did"><h3>🎉 You did it!</h3><p>' + esc(l.didit) + '</p><button class="btn btn-green" id="mark-done">' + (done()[l.id] ? "✅ Done! (tap to undo)" : "⭐ I did it!") + "</button></div>" +
      "</article>" +
      (labHtml ? '<section class="card">' + labHtml + "</section>" : "") +
      '<div class="row" style="justify-content:space-between">' +
      (i > 0 ? '<a class="btn btn-ghost" href="#/lesson/' + same[i - 1].id + '">← ' + esc(same[i - 1].title) + "</a>" : "<span></span>") +
      (i < same.length - 1 ? '<a class="btn btn-blue" href="#/lesson/' + same[i + 1].id + '">' + esc(same[i + 1].title) + " →</a>" : "") + "</div>";
  };

  pages.maze = function () {
    return '<p class="breadcrumb"><a href="#/track/robotics">← 🤖 Robots</a></p>' +
      '<section class="hero" style="background:linear-gradient(135deg,#7c3aed,#1d4ed8)"><span class="kicker">Robotics · AI · Class 3 to 8</span><h1>🧩 Maze Lab: teach a robot to find the star</h1>' +
      "<p>Nobody tells the blue robot the way. It learns by trying again and again, like you learning to ride a cycle.</p></section>" +
      '<div class="grid g2">' +
      '<section class="card" id="maze-purpose"><h2>🎯 What is this game for?</h2>' +
      "<p>The blue robot starts at <strong>S</strong> (top left). It must reach the <strong>⭐ star</strong> (bottom right). Grey boxes are walls.</p>" +
      "<p>At first the robot knows nothing. It walks around and bumps into walls. With practice, it learns the shortest way. This is how many robots and computer games <strong>learn by themselves</strong>. Scientists call it <strong>Q-learning</strong>.</p>" + readBtn("maze-purpose") + "</section>" +
      '<section class="card" id="maze-train"><h2>🏋️ How to train the robot</h2>' +
      stepsList(["Press 'Practise 100 times'. The robot practises the maze 100 times, super fast.", "Look at '⭐ Reached the star'. The number goes up as it learns.", "Press 'Practise 1,000 times' for more practice.", "Tick 'Show arrows'. The purple arrows show the best move it learnt in each box.", "Press '▶ Go the best way (greedy)'. Watch it walk to the star!"], "train-steps") +
      "<p>Hit a wall? It needs more practice. Press 'Practise 1,000 times' again.</p>" + readBtn("maze-train") + "</section></div>" +
      '<div id="maze-mount"></div>' +
      '<div class="grid g2">' +
      '<section class="card" id="maze-greedy"><h2>🍬 What does "greedy" mean?</h2>' +
      "<p><strong>Greedy means: always pick what looks best right now.</strong></p>" +
      "<p>Imagine a plate of laddoos. A greedy child always takes the biggest one, every time, without trying anything new.</p>" +
      "<p>After practice, the robot has a score for every move in every box. When you press <strong>Go the best way (greedy)</strong>, it always picks the move with the highest score. No random moves, no guessing.</p>" +
      "<p><strong>While practising</strong>, the robot is curious: sometimes it tries a random move to explore. The <strong>🎲 Curiosity (epsilon)</strong> number shows how often. It starts at 1.000 (always random) and goes down to 0.050 (almost never random).</p>" +
      "<p>Want to see exploring? Press <strong>👀 Watch 1 practice</strong>.</p>" + readBtn("maze-greedy") + "</section>" +
      '<section class="card" id="maze-points"><h2>🎯 How does it get points?</h2><div class="points">' +
      '<div style="background:#fef9c3">⭐ Reach the star<br>+100 points</div><div style="background:#e0e7ff">👣 Every step<br>−1 point</div><div style="background:#fee2e2">🧱 Bump a wall<br>−10 points</div></div>' +
      "<p style=\"margin-top:12px\">So the robot learns: reach the star, take few steps, and don't bump walls. Its score for each move is called a <strong>Q-value</strong>.</p>" +
      '<p><strong>For Class 6–8:</strong> after each move, the robot updates its score: new score = old score + 0.2 × (points + 0.95 × best next score − old score). 0.2 is how fast it learns, and 0.95 is how much it cares about future points.</p>' + readBtn("maze-points") +
      '<div class="row" style="margin-top:10px"><button class="btn btn-ghost" data-ask="What is the maze for?">💬 Ask: What is it for?</button><button class="btn btn-ghost" data-ask="How do I train it?">💬 Ask: How to train?</button><button class="btn btn-ghost" data-ask="What is greedy?">💬 Ask: What is greedy?</button></div></section></div>';
  };
  pages.maze.after = function () { cleanup = KRL.mountMaze(document.getElementById("maze-mount")); };

  pages.labs = function () {
    return "<h1>🎮 Play Labs</h1><p>Safe games and simulators. Nothing can break, nothing can get hot. Try them!</p>" +
      '<div class="grid g3"><a class="tile t-robotics" href="#/maze"><span class="big">🧩</span><strong>Maze Lab</strong><span>Train a robot to find the star (Class 3+)</span></a>' +
      Object.keys(KRL.labs).map(function (k) { var L = KRL.labs[k]; return '<a class="tile ' + KRL.tracks[L.track].color + '" href="#/lab/' + k + '"><span class="big">' + L.emoji + "</span><strong>" + esc(L.title) + "</strong><span>" + KRL.bands[L.band].classes.replace("–2", "+").replace("–5", "+").replace("–8", "+") + "</span></a>"; }).join("") + "</div>" +
      '<p class="pretend" style="margin-top:14px">Part pictures (LED, button, Arduino Uno, servo, knob, buzzer, distance sensor) come from the open-source wokwi-elements library (MIT licence). The behaviour is our own simple code. See <a href="#/credits">Credits</a>.</p>';
  };
  pages.lab = function (id) {
    var L = KRL.labs[id]; if (!L) return pages.labs();
    return '<p class="breadcrumb"><a href="#/labs">← All Play Labs</a></p><h1>' + L.emoji + " " + esc(L.title) + "</h1>" +
      '<div class="box do" id="lab-how"><h3>👣 How to play</h3>' + stepsList(L.how) + readBtn("lab-how") + "</div>" +
      '<section class="card"><div id="lab-mount"></div></section>';
  };
  pages.lab.after = function (id) { var L = KRL.labs[id]; if (L) cleanup = L.mount(document.getElementById("lab-mount")); };
  pages.lesson.after = function (id) {
    var l = lessonById(id); if (!l) return;
    var b = document.getElementById("mark-done");
    if (b) b.addEventListener("click", function () { var d = done(); if (d[l.id]) delete d[l.id]; else { d[l.id] = 1; KRL.celebrate(); } store.set("done", d); b.textContent = d[l.id] ? "✅ Done! (tap to undo)" : "⭐ I did it!"; });
    var m = document.getElementById("lesson-lab"); if (m && KRL.labs[l.lab]) cleanup = KRL.labs[l.lab].mount(m);
  };

  pages.words = function () {
    return '<h1>📖 Word Book</h1><p>Robot words in easy language.</p><label class="sr" for="wsearch">Search words</label><input class="search" id="wsearch" type="search" placeholder="🔍 Type a word, like LED" autocomplete="off">' +
      '<div class="grid g2" id="wlist" style="margin-top:14px">' + KRL.glossary.map(function (w) { return '<div class="card word" data-w="' + esc((w[1] + " " + w[2]).toLowerCase()) + '"><span class="e" aria-hidden="true">' + w[0] + "</span><div><h3>" + esc(w[1]) + "</h3><p>" + esc(w[2]) + "</p></div></div>"; }).join("") + "</div>";
  };
  pages.words.after = function () {
    var s = document.getElementById("wsearch");
    s.addEventListener("input", function () { var v = s.value.toLowerCase().trim(); main.querySelectorAll("[data-w]").forEach(function (c) { c.style.display = !v || c.getAttribute("data-w").indexOf(v) !== -1 ? "" : "none"; }); });
  };

  pages.safety = function () {
    return '<h1>🦺 Safety rules</h1><p>Read these with a grown-up before you build anything real.</p><div class="grid g2" id="safety-list">' +
      KRL.safety.map(function (s) { return '<div class="card word"><span class="e" aria-hidden="true">' + s[0] + "</span><div><h3>" + esc(s[1]) + "</h3><p>" + esc(s[2]) + "</p></div></div>"; }).join("") + "</div>" +
      readBtn("safety-list") +
      '<section class="box info"><h3>👨‍👩‍👧 Which class does what?</h3><ul>' +
      "<li><strong>Class 1–2:</strong> games, paper, drawings and screen labs only. No tools, no wires, no batteries.</li>" +
      "<li><strong>Class 3–5:</strong> paper and cardboard builds with a grown-up doing the cutting, plus screen labs.</li>" +
      "<li><strong>Class 6–8:</strong> real Arduino, Pico and Raspberry Pi with a grown-up, using USB power and plug-in parts only. No soldering. No handling drone batteries.</li></ul></section>" +
      '<section class="box warn"><h3>🚁 Drones in India</h3><p>Drones in India follow the Drone Rules, 2021, from the Ministry of Civil Aviation. Before any real flight, a grown-up must check the latest rules and the no-fly zone map on the government\'s Digital Sky platform. Children should never fly a real drone alone.</p></section>';
  };

  pages["grown-ups"] = function () {
    return "<h1>👨‍👩‍👧 For parents and teachers</h1>" +
      '<section class="card"><h2>🔒 Privacy</h2><ul><li>No sign-up, no login, no ads, no tracking, no cookies, no analytics.</li><li>This site loads nothing from other websites. Its security settings block outside scripts, frames and data connections.</li><li>Only two things are kept in this browser\'s own storage: the class number picked and which lessons were ticked. They never leave the device. Clearing the browser data removes them.</li><li>Robo Dost (the helper) runs fully inside the browser. It does not use the internet or any AI service. It answers only from this site\'s lesson text, refuses unsafe or personal topics, and saves nothing.</li><li>Links to other websites (Scratch, Wokwi, Arduino and others) first show an "Ask a grown-up" message.</li></ul></section>' +
      '<section class="card"><h2>🏫 Using this in class</h2>' + stepsList(["Pick the class band (1–2, 3–5, 6–8) on the class page.", "Each lesson is 10–45 minutes and lists what you need. Most need only paper or this website.", "Lessons marked 🧑‍🏫 need an adult for real hardware.", "Use the Play Labs on a projector or on student tablets. They work offline once the page has loaded.", "The Maze Lab works well as a group demo: practise 100, then 1,000, then press Go the best way."]) + "</section>" +
      '<section class="card"><h2>🧰 Real hardware tips</h2><ul><li>Choose kits that use screws, plug-in jumper wires and breadboards. Avoid kits that need soldering for children.</li><li>Arduino and Pico should be powered only by a computer USB port.</li><li>Use AA battery boxes for robot cars. Adults handle all batteries. Keep coin cells away from young children.</li><li>Drones: adults only, with propeller guards, in an open area with no people, following India\'s Drone Rules, 2021.</li></ul></section>' +
      '<section class="card"><h2>🔌 Wokwi</h2><p>Wokwi is a powerful online simulator, but its terms say users must be 13 or older and the free plan is for personal, non-commercial use. See the <a href="#/wokwi">Wokwi page</a>.</p></section>';
  };

  pages.wokwi = function () {
    var blink = "void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(500);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(500);\n}";
    var pico = "from machine import Pin\nfrom time import sleep\n\nled = Pin(25, Pin.OUT)   # the Pico's built-in LED\n\nwhile True:\n    led.toggle()\n    sleep(0.5)";
    return "<h1>🔌 Wokwi simulator (for age 13+)</h1>" +
      '<section class="box warn"><h3>Please read first</h3><p><strong>Wokwi\'s own rules say people under 13 may not use it.</strong> So Class 1 to Class 7 learners should use our <a href="#/labs">Play Labs</a> instead. Students aged 13 or older, and teachers, can use Wokwi with a grown-up.</p></section>' +
      '<section class="card"><h2>What is Wokwi?</h2><p>Wokwi is an online simulator for Arduino, ESP32 and Raspberry Pi Pico. You can write real code, connect parts on screen, and run it, without any real hardware.</p>' +
      "<p>Our Play Labs use Wokwi's free, open-source part pictures (wokwi-elements, MIT licence). The full Wokwi simulator is Wokwi's own website, so we link to it instead of putting it inside this page.</p></section>" +
      '<section class="card"><h2>💡 Try 1: Arduino Blink (age 13+)</h2>' + stepsList(["Open a new Arduino Uno project on Wokwi (button below).", "Delete the code there and paste this code.", "Press the green ▶ play button in Wokwi.", "The small LED on the board blinks. Change 500 to 100 and play again."]) +
      '<pre class="code">' + esc(blink) + "</pre>" + ext("https://wokwi.com/projects/new/arduino-uno", "Open Wokwi: new Arduino Uno") + "</section>" +
      '<section class="card"><h2>🟢 Try 2: Pico + MicroPython (age 13+)</h2>' + stepsList(["Open a new MicroPython Pi Pico project on Wokwi.", "Paste this code.", "Press ▶ play. The Pico's LED blinks."]) +
      '<pre class="code">' + esc(pico) + "</pre>" + ext("https://wokwi.com/projects/new/micropython-pi-pico", "Open Wokwi: new MicroPython Pi Pico") + "</section>" +
      '<section class="card"><h2>📜 Why is Wokwi not inside this page?</h2><ul>' +
      "<li>Wokwi's terms (wokwi.com/legal/terms) say users must be 13 or older, and the free service is for personal, non-commercial use. Other use needs Wokwi's written agreement.</li>" +
      "<li>Wokwi says its embed example is a prototype and not officially supported yet.</li>" +
      "<li>Wokwi pages load Google Analytics. This children's site promises no tracking.</li>" +
      "<li>So, until Kartys Digital Academy gets written permission from Wokwi, we only link to it for 13+ learners.</li></ul>" +
      ext("https://wokwi.com/legal/terms", "Read Wokwi's terms", "btn-ghost") + "</section>";
  };

  pages.credits = function () {
    var C = KRL.credits;
    function row(x) { return '<div class="card"><h3>' + esc(x.name) + '</h3><p><span class="pill">Licence: ' + esc(x.license) + "</span></p><p>" + esc(x.how) + "</p><p>" + ext(x.url, "Website", "btn-ghost") + (x.repo ? " " + ext(x.repo, "Source code", "btn-ghost") : "") + "</p></div>"; }
    return "<h1>🙏 Credits and licences</h1><p>This site was written by Kartys Digital Academy. All lesson text, games and the Maze Lab are our own work. We thank these open-source projects. We checked each licence on GitHub in November 2026.</p>" +
      "<h2>✅ Used inside this site</h2>" + C.used.map(row).join("") +
      "<h2>🔗 Linked or researched (not copied)</h2><p>These are great free tools from MIT (Massachusetts Institute of Technology) and the open-source community. We link to some of them, and list others for teachers. We did not copy their code, pictures or course content.</p>" +
      '<div class="grid g2">' + C.linked.map(row).join("") + "</div>" +
      '<p class="pretend">Scratch is a project of the Scratch Foundation, in collaboration with the Lifelong Kindergarten Group at the MIT Media Lab. Arduino and Raspberry Pi are trademarks of their owners. This site is not made by or endorsed by any of them.</p>';
  };

  /* ---------- celebration ---------- */
  KRL.celebrate = function () {
    var d = document.createElement("div"); d.setAttribute("aria-hidden", "true");
    d.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:70;overflow:hidden";
    for (var i = 0; i < 24; i++) { var s = document.createElement("span"); s.textContent = ["⭐", "🎉", "✨", "🤖"][i % 4]; s.style.cssText = "position:absolute;font-size:32px;left:" + (Math.random() * 100) + "%;top:-40px;transition:transform 1.6s ease-in,opacity 1.6s"; d.appendChild(s); }
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.querySelectorAll("span").forEach(function (s) { s.style.transform = "translateY(" + (window.innerHeight + 80) + "px) rotate(" + (Math.random() * 360) + "deg)"; s.style.opacity = "0.2"; }); });
    setTimeout(function () { d.remove(); }, 1800);
  };

  /* ---------- router ---------- */
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    var h = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var name = h[0] || "home", arg = h[1];
    var fn = pages[name] || pages.home;
    main.innerHTML = fn(arg);
    if (fn.after) fn.after(arg);
    wireRead(); tickable();
    main.querySelectorAll("[data-ask]").forEach(function (b) { b.addEventListener("click", function () { KRL.openBot(b.getAttribute("data-ask")); }); });
    var titles = { home: "Home", classes: "My Class", maze: "Maze Lab", labs: "Play Labs", words: "Word Book", safety: "Safety", credits: "Credits", wokwi: "Wokwi (13+)", "grown-ups": "Parents & Teachers" };
    var h1 = main.querySelector("h1");
    document.title = (h1 ? h1.textContent.replace(/[^\w\s:,&()+'-]/g, "").trim() : titles[name] || "Home") + " | Kartys Robotics Lab";
    document.querySelectorAll(".nav a").forEach(function (a) { a.toggleAttribute("aria-current", a.getAttribute("href") === "#/" + (arg && name === "track" ? name + "/" + arg : name === "home" ? "" : name)); if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "page"); });
    document.getElementById("nav").classList.remove("open"); document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    if (location.hash) main.focus({ preventScroll: true });
  }

  /* ---------- outside-link guard ---------- */
  var modal = document.getElementById("leave-modal");
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-ext]"); if (!a) return;
    e.preventDefault();
    var url = a.getAttribute("href"); var host = ""; try { host = new URL(url).hostname; } catch (x) { return; }
    document.getElementById("leave-host").textContent = host;
    document.getElementById("leave-yes").setAttribute("href", url);
    modal.hidden = false; document.getElementById("leave-no").focus();
  });
  document.getElementById("leave-no").addEventListener("click", function () { modal.hidden = true; });
  document.getElementById("leave-yes").addEventListener("click", function () { setTimeout(function () { modal.hidden = true; }, 100); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });

  document.getElementById("menu-btn").addEventListener("click", function () { var n = document.getElementById("nav"); var o = n.classList.toggle("open"); this.setAttribute("aria-expanded", o ? "true" : "false"); });
  window.addEventListener("hashchange", route);
  KRL.initBot();
  route();
})();
