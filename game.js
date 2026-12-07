(() => {
  "use strict";

  const PASS_SCORE = 0.7;          // ต้องอ่านถูกอย่างน้อย 70% ถึงจะผ่าน
  const SHOW_TYPE_AFTER_FAILS = 3; // อ่านไม่ผ่านกี่ครั้งถึงจะให้เลือกพิมพ์แทนได้
  const ENDINGS_KEY = "sprich_endings";

  const $ = (id) => document.getElementById(id);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = "speechSynthesis" in window;

  const state = {
    nodeId: null,
    target: null,     // { de, th, next }
    fromChoices: null,
    fails: 0,
    listening: false,
    stats: { lines: 0, tries: 0, scoreSum: 0 },
  };

  // ---------------- เสียงพูด (Text-to-Speech) ----------------
  let deVoice = null;
  function pickVoice() {
    if (!canSpeak) return;
    const voices = speechSynthesis.getVoices();
    deVoice =
      voices.find((v) => v.lang === "de-DE" && /google|natural|premium|enhanced/i.test(v.name)) ||
      voices.find((v) => v.lang === "de-DE") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de")) ||
      null;
  }
  if (canSpeak) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text, rate = 0.95) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    if (deVoice) u.voice = deVoice;
    u.rate = rate;
    speechSynthesis.speak(u);
  }

  // ---------------- ตรวจคำพูด ----------------
  const NUMBERS = {
    0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "funf", 6: "sechs",
    7: "sieben", 8: "acht", 9: "neun", 10: "zehn", 11: "elf", 12: "zwolf", 60: "sechzig",
  };
  function words(s) {
    return s
      .toLowerCase()
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/-/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => NUMBERS[w] || w);
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function wordClose(t, h) {
    if (t === h) return true;
    const d = lev(t, h);
    if (t.length >= 8) return d <= 2;
    if (t.length >= 4) return d <= 1;
    return false;
  }
  // คืนค่า { score: 0..1, marks: [true/false ต่อคำในประโยคเป้าหมาย] }
  function scoreSpeech(target, heard) {
    const tokens = target.split(/\s+/).map(words); // คำตามที่แสดงบนจอ (เช่น "U-Bahn." -> ["u","bahn"])
    const hw = words(heard);
    const used = new Array(hw.length).fill(false);
    let hit = 0, total = 0;
    const marks = tokens.map((pieces) => {
      let all = true;
      pieces.forEach((t) => {
        total++;
        const i = hw.findIndex((h, k) => !used[k] && wordClose(t, h));
        if (i >= 0) { used[i] = true; hit++; } else all = false;
      });
      return all;
    });
    const wordScore = hit / Math.max(total, 1);
    const tj = tokens.flat().join(""), hj = hw.join("");
    const charScore = Math.max(0, 1 - lev(tj, hj) / Math.max(tj.length, hj.length, 1));
    return { score: Math.max(wordScore, charScore), marks };
  }

  // ---------------- แสดงผลแชท ----------------
  function addMsg(kind, opts) {
    const wrap = document.createElement("div");
    wrap.className = "msg " + kind;
    if (kind === "system") {
      wrap.innerHTML = `<div class="bubble"></div>`;
      wrap.querySelector(".bubble").textContent = opts.text;
    } else {
      const ch = kind === "me" ? { avatar: "🙂", name: "ฉัน" } : CHARACTERS[opts.speaker];
      wrap.innerHTML = `
        <div class="avatar"></div>
        <div class="bubble">
          <div class="name"></div>
          <div class="de"></div>
          <div class="th"></div>
        </div>`;
      wrap.querySelector(".avatar").textContent = ch.avatar;
      wrap.querySelector(".name").textContent = ch.name + (ch.role ? " · " + ch.role : "");
      wrap.querySelector(".de").textContent = opts.de;
      wrap.querySelector(".th").textContent = opts.th;
      if (kind === "npc" && canSpeak) {
        const b = document.createElement("button");
        b.className = "replay";
        b.title = "ฟังอีกครั้ง";
        b.textContent = "🔊";
        b.onclick = () => speak(opts.de);
        wrap.querySelector(".de").appendChild(b);
      }
    }
    $("chat").appendChild(wrap);
    $("chat").scrollTop = $("chat").scrollHeight;
  }

  function setScene(id) {
    const sc = SCENES[id];
    if (!sc) return;
    document.body.style.background = sc.bg;
    $("scene-title").textContent = sc.emoji + " " + sc.title;
    if (state.nodeId) addMsg("system", { text: sc.emoji + " ย้ายไปที่ " + sc.title });
  }

  // ---------------- ดำเนินเรื่อง ----------------
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  }

  function goTo(id) {
    const node = STORY[id];
    if (node.scene) setScene(node.scene);
    state.nodeId = id;
    hidePanels();

    if (node.ending) {
      setTimeout(() => showEnding(node.ending), 600);
      return;
    }
    addMsg("npc", { speaker: node.speaker, de: node.de, th: node.th });
    if ($("opt-autospeak").checked) speak(node.de);

    setTimeout(() => {
      if (node.choices) showChoices(node.choices);
      else showRead(node.reply, null);
    }, 400);
  }

  function hidePanels() {
    $("choices").classList.add("hidden");
    $("read-box").classList.add("hidden");
  }

  function showChoices(choices) {
    const box = $("choices");
    box.innerHTML = `<div class="label">🔀 เลือกคำตอบ (มีผลต่อตอนจบ!)</div>`;
    choices.forEach((c) => {
      const b = document.createElement("button");
      b.className = "choice";
      b.innerHTML = `<div class="de"></div><div class="th"></div>`;
      b.querySelector(".de").textContent = c.de;
      b.querySelector(".th").textContent = c.th;
      b.onclick = () => showRead(c, choices);
      box.appendChild(b);
    });
    box.classList.remove("hidden");
    $("read-box").classList.add("hidden");
  }

  function renderTargetWords(marks) {
    const el = $("read-de");
    el.innerHTML = "";
    state.target.de.split(/\s+/).forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "w" + (marks ? (marks[i] ? " ok" : " miss") : "");
      s.textContent = w;
      el.appendChild(s);
    });
  }

  function showRead(target, fromChoices) {
    state.target = target;
    state.fromChoices = fromChoices;
    state.fails = 0;
    $("choices").classList.add("hidden");
    renderTargetWords(null);
    $("read-th").textContent = target.th;
    setHeard("", "");
    $("type-input").value = "";
    const noMic = !SR;
    $("type-box").classList.toggle("hidden", !noMic);
    $("btn-show-type").classList.add("hidden");
    $("btn-mic").classList.toggle("hidden", noMic);
    $("btn-listen").classList.toggle("hidden", !canSpeak);

    // ปุ่มเลือกใหม่ (ถ้ามาจากตัวเลือก)
    let back = $("btn-rechoose");
    if (!back) {
      back = document.createElement("button");
      back.id = "btn-rechoose";
      back.className = "link-btn";
      back.textContent = "↩ เปลี่ยนตัวเลือก";
      back.onclick = () => { stopListening(); showChoices(state.fromChoices); };
      $("read-box").appendChild(back);
    }
    back.classList.toggle("hidden", !fromChoices);

    $("read-box").classList.remove("hidden");
  }

  function setHeard(text, cls) {
    const el = $("heard");
    el.textContent = text;
    el.className = "heard" + (cls ? " " + cls : "");
  }

  function evaluate(candidates) {
    state.stats.tries++;
    let best = { score: 0, marks: null, text: candidates[0] || "" };
    candidates.forEach((c) => {
      const r = scoreSpeech(state.target.de, c);
      if (r.score > best.score || !best.marks) best = { ...r, text: c };
    });
    renderTargetWords(best.marks);

    if (best.score >= PASS_SCORE) {
      const pct = Math.round(best.score * 100);
      setHeard(`✅ เยี่ยม! (${pct}%) “${best.text}”`, "ok");
      state.stats.lines++;
      state.stats.scoreSum += best.score;
      const target = state.target;
      setTimeout(() => {
        hidePanels();
        addMsg("me", { de: target.de, th: target.th });
        setTimeout(() => goTo(target.next), 500);
      }, 900);
    } else {
      state.fails++;
      const heardTxt = best.text ? `ได้ยินว่า: “${best.text}”` : "ไม่ได้ยินเสียง";
      setHeard(`❌ ${heardTxt} ลองอีกครั้งนะ (คำสีแดงคือคำที่ยังไม่ชัด)`, "bad");
      if (SR && state.fails >= SHOW_TYPE_AFTER_FAILS) $("btn-show-type").classList.remove("hidden");
    }
  }

  // ---------------- ไมโครโฟน (Speech Recognition) ----------------
  let rec = null;
  function stopListening() {
    if (rec) { try { rec.abort(); } catch (e) {} }
    rec = null;
    state.listening = false;
    $("btn-mic").classList.remove("listening");
    $("btn-mic").textContent = "🎤 พูด";
  }

  function startListening() {
    if (state.listening) { if (rec) rec.stop(); return; }
    if (canSpeak) speechSynthesis.cancel();

    rec = new SR();
    rec.lang = "de-DE";
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;

    let finals = [];
    let interim = "";
    state.listening = true;
    $("btn-mic").classList.add("listening");
    $("btn-mic").textContent = "⏹ กำลังฟัง...";
    setHeard("🎧 พูดได้เลย...", "");

    rec.onresult = (e) => {
      interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) {
          finals = Array.from(r).map((a) => a.transcript.trim());
        } else {
          interim += r[0].transcript;
        }
      }
      if (interim) setHeard("🎧 " + interim, "");
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setHeard("⚠️ เบราว์เซอร์ไม่อนุญาตให้ใช้ไมค์ กรุณากดอนุญาต หรือพิมพ์แทนได้", "bad");
        $("type-box").classList.remove("hidden");
        finals = null;
      } else if (e.error === "no-speech") {
        // ให้ไปจัดการตอน onend
      } else if (e.error !== "aborted") {
        setHeard("⚠️ ไมค์มีปัญหา (" + e.error + ") ลองใหม่อีกครั้ง", "bad");
        finals = null;
      }
    };
    rec.onend = () => {
      const wasActive = state.listening;
      stopListening();
      if (!wasActive || finals === null) return;
      const cands = finals.length ? finals : interim ? [interim] : [];
      evaluate(cands);
    };
    try {
      rec.start();
    } catch (e) {
      stopListening();
    }
  }

  // ---------------- ฉากจบ ----------------
  function getEndings() {
    try { return JSON.parse(localStorage.getItem(ENDINGS_KEY)) || []; } catch (e) { return []; }
  }
  function saveEnding(id) {
    const list = getEndings();
    if (!list.includes(id)) list.push(id);
    try { localStorage.setItem(ENDINGS_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function renderCollected(el) {
    const got = getEndings();
    const icons = ALL_ENDINGS.map((id) => {
      const node = Object.values(STORY).find((n) => n.ending && n.ending.id === id);
      const has = got.includes(id);
      return `<span class="${has ? "" : "locked"}" title="${has ? node.ending.title : "???"}">${node.ending.emoji}</span>`;
    }).join("");
    el.innerHTML = got.length
      ? `ฉากจบที่ปลดล็อกแล้ว ${got.length}/${ALL_ENDINGS.length}<div class="icons">${icons}</div>`
      : "";
  }

  function showEnding(ending) {
    saveEnding(ending.id);
    if ($("opt-autospeak").checked) speak("Ende. Danke fürs Spielen!");
    $("end-emoji").textContent = ending.emoji;
    $("end-title").textContent = ending.title;
    $("end-text").textContent = ending.text;
    const s = state.stats;
    const acc = s.lines ? Math.round((s.scoreSum / s.lines) * 100) : 0;
    $("end-stats").innerHTML = `
      <div><b>${s.lines}</b>ประโยคที่พูด</div>
      <div><b>${acc}%</b>ความแม่นยำเฉลี่ย</div>
      <div><b>${s.tries}</b>ครั้งที่ลองพูด</div>`;
    renderCollected($("end-collected"));
    showScreen("end-screen");
  }

  // ---------------- เริ่มเกม ----------------
  function startGame() {
    stopListening();
    state.nodeId = null;
    state.stats = { lines: 0, tries: 0, scoreSum: 0 };
    $("chat").innerHTML = "";
    document.body.classList.toggle("hide-th", !$("opt-showth").checked);
    showScreen("game-screen");
    goTo("start");
  }

  function goHome() {
    stopListening();
    if (canSpeak) speechSynthesis.cancel();
    document.body.style.background = "";
    renderCollected($("endings-collected"));
    showScreen("title-screen");
  }

  function submitTyped() {
    const v = $("type-input").value.trim();
    if (v) evaluate([v]);
  }

  // ปุ่มต่าง ๆ
  $("btn-start").onclick = startGame;
  $("btn-again").onclick = goHome;
  $("btn-home").onclick = goHome;
  $("btn-mic").onclick = startListening;
  $("btn-listen").onclick = () => state.target && speak(state.target.de, 0.8);
  $("btn-show-type").onclick = () => $("type-box").classList.remove("hidden");
  $("btn-type").onclick = submitTyped;
  $("type-input").addEventListener("keydown", (e) => { if (e.key === "Enter") submitTyped(); });
  $("opt-showth").onchange = () => document.body.classList.toggle("hide-th", !$("opt-showth").checked);

  if (!SR) {
    $("support-note").textContent =
      "⚠️ เบราว์เซอร์นี้ไม่รองรับการฟังเสียงพูด แนะนำให้เล่นบน Google Chrome / Edge / Safari (ระหว่างนี้พิมพ์ประโยคแทนได้)";
  }
  renderCollected($("endings-collected"));

  // สำหรับทดสอบ
  window.__sprich = { scoreSpeech, evaluate, goTo, state };
})();
