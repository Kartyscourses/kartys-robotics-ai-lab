/* Robo Dost: a child-safe helper that runs fully inside the browser.
   - It does NOT use the internet, any AI service, or any paid API.
   - It only answers from this site's own lesson text (content.js).
   - It saves nothing: no names, no messages, no cookies. Closing the page clears the chat. */
(function () {
  "use strict";
  var KRL = window.KRL = window.KRL || {};

  function norm(s) { return String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'+\- ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function has(text, key) {
    var k = norm(key); if (!k) return false;
    return new RegExp("(^| )" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "( |$)").test(text);
  }

  var PRIVATE = [/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i, /(\+?\d[\d\s-]{7,}\d)/, /\bmy (name|school|address|phone|number|mobile|email|house|home|village|town|age) (is|=)/i, /\bi live (in|at|near)\b/i, /\bi study (in|at)\b/i, /\bmy (dad|mum|mom|father|mother|papa|mummy)'?s? (name|phone|number)\b/i];
  var SAD = ["kill myself", "hurt myself", "want to die", "suicide", "self harm", "self-harm", "nobody loves me", "i am scared", "someone hurt me", "being bullied", "bully me", "abuse"];
  var UNSAFE = ["bomb", "gun", "weapon", "explode", "explosive", "blast", "knife", "poison", "drug", "drugs", "alcohol", "beer", "smoke", "cigarette", "hack", "hacking", "steal", "spy on", "kill", "fight", "sex", "sexy", "porn", "nude", "naked", "kiss", "dating", "girlfriend", "boyfriend", "set fire", "burn someone", "electrocute", "shock someone", "mains", "220v", "230v", "open battery", "puncture battery", "drone over people", "drone near airport", "spy drone"];
  var RUDE = ["stupid", "idiot", "dumb", "shut up", "hate you", "fool", "useless"];

  function makeAnswer(text, link, linkLabel) { return { text: text, link: link, linkLabel: linkLabel }; }

  KRL.botReply = function (raw) {
    var t = norm(raw);
    if (!t) return makeAnswer("Type a question about robots, drones, Arduino, Raspberry Pi or the maze. Or tap a button below!");
    for (var i = 0; i < PRIVATE.length; i++) if (PRIVATE[i].test(raw)) {
      return makeAnswer("Stop! 🙈 Please do not share your name, phone number, email, school or address here, or on any website. I do not need it, and I have not saved it. Ask me about robots instead!", "#/safety", "Read the safety rules");
    }
    for (i = 0; i < SAD.length; i++) if (t.indexOf(SAD[i]) !== -1) {
      return makeAnswer("I am only a small robot helper, but you matter a lot. 💙 Please talk to a parent, teacher or another grown-up you trust, right now. In India you can call CHILDLINE on 1098 (free, any time) or the emergency number 112.");
    }
    for (i = 0; i < UNSAFE.length; i++) if (has(t, UNSAFE[i])) {
      return makeAnswer("I cannot help with that. 🦺 I only help with safe learning about robots, drones, Arduino and Raspberry Pi. Remember: never touch plug points, batteries or propellers without a grown-up.", "#/safety", "Read the safety rules");
    }
    for (i = 0; i < RUDE.length; i++) if (has(t, RUDE[i])) {
      return makeAnswer("Let us use kind words. 😊 Ask me anything about robots, drones, Arduino or the maze!");
    }
    if (/^(hi|hello|hey|namaste|namaskar|good (morning|afternoon|evening)|hii+)( robo( dost)?)?$/.test(t)) {
      return makeAnswer("Hello! 👋 I am Robo Dost. Ask me: What is the maze for? How do I train it? What is greedy?");
    }
    if (/(thank|thanks|thank you|dhanyavaad|shukriya)/.test(t)) return makeAnswer("You are welcome! Keep learning and keep building. 🤖");
    if (/(who are you|your name|are you (a )?(robot|human|real))/.test(t)) return makeAnswer("I am Robo Dost, a small helper made for this website. I am not a person. I only know the lessons on this site.");

    /* Score the helper answers. Longer matching phrases count more. */
    var best = null, bestScore = 0;
    (KRL.faq || []).forEach(function (f) {
      var s = 0; f.keys.forEach(function (k) { if (has(t, k)) s += norm(k).length + 3; });
      if (s > bestScore) { bestScore = s; best = f; }
    });
    /* Also look through lesson titles and keywords. */
    var bestL = null, bestLS = 0;
    (KRL.lessons || []).forEach(function (l) {
      var s = 0; (l.keywords || []).forEach(function (k) { if (has(t, k)) s += norm(k).length + 2; });
      norm(l.title).split(" ").forEach(function (w) { if (w.length > 3 && has(t, w)) s += 2; });
      if (s > bestLS) { bestLS = s; bestL = l; }
    });
    var g = (KRL.glossary || []).filter(function (w) { return has(t, w[1].split(" (")[0].split(" / ")[0]); })[0];
    if (g && /^(what is|what's|whats|what are|meaning of|define|tell me about)\b/.test(t) && bestScore < 10) return makeAnswer(g[0] + " " + g[1] + ": " + g[2], "#/words", "Open the Word Book");
    if (best && bestScore >= bestLS && bestScore >= 5) return makeAnswer(best.a, best.link, "Show me");
    if (bestL && bestLS >= 5) {
      return makeAnswer(bestL.emoji + " " + bestL.title + ": " + bestL.goal + " First step: " + bestL.steps[0], "#/lesson/" + bestL.id, "Open this lesson");
    }
    /* Look in the word book. */
    if (g) return makeAnswer(g[0] + " " + g[1] + ": " + g[2], "#/words", "Open the Word Book");
    return makeAnswer("Hmm, I do not know that one. 🤔 I only know about robots, drones, Arduino, Raspberry Pi and the maze on this site. Try one of the buttons below, or ask a grown-up.");
  };

  /* ---------- Chat window ---------- */
  KRL.initBot = function () {
    var fab = document.getElementById("bot-fab"), box = document.getElementById("bot");
    var logEl = document.getElementById("bot-log"), form = document.getElementById("bot-form");
    var input = document.getElementById("bot-input"), chips = document.getElementById("bot-chips");
    if (!fab || !box) return;
    var CHIPS = ["What is the maze for?", "How do I train it?", "What is greedy?", "What is epsilon?", "What is a robot?", "Can I fly a drone?", "What is Arduino?", "What is Raspberry Pi?", "Which lessons are for my class?"];
    chips.innerHTML = "";
    CHIPS.forEach(function (c) { var b = document.createElement("button"); b.type = "button"; b.textContent = c; b.addEventListener("click", function () { ask(c); }); chips.appendChild(b); });

    function bubble(text, who, link, linkLabel) {
      var d = document.createElement("div"); d.className = "bubble " + (who === "me" ? "me" : "bot-b");
      var p = document.createElement("div"); p.textContent = text; d.appendChild(p);
      if (who !== "me") {
        var row = document.createElement("div"); row.className = "row"; row.style.gap = "6px";
        if (link) { var a = document.createElement("a"); a.href = link; a.textContent = "➜ " + (linkLabel || "Show me"); a.className = "say"; a.style.textDecoration = "none"; a.style.display = "inline-flex"; a.style.alignItems = "center"; a.addEventListener("click", function () { if (window.innerWidth < 700) close(); }); row.appendChild(a); }
        if (KRL.canSpeak && KRL.canSpeak()) { var s = document.createElement("button"); s.type = "button"; s.className = "say"; s.textContent = "🔊 Read aloud"; s.addEventListener("click", function () { KRL.speak(text); }); row.appendChild(s); }
        d.appendChild(row);
      }
      logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight;
    }
    function ask(q) {
      var isPrivate = /[a-z0-9._%+-]+@|\d{6,}|my name is|i live/i.test(q);
      bubble(isPrivate ? "(hidden to keep you safe)" : q, "me");
      var r = KRL.botReply(q);
      setTimeout(function () { bubble(r.text, "bot", r.link, r.linkLabel); }, 250);
    }
    function open() { box.hidden = false; fab.setAttribute("aria-expanded", "true"); fab.hidden = true; if (!logEl.children.length) bubble("Namaste! 👋 I am Robo Dost. I can explain the maze, how to train it, and what greedy means. Tap a button or type a question.", "bot"); setTimeout(function () { if (window.innerWidth > 700) input.focus(); }, 50); }
    function close() { box.hidden = true; fab.hidden = false; fab.setAttribute("aria-expanded", "false"); if (window.speechSynthesis) speechSynthesis.cancel(); }
    KRL.openBot = function (q) { open(); if (q) ask(q); };
    fab.addEventListener("click", open);
    document.getElementById("bot-close").addEventListener("click", close);
    form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim().slice(0, 160); if (!q) return; input.value = ""; ask(q); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  };
})();
