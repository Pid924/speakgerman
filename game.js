(() => {
  "use strict";

  const MARGIN = 0.12;              // ต้องใกล้ตัวเลือกที่พูดมากกว่าอีกตัวชัดเจน
  const SHOW_TYPE_AFTER_FAILS = 3;  // พูดไม่ผ่านกี่ครั้งถึงให้พิมพ์แทนได้
  const ENDINGS_KEY = "neu_in_berlin_endings";

  const $ = (id) => document.getElementById(id);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Brave มี webkitSpeechRecognition แต่ปิดบริการแปลงเสียงของ Google ไว้ ไมค์จะ error "network" ทุกครั้ง
  let IS_BRAVE = !!(navigator.brave);
  if (navigator.brave && navigator.brave.isBrave) navigator.brave.isBrave().then((b) => { IS_BRAVE = b; if (b) try { applyStaticTexts(); } catch (e) {} }).catch(() => {});

  // ======================= ภาษาคำแปล (ไทย / English / Nederlands) =======================
  let lang = "th";
  try { lang = localStorage.getItem("nib_lang") || ""; } catch (e) {}
  if (!LANGS[lang]) {
    const nav = (navigator.language || "").toLowerCase();
    lang = nav.startsWith("th") ? "th" : nav.startsWith("nl") ? "nl" : nav.startsWith("en") ? "en" : "th";
  }
  // ======================= บันทึกดีบัก (เปิดด้วย ?debug=1 หรือแตะเลขเวอร์ชัน 3 ครั้ง) =======================
  if (/[?&]debug=1/.test(location.search)) try { localStorage.setItem("nib_debug", "1"); } catch (e) {}
  if (/[?&]debug=0/.test(location.search)) try { localStorage.removeItem("nib_debug"); } catch (e) {}
  const DBG_T0 = Date.now();
  let dbgOn = false;
  try { dbgOn = localStorage.getItem("nib_debug") === "1"; } catch (e) {}
  function dbg(msg) {
    if (!dbgOn) return;
    let box = document.getElementById("dbg");
    if (!box) {
      box = document.createElement("div");
      box.id = "dbg";
      box.className = "dbg";
      box.onclick = () => box.classList.toggle("big");
      document.body.appendChild(box);
    }
    const line = `[${((Date.now() - DBG_T0) / 1000).toFixed(1)}] ${msg}`;
    box.textContent = (line + "\n" + box.textContent).slice(0, 6000);
  }
  function t(key, vars) {
    let s = (UI[lang] && UI[lang][key]) || UI.th[key];
    if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function trLine(id) { return lang === "th" ? STORY[id].th : TR[lang][id][0]; }
  function trOpt(id, i) { return lang === "th" ? STORY[id].options[i].th : TR[lang][id][i + 1]; }
  function trEnd(id) {
    const e = STORY[id].ending;
    return lang === "th" ? { title: e.title, text: e.text } : { title: TR[lang][id][0], text: TR[lang][id][1] };
  }
  function trRole(sp) { return lang === "th" ? CHARACTERS[sp].role : META[lang].roles[sp]; }
  function trScn(s) { return lang === "th" ? s.th : META[lang].scenarios[s.id]; }
  const endNodeId = (endingId) => Object.keys(STORY).find((k) => STORY[k].ending && STORY[k].ending.id === endingId);

  function applyStaticTexts() {
    document.documentElement.lang = lang;
    const q = (sel) => document.querySelector(sel);
    q(".subtitle").textContent = t("subtitle", { n: SCENARIOS.length });
    q(".howto").innerHTML = t("howto").map((x) => `<li>${x}</li>`).join("");
    q("#lbl-lang").textContent = t("lang");
    q("#lbl-showth").textContent = " " + t("showTr");
    q("#lbl-slow").textContent = " " + t("slow");
    q("#lbl-miss").textContent = t("missLbl");
    q("#lbl-time").textContent = t("timeLbl");
    q('#opt-miss option[value="auto"]').textContent = t("missAuto");
    document.querySelectorAll("#opt-miss option").forEach((o) => { if (o.value !== "auto") o.textContent = t("missN", { n: o.value }); });
    document.querySelectorAll("#opt-time option").forEach((o) => { o.textContent = t("secN", { n: o.value }); });
    q(".pick-label").textContent = t("pick");
    q(".answer-label").textContent = t("answerLabel");
    $("type-input").placeholder = t("typePh");
    $("btn-type").textContent = t("send");
    $("btn-show-type").textContent = t("showType");
    q(".end-label").textContent = t("endLabel");
    $("btn-retry").textContent = t("retry");
    $("btn-again").textContent = t("other");
    $("btn-replay").title = t("replay");
    $("mode-btn").textContent = t($("mode-btn").dataset.key);
    $("dlg-more").dataset.show = t("tapText");
    $("dlg-more").dataset.hide = t("tapHide");
    if (!state.listening) $("mic-hint").textContent = t("micIdle", { n: state.limit || 15 });
    $("support-note").textContent = !SR ? t("noSR") : IS_BRAVE ? t("noBrave") : "";
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("nib_lang", l); } catch (e) {}
    applyStaticTexts();
    renderScenarios();
  }
  const canSpeak = "speechSynthesis" in window;

  const state = {
    nodeId: null,
    node: null,
    scene: null,
    speaker: null,
    fails: 0,
    busy: false,
    listening: false,
    stats: { lines: 0, tries: 0, scoreSum: 0 },
  };

  // ======================= เสียงพูด (TTS) =======================
  // เลือกเสียงตามเพศของตัวละคร ถ้าเครื่องไม่มีเสียงผู้ชาย จะใช้เสียงปกติแต่ลด pitch ลง
  const MALE_RE = /(stefan|conrad|killian|florian|ralf|bernd|markus|martin|yannick|viktor|hans|jonas|kasper|male\b|männlich|-deg-|-deh-|-nfh-)/i;
  const FEMALE_RE = /(katja|amala|seraphina|louisa|hedda|anna|petra|helena|marlene|vicki|female|weiblich|google deutsch|-deb-|-dea-)/i;
  const voices = { m: null, f: null, any: null };
  function pickVoice() {
    if (!canSpeak) return;
    const de = speechSynthesis.getVoices().filter((x) => x.lang && x.lang.toLowerCase().replace("_", "-").startsWith("de"));
    const best = (list) => list.find((x) => /natural|online|premium|enhanced|neural/i.test(x.name)) || list[0] || null;
    voices.m = best(de.filter((x) => MALE_RE.test(x.name) || MALE_RE.test(x.voiceURI || "")));
    voices.f = best(de.filter((x) => FEMALE_RE.test(x.name) && !MALE_RE.test(x.name)));
    voices.any = best(de.filter((x) => x.lang === "de-DE")) || de[0] || null;
  }
  if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  let talkTimer = null;
  function setTalking(on) {
    $("char").classList.toggle("talking", on);
  }
  let speakToken = 0;
  function speak(text, { rate, talk = true, gender, old, onDone } = {}) {
    clearTimeout(talkTimer);
    const token = ++speakToken;
    let finished = false;
    const done = () => { if (finished || token !== speakToken) return; finished = true; if (onDone) onDone(); };
    const r = rate || ($("opt-slow").checked ? 0.75 : 0.95);
    // เผื่อ TTS ไม่ทำงาน ให้ปากขยับตามความยาวประโยค
    const fallbackMs = Math.min(9000, 600 + text.length * 65 / r);
    if (talk) { setTalking(true); talkTimer = setTimeout(() => setTalking(false), fallbackMs); }
    if (!canSpeak) { setTimeout(done, fallbackMs); return; }
    // กันเคส TTS ไม่ส่ง onend กลับมา (บางเครื่อง)
    setTimeout(done, fallbackMs * 1.6 + 3000);
    // iPhone: สั่ง cancel แล้ว speak ทันที เสียงมักหายไปเลย (โดยเฉพาะตอนเล่นใหม่)
    // จึงเว้นช่วงสั้น ๆ หลัง cancel ปลุก TTS ด้วย resume() และถ้าไม่เริ่มพูดใน 2 วินาที ให้ลองใหม่ 1 ครั้ง
    const busy = speechSynthesis.speaking || speechSynthesis.pending;
    if (busy) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    let voice = voices.any, pitch = 1;
    if (gender === "m") {
      if (voices.m) voice = voices.m;
      else pitch = 0.55; // ไม่มีเสียงผู้ชายในเครื่อง: ทำเสียงให้ทุ้มลง
    } else if (gender === "f") {
      voice = voices.f || voices.any;
      if (voice && MALE_RE.test(voice.name)) pitch = 1.3;
    }
    if (voice) u.voice = voice;
    // ตัวละครสูงวัย: เสียงทุ้มต่ำและพูดช้าลงอีก
    u.pitch = old ? Math.max(0.1, pitch * 0.7) : pitch;
    u.rate = old ? r * 0.85 : r;
    if (talk) {
      u.onstart = () => { clearTimeout(talkTimer); setTalking(true); talkTimer = setTimeout(() => setTalking(false), fallbackMs + 4000); };
      u.onend = u.onerror = () => { clearTimeout(talkTimer); setTalking(false); done(); };
    } else {
      u.onend = u.onerror = done;
    }
    let started = false;
    u.addEventListener("start", () => { started = true; dbg("เสียงอ่าน เริ่ม"); });
    u.addEventListener("end", () => dbg("เสียงอ่าน จบ"));
    u.addEventListener("error", (e) => dbg("เสียงอ่าน error " + e.error));
    const go = (retry) => {
      if (token !== speakToken) return;
      try { speechSynthesis.resume(); } catch (e) {}
      speechSynthesis.speak(u);
      dbg(retry ? "เสียงอ่าน ลองใหม่" : "เสียงอ่าน สั่งพูด");
      if (!retry) setTimeout(() => {
        if (started || token !== speakToken) return;
        dbg("เสียงอ่าน ไม่เริ่มใน 2 วิ → รีเซ็ตแล้วลองใหม่");
        try { speechSynthesis.cancel(); } catch (e) {}
        setTimeout(() => go(true), 150);
      }, 2000);
    };
    if (busy) setTimeout(() => go(false), 150); else go(false);
  }
  function stopSpeaking() {
    speakToken++;
    if (canSpeak) try { speechSynthesis.cancel(); } catch (e) {}
    clearTimeout(talkTimer);
    setTalking(false);
  }

  // ======================= ตรวจคำพูด =======================
  const NUMBERS = { 0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "funf", 6: "sechs", 7: "sieben",
    8: "acht", 9: "neun", 10: "zehn", 11: "elf", 12: "zwolf", 60: "sechzig" };
  function words(s) {
    return s.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[-']/g, " ").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean)
      .map((w) => NUMBERS[w] || w);
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function close(t, h) {
    if (t === h) return true;
    const d = lev(t, h);
    return t.length >= 8 ? d <= 2 : t.length >= 4 ? d <= 1 : false;
  }
  // score 0..1 และ marks ต่อคำที่แสดงบนจอ
  // รองรับคำที่เขียนติดกันแต่อ่านแยก (Apfelschorle → "apfel schorle")
  // และคำที่เขียนแยกแต่ระบบฟังได้เป็นคำเดียว (zu Fuß → "zufuss") ถ้าเป็นคำที่อยู่ติดกัน
  function scoreSpeech(target, heard) {
    const tokens = target.split(/\s+/).map(words);
    const flat = [], owner = [];
    tokens.forEach((pieces, ti) => pieces.forEach((w) => { flat.push(w); owner.push(ti); }));
    const hw = words(heard);
    const used = new Array(hw.length).fill(false);
    const got = new Array(flat.length).fill(false);
    const free = (k, n) => k + n <= hw.length && used.slice(k, k + n).every((u) => !u);
    for (let j = 0; j < flat.length; j++) {
      if (got[j]) continue;
      const t = flat[j];
      // 1) ตรงกันคำต่อคำ
      let i = hw.findIndex((h, k) => !used[k] && close(t, h));
      if (i >= 0) { used[i] = got[j] = true; continue; }
      // 2) คำเป้าหมาย 2-3 คำติดกัน ถูกฟังเป็นคำเดียว
      let done = false;
      for (let n = 2; n <= 3 && !done && j + n <= flat.length; n++) {
        const joined = flat.slice(j, j + n).join("");
        i = hw.findIndex((h, k) => !used[k] && close(joined, h));
        if (i >= 0) { used[i] = true; for (let q = j; q < j + n; q++) got[q] = true; done = true; }
      }
      if (done) continue;
      // 3) คำเป้าหมายคำเดียว ถูกอ่านแยกเป็น 2-3 คำที่อยู่ติดกัน
      for (let n = 2; n <= 3 && !done; n++) {
        for (let k = 0; k + n <= hw.length; k++) {
          if (!free(k, n) || !close(t, hw.slice(k, k + n).join(""))) continue;
          for (let q = k; q < k + n; q++) used[q] = true;
          got[j] = done = true;
          break;
        }
      }
    }
    const total = flat.length, hit = got.filter(Boolean).length;
    const marks = tokens.map((_, ti) => flat.every((_, j) => owner[j] !== ti || got[j]));
    const recall = hit / Math.max(total, 1);
    // ลงโทษถ้าพูดคำเกินมาเยอะ (เช่น อ่านทั้งสองตัวเลือก)
    const precision = hw.length ? used.filter(Boolean).length / hw.length : 0;
    const wordScore = recall * (0.75 + 0.25 * precision);
    const tj = tokens.flat().join(""), hj = hw.join("");
    const charScore = Math.max(0, 1 - lev(tj, hj) / Math.max(tj.length, hj.length, 1));
    return { score: Math.max(wordScore, charScore), marks, missing: total - hit, total };
  }
  // เวลาพูดตอบ: เริ่ม 15 วินาที พูดไม่ครบได้เพิ่มครั้งละ 5 วินาที สูงสุด 30 วินาที
  // ตั้งค่าได้ในหน้าแรก (จำไว้ในเครื่อง): เวลาเริ่มต้น และจำนวนคำที่พูดผิด/ขาดได้
  const SETTINGS_KEY = "nib_settings";
  let settings = { miss: "auto", time: 15 };
  try { settings = Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}); } catch (e) {}
  const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {} };
  const LIMIT_STEP = 5;
  let LIMIT_START = +settings.time || 15, LIMIT_MAX = Math.max(30, LIMIT_START * 2);
  // จำนวนคำที่ยอมให้ระบบฟังพลาดได้ (ประโยคยาว 10 คำขึ้นไป พลาดได้ 1 คำ)
  // อัตโนมัติ = ประโยค 10 คำขึ้นไปพลาดได้ 1 คำ · ตั้งเป็นตัวเลข = พลาดได้ตามนั้น แต่ต้องพูดถูกอย่างน้อยครึ่งประโยค
  const allowedMiss = (total) => settings.miss === "auto" ? Math.floor(total / 10) : Math.max(0, Math.min(+settings.miss, Math.floor(total / 2)));
  // หาว่าผู้เล่นพูดตัวเลือกไหน
  function matchOption(candidates, options) {
    const results = options.map((o) => {
      let best = { score: 0, marks: null, heard: "" };
      candidates.forEach((c) => {
        const r = scoreSpeech(o.de, c);
        if (r.score > best.score || !best.marks) best = { ...r, heard: c };
      });
      return best;
    });
    const order = results.map((r, i) => i).sort((a, b) => results[b].score - results[a].score);
    return { results, best: order[0], second: order[1] };
  }

  // ======================= โหมดวิดีโอ (เวอร์ชัน /video/) =======================
  // ถ้าหน้าเว็บกำหนด window.VIDEO_MODE = { base: "clips/" } ระบบจะหาไฟล์ clips/<nodeId>.mp4
  // แล้วเล่นวิดีโอ <nodeId>.mp4 แทนภาพวาด+เสียงสังเคราะห์ ถ้าไม่มีคลิป จะกลับไปใช้ภาพวาดเหมือนเดิม
  const VM = window.VIDEO_MODE || null;
  // ตรวจว่ามีไฟล์ <nodeId>.mp4 ในโฟลเดอร์ clips หรือไม่ (ไม่ต้องแก้ไฟล์อื่น แค่อัปโหลดคลิปก็ใช้ได้เลย)
  const clips = {};
  function probeClips() {
    if (!VM) return Promise.resolve();
    const ids = Object.keys(STORY).filter((id) => STORY[id].speaker && !(id in clips));
    return Promise.all(ids.map((id) =>
      fetch(VM.base + id + ".mp4", { method: "HEAD", cache: "no-cache" })
        .then((r) => { clips[id] = r.ok ? id + ".mp4" : null; })
        .catch(() => { clips[id] = null; })));
  }
  probeClips();
  // ======================= รูปหน้าปก =======================
  // อัปโหลดไฟล์ cover.jpg (หน้าแรก) และ cover_<เรื่อง>.jpg (การ์ดเลือกเรื่อง) ไว้ในโฟลเดอร์ video/clips
  // รองรับ .jpg .jpeg .png .webp ถ้ามีไฟล์ เกมจะแสดงรูปนั้นแทนภาพวาดเอง
  const COVER_BASE = VM ? VM.base : "video/clips/";
  const covers = {};
  function findCover(name) {
    const exts = ["jpg", "jpeg", "png", "webp"];
    const tryExt = (i) => i >= exts.length ? Promise.resolve(null) :
      fetch(COVER_BASE + name + "." + exts[i], { method: "HEAD", cache: "no-cache" })
        .then((r) => (r.ok ? COVER_BASE + name + "." + exts[i] : tryExt(i + 1)))
        .catch(() => null);
    return tryExt(0);
  }
  function probeCovers() {
    const names = ["cover"].concat(SCENARIOS.map((sc) => "cover_" + sc.id));
    names.forEach((n) => findCover(n).then((url) => {
      if (!url) return;
      covers[n] = url;
      if (n === "cover") applyTitleCover();
      else renderScenarios();
    }));
  }
  function applyTitleCover() {
    if (!covers.cover) return;
    $("title-bg").innerHTML = `<img class="cover-img" src="${covers.cover}" alt="">`;
    $("title-char").classList.add("hidden");
  }
  function clipFor(id) { return VM && clips[id] ? VM.base + clips[id] : null; }
  function playClip(src, onDone) {
    let v = $("npc-video");
    if (!v) {
      v = document.createElement("video");
      v.id = "npc-video";
      v.className = "npc-video";
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.preload = "auto";
      $("stage").appendChild(v);
    }
    const fit = () => v.classList.toggle("portrait", v.videoHeight > v.videoWidth);
    v.onloadedmetadata = fit;
    if (!v.src.endsWith(src)) { v.classList.remove("portrait"); v.src = src; }
    else if (v.readyState >= 1) fit();
    v.currentTime = 0;
    v.onended = onDone || null;
    v.classList.remove("hidden");
    $("stage").classList.add("has-video");
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
  }
  function hideClip() {
    const v = $("npc-video");
    if (v) { v.pause(); v.classList.add("hidden"); }
    $("stage").classList.remove("has-video");
  }

  // ======================= ฉาก & ตัวละคร =======================
  function setScene(id) {
    if (state.scene === id) return;
    state.scene = id;
    const sc = ART.SCENES[id];
    $("bg").innerHTML = sc.bg;
    $("fg").innerHTML = sc.fg;
    $("stage").style.background = sc.sky;
    $("scene-tag").textContent = "📍 " + SCENE_NAMES[id];
  }
  function setSpeaker(id) {
    if (state.speaker === id) return;
    state.speaker = id;
    const layer = $("char");
    layer.classList.remove("enter");
    layer.innerHTML = ART.CHAR_SVG[id] || "";
    void layer.offsetWidth;
    layer.classList.add("enter");
  }

  // ======================= ดำเนินเรื่อง =======================
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
  }

  function goTo(id) {
    let node = STORY[id];
    // โหนดตัดสินเส้นทาง (เช่น เลือกฉากจบตามคะแนนความเป็นมิตร)
    while (node.route) { id = node.route(state.vars); node = STORY[id]; }
    state.nodeId = id;
    state.node = node;
    state.fails = 0;
    if (node.scene) setScene(node.scene);
    if (node.ending) { showEnding(node); return; }

    setSpeaker(node.speaker);
    const ch = CHARACTERS[node.speaker];
    $("nametag").innerHTML = `${ch.name}<small>${trRole(node.speaker)}</small>`;
    $("dlg-de").textContent = node.de;
    $("dlg-th").textContent = trLine(id);
    $("dialog").classList.remove("me");
    renderOptions(node.options, null);
    setFeedback("", "");
    $("type-input").value = "";
    $("btn-show-type").classList.add("hidden");
    $("type-box").classList.toggle("hidden", !!SR);
    state.busy = false;
    $("btn-mic").disabled = false;
    state.limit = LIMIT_START;
    setMicUI(false);
    $("dialog").classList.add("collapsed");
    sayLine();
  }
  // ตัวละครพูดประโยคของโหนดปัจจุบัน (ผู้เล่นกด 🎤 เองเพื่อเริ่มพูด เพราะมือถือหลายรุ่นไม่ยอมเปิดไมค์ถ้าไม่ได้กด)
  function sayLine() {
    const id = state.nodeId, node = state.node;
    endMic();
    const clip = clipFor(id);
    if (clip) stopSpeaking(); else hideClip();
    // รอให้ไมค์รอบก่อนปิดสนิทก่อน แล้วค่อยให้ตัวละครพูด (กันบั๊กเสียงชนไมค์บน iPhone)
    const t0 = Date.now();
    const say = () => {
      if (state.nodeId !== id) return;
      if (dying && Date.now() - t0 < 1500) { setTimeout(say, 80); return; }
      if (clip) playClip(clip);
      else speak(node.de, { gender: CHARACTERS[node.speaker].gender, old: CHARACTERS[node.speaker].old });
    };
    setTimeout(say, clip ? 0 : 350);
  }

  function renderOptions(options, match) {
    const box = $("options");
    box.innerHTML = "";
    options.forEach((o, i) => {
      const el = document.createElement("div");
      el.className = "opt";
      if (match) {
        if (match.chosen === i) el.classList.add("chosen");
        else if (match.chosen != null) el.classList.add("faded");
        else if (match.best === i) el.classList.add("closest");
      }
      el.innerHTML = `<div class="letter">${"ABCD"[i]}</div><div class="body"><div class="opt-de"></div><div class="opt-th"></div></div>`;
      const de = el.querySelector(".opt-de");
      const marks = match && (match.chosen === i || (match.chosen == null && match.best === i)) ? match.results[i].marks : null;
      o.de.split(/\s+/).forEach((w, k) => {
        const s = document.createElement("span");
        s.className = "w" + (marks ? (marks[k] ? " ok" : " miss") : "");
        s.textContent = w;
        de.appendChild(s);
        de.appendChild(document.createTextNode(" "));
      });
      if (canSpeak) {
        const b = document.createElement("button");
        b.className = "mini";
        b.title = t("sample");
        b.textContent = "🔈";
        b.onclick = (e) => { e.stopPropagation(); endMic(); speak(o.de, { rate: 0.8, talk: false }); };
        de.appendChild(b);
      }
      // มือถือ: คำแปลซ่อนไว้ แตะ 🌐 (หรือแตะการ์ด) เพื่อดู
      const tb = document.createElement("button");
      tb.className = "mini tr-btn";
      tb.title = t("showTr");
      tb.textContent = "🌐";
      de.appendChild(tb);
      el.onclick = (e) => { if (!e.target.closest(".mini:not(.tr-btn)")) el.classList.toggle("show-th"); };
      el.querySelector(".opt-th").textContent = trOpt(state.nodeId, i);
      box.appendChild(el);
    });
  }

  function setFeedback(text, cls) {
    const el = $("feedback");
    el.textContent = text;
    el.className = "feedback" + (cls ? " " + cls : "");
  }

  function evaluate(candidates) {
    if (state.busy) return;
    const node = state.node;
    state.stats.tries++;
    candidates = candidates.filter(Boolean);
    if (!candidates.length) {
      state.fails++;
      setFeedback(t("noSound"), "bad");
      afterFail();
      return false;
    }
    const m = matchOption(candidates, node.options);
    const top = m.results[m.best], second = m.results[m.second];
    const heard = top.heard;

    const complete = top.missing <= allowedMiss(top.total);
    if (complete && top.score - second.score >= MARGIN) {
      state.busy = true;
      $("btn-mic").disabled = true;
      const opt = node.options[m.best];
      state.vars.nett = (state.vars.nett || 0) + (opt.add || 0);
      state.stats.lines++;
      state.stats.scoreSum += Math.min(1, top.score);
      renderOptions(node.options, { ...m, chosen: m.best });
      setFeedback(t("ok", { a: top.total - top.missing, b: top.total }), "ok");
      $("dialog").classList.add("me");
      $("nametag").textContent = t("you");
      $("dlg-de").textContent = opt.de;
      $("dlg-th").textContent = trOpt(state.nodeId, m.best);
      $("char").classList.add("happy");
      setTimeout(() => $("char").classList.remove("happy"), 1100);
      setTimeout(() => goTo(opt.next), 1900);
      return true;
    } else {
      state.fails++;
      renderOptions(node.options, { ...m, chosen: null });
      if (complete) {
        setFeedback(t("both"), "bad");
      } else if (top.score < 0.3) {
        setFeedback(t("noMatch", { h: heard }), "bad");
      } else {
        setFeedback(t("missing", { n: top.missing }), "bad");
      }
      afterFail();
      return false;
    }
  }
  function afterFail() {
    if (SR && state.fails >= SHOW_TYPE_AFTER_FAILS) $("btn-show-type").classList.remove("hidden");
  }

  // ======================= ไมโครโฟน =======================
  // ตัวละครพูดจบ → เริ่มฟังเองพร้อมนับถอยหลัง ตรวจคำตอบสดระหว่างพูด พูดครบเมื่อไหร่ไปต่อทันที
  // หมดเวลาแล้วยังไม่ครบ → พูดใหม่ในหน้าเดิม เวลาเพิ่ม +5 วิ (สูงสุด 30 วิ) · กด ⏹ = ตรวจทันที
  let rec = null;
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let dying = null; // ตัวฟังเสียงรอบก่อนที่กำลังปิด
  let mic = null; // { done: [], session: "", stopping: false, fatal: false }

  function joinSegments(results) {
    // Chrome บน Android บางรุ่นส่งข้อความสะสมซ้ำ จึงตัดส่วนที่ซ้ำออก
    const segs = [];
    for (let i = 0; i < results.length; i++) {
      const t = results[i][0].transcript.trim();
      if (!t) continue;
      const prev = segs[segs.length - 1];
      if (prev && t.toLowerCase().startsWith(prev.toLowerCase())) segs[segs.length - 1] = t;
      else segs.push(t);
    }
    return segs.join(" ");
  }
  function micText() {
    return mic ? mic.done.concat(mic.session ? [mic.session] : []).join(" ").trim() : "";
  }
  function setMicUI(on) {
    state.listening = on;
    $("btn-mic").classList.toggle("listening", on);
    $("btn-mic").querySelector(".mic-icon").textContent = on ? "⏹" : "🎤";
    $("mic-hint").textContent = on ? t("micOn") : t(state.fails ? "micRetry" : "micIdle", { n: state.limit || LIMIT_START });
    $("mic-timer").classList.toggle("hidden", !on);
  }
  function showLive() {
    const said = micText();
    setFeedback(said ? "🎧 " + said : t("listening"), "");
  }

  let recN = 0;
  function openRecognizer() {
    rec = new SR();
    const n = ++recN, me = rec;
    dbg(`ไมค์#${n} สร้างใหม่`);
    me.onaudiostart = () => dbg(`ไมค์#${n} audiostart`);
    me.onspeechstart = () => dbg(`ไมค์#${n} speechstart`);
    rec.lang = "de-DE";
    rec.interimResults = true;
    rec.continuous = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => { dbg(`ไมค์#${n} result "${joinSegments(e.results).slice(-40)}"`); if (mic) { mic.session = joinSegments(e.results); showLive(); liveCheck(); } };
    rec.onerror = (e) => {
      dbg(`ไมค์#${n} ERROR ${e.error}`);
      if (!mic) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        mic.fatal = t("micDenied");
        $("type-box").classList.remove("hidden");
      } else if (e.error === "network") {
        mic.fatal = IS_BRAVE ? t("noBrave") : t("micNet");
        if (IS_BRAVE) $("type-box").classList.remove("hidden");
      } else if (e.error === "audio-capture") {
        mic.fatal = t("micNone");
      }
      else if (e.error !== "no-speech" && e.error !== "aborted") mic.lastErr = e.error;
      // no-speech / aborted: ไม่ต้องทำอะไร ให้ onend เริ่มฟังใหม่
    };
    rec.onstart = () => { dbg(`ไมค์#${n} onstart`); if (mic) mic.active = true; };
    rec.onend = () => {
      dbg(`ไมค์#${n} onend`);
      if (!mic) return;
      mic.active = false;
      if (mic.session) { mic.done.push(mic.session); mic.session = ""; }
      if (mic.fatal) { const msg = mic.fatal; endMic(); setFeedback(msg, "bad"); return; }
      if (mic.stopping) { finishMic(); return; }
      // iPhone: เปิดไมค์ใหม่เองโดยไม่ได้กดไม่ได้ จึงตรวจคำตอบเลย ถ้าไม่ครบให้กด 🎤 อีกครั้ง
      if (IS_IOS) { finishMic(); return; }
      // ผู้เล่นยังไม่กดหยุด: ฟังต่อ
      mic.restarts++;
      if (mic.restarts > 200) { finishMic(); return; }
      setTimeout(restartRecognizer, 150);
    };
  }
  // มือถือบางรุ่นเริ่มไมค์ใหม่ไม่ติดในครั้งแรก จึงลองซ้ำหลายครั้ง
  function restartRecognizer(tries = 0) {
    if (!mic || mic.stopping) return;
    try { openRecognizer(); rec.start(); dbg("start() (เริ่มใหม่อัตโนมัติ)"); }
    catch (err) { dbg("start() พัง: " + err.name + " " + err.message); if (tries < 5) setTimeout(() => restartRecognizer(tries + 1), 300); }
  }
  // ส่งคำตอบ (กันเรียกซ้ำ)
  function finishMic() {
    if (!mic) return;
    clearTimeout(mic.stopTimer);
    const text = micText();
    dbg(`ตรวจคำตอบ: "${text.slice(-40)}"`);
    const err = mic.lastErr;
    endMic(true);
    if (evaluate(text ? [text] : [])) return;
    if (!text && err) setFeedback(t("noSound") + " (" + err + ")", "bad");
    // พูดไม่ครบ: กด 🎤 พูดใหม่ในหน้าเดิม ได้เวลาเพิ่มอีก 5 วินาที (สูงสุด 30 วินาที)
    state.limit = Math.min(LIMIT_MAX, state.limit + LIMIT_STEP);
    setMicUI(false);
  }
  // ตรวจระหว่างพูด: ถ้าพูดครบแล้วไปหน้าถัดไปทันที
  function liveCheck() {
    if (!mic || mic.stopping || state.busy) return;
    const said = micText();
    if (!said) return;
    const m = matchOption([said], state.node.options);
    const top = m.results[m.best], second = m.results[m.second];
    if (top.missing <= allowedMiss(top.total) && top.score - second.score >= MARGIN) {
      mic.stopping = true;
      finishMic();
    }
  }
  // นับถอยหลัง
  function startTimer() {
    mic.deadline = Date.now() + state.limit * 1000;
    const tick = () => {
      if (!mic || mic.stopping) return;
      const left = Math.max(0, mic.deadline - Date.now());
      $("mic-timer").style.setProperty("--p", (left / (state.limit * 1000)).toFixed(3));
      $("mic-hint").textContent = t("timeLeft", { s: Math.ceil(left / 1000), n: state.limit });
      if (left <= 0) { mic.stopping = true; finishMic(); }
    };
    tick();
    mic.tick = setInterval(tick, 200);
  }

  // soft = ปิดไมค์แบบนุ่มนวลด้วย stop() (ใช้ตอนตรวจคำตอบ) แทน abort()
  // iPhone: ถ้า abort() กลางคัน แล้วเล่นเสียงตัวละครต่อทันที ไมค์รอบถัดไปจะเปิดแต่ไม่ได้ยินอะไรเลย
  function endMic(soft) {
    if (mic) { clearTimeout(mic.stopTimer); clearInterval(mic.tick); }
    mic = null;
    if (rec) {
      const old = rec;
      old.onstart = old.onresult = old.onerror = null;
      dying = old;
      old.onend = () => { if (dying === old) dying = null; };
      setTimeout(() => { if (dying === old) dying = null; }, 1500);
      // ออกจาก event handler ก่อนค่อยสั่งปิด
      setTimeout(() => { dbg(soft === true ? "สั่ง stop()" : "สั่ง abort()"); try { soft === true ? old.stop() : old.abort(); } catch (e) { if (dying === old) dying = null; } }, 0);
    }
    rec = null;
    setMicUI(false);
  }
  const stopListening = endMic;

  // iPhone: เปิดระบบเสียง (Web Audio) ค้างไว้ตลอดเกม เล่นความเงียบวนไปเรื่อย ๆ
  // เกม Speak English Adventure (Godot) มี AudioContext ทำงานตลอด และไมค์ใช้ได้ทุกรอบบน iPhone
  // จึงทำแบบเดียวกัน เพื่อไม่ให้เสียงอ่านของตัวละครไปปิดระบบเสียงจนไมค์รอบถัดไปไม่ได้ยิน
  let keepCtx = null;
  function audioKeepAlive() {
    try {
      if (!keepCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        keepCtx = new AC();
        const buf = keepCtx.createBuffer(1, keepCtx.sampleRate, keepCtx.sampleRate); // 1 วินาที เงียบ
        const src = keepCtx.createBufferSource();
        src.buffer = buf; src.loop = true;
        src.connect(keepCtx.destination);
        src.start(0);
        dbg("เปิดระบบเสียงค้างไว้ (AudioContext)");
      }
      if (keepCtx.state !== "running") keepCtx.resume().then(() => dbg("AudioContext " + keepCtx.state)).catch(() => {});
    } catch (e) { dbg("AudioContext พัง: " + e.message); }
  }
  function startListening() {
    audioKeepAlive();
    dbg(`กด🎤 busy=${state.busy} mic=${!!mic} dying=${!!dying} tts=${canSpeak && speechSynthesis.speaking}`);
    if (state.busy) return;
    if (!SR) { $("type-box").classList.remove("hidden"); $("type-input").focus(); return; }
    if (mic) {
      // กดครั้งที่สอง = หยุดแล้วส่งคำตอบ
      if (mic.stopping) return;
      mic.stopping = true;
      $("mic-hint").textContent = t("checking");
      // ถ้าไมค์อยู่ระหว่างเริ่มใหม่ หรือมือถือไม่ส่ง onend กลับมา ให้ส่งคำตอบเองภายใน 1.2 วินาที (กันค้าง)
      if (!mic.active || !rec) { finishMic(); return; }
      mic.stopTimer = setTimeout(finishMic, 1200);
      try { rec.stop(); } catch (e) { finishMic(); }
      return;
    }
    stopSpeaking();
    const v = $("npc-video"); if (v) v.pause();
    // รอบที่พูดใหม่: คงคำที่ขาด (สีแดง) ไว้ให้เห็น
    const retry = state.fails > 0;
    if (!retry) renderOptions(state.node.options, null);
    mic = { done: [], session: "", stopping: false, fatal: null, restarts: 0, active: false, stopTimer: null, tick: null };
    setMicUI(true);
    if (!retry) showLive();
    startTimer();
    // มือถือ Android: ถ้าตัวฟังเสียงรอบก่อนยังปิดไม่เสร็จ แล้วเริ่มตัวใหม่ทันที ตัวใหม่จะไม่ได้ยินอะไรเลย
    // จึงรอให้ตัวเก่าปิดสนิทก่อน (สูงสุด 1 วินาที)
    const m = mic, t0 = Date.now();
    const go = () => {
      if (mic !== m) return;
      if (dying && !IS_IOS && Date.now() - t0 < 1000) { setTimeout(go, 80); return; }
      dying = null;
      openRecognizer();
      try { rec.start(); dbg("start() จากการกด"); } catch (e) { dbg("start() พัง: " + e.name + " " + e.message); setTimeout(() => restartRecognizer(1), 300); }
    };
    go();
  }

  // ======================= ฉากจบ =======================
  function getEndings() {
    try { return JSON.parse(localStorage.getItem(ENDINGS_KEY)) || []; } catch (e) { return []; }
  }
  function saveEnding(id) {
    const l = getEndings();
    if (!l.includes(id)) l.push(id);
    try { localStorage.setItem(ENDINGS_KEY, JSON.stringify(l)); } catch (e) {}
  }
  function renderCollected(el, scn) {
    const got = getEndings().filter((id) => scn.endings.includes(id));
    const icons = scn.endings.map((id) => {
      const n = Object.values(STORY).find((x) => x.ending && x.ending.id === id);
      const has = got.includes(id);
      return `<span class="${has ? "" : "locked"}" title="${has ? trEnd(endNodeId(id)).title : "???"}">${n.ending.emoji}</span>`;
    }).join("");
    el.innerHTML = got.length ? `${t("unlocked", { a: got.length, b: scn.endings.length })}<div class="icons">${icons}</div>` : "";
  }

  function showEnding(node) {
    hideClip();
    const e = node.ending;
    saveEnding(e.id);
    stopListening();
    setTimeout(() => {
      speak("Ende. Danke fürs Spielen!", { talk: false });
      $("end-bg").innerHTML = ART.SCENES[node.scene || state.scene].bg;
      $("end-emoji").textContent = e.emoji;
      const te = trEnd(state.nodeId);
      $("end-title").textContent = te.title;
      $("end-text").textContent = te.text;
      const s = state.stats;
      const acc = s.lines ? Math.round((s.scoreSum / s.lines) * 100) : 0;
      $("end-stats").innerHTML = `<div><b>${s.lines}</b>${t("stLines")}</div><div><b>${acc}%</b>${t("stAcc")}</div><div><b>${s.tries}</b>${t("stTries")}</div>`;
      renderCollected($("end-collected"), state.scenario);
      showScreen("end-screen");
    }, 400);
  }

  // ======================= เริ่มเกม =======================
  function renderScenarios() {
    const got = getEndings();
    const box = $("scenario-list");
    box.innerHTML = "";
    SCENARIOS.forEach((s) => {
      const n = s.endings.filter((id) => got.includes(id)).length;
      const b = document.createElement("button");
      b.className = "scn";
      const cv = covers["cover_" + s.id];
      if (cv) { b.classList.add("has-cover"); b.style.backgroundImage = `url("${cv}")`; }
      b.innerHTML = `<div class="e">${s.emoji}</div><div class="t">${s.title}</div><div class="s">${trScn(s)}</div><div class="p">${t("endingsN", { a: n, b: s.endings.length })}</div>`;
      b.onclick = () => startGame(s);
      box.appendChild(b);
    });
  }

  let ttsUnlocked = false;
  function startGame(scn) {
    state.scenario = scn;
    stopListening();
    state.scene = null;
    state.speaker = null;
    state.stats = { lines: 0, tries: 0, scoreSum: 0 };
    state.vars = { nett: 0 };
    document.body.classList.toggle("hide-th", !$("opt-showth").checked);
    showScreen("game-screen");
    audioKeepAlive();
    // iOS ต้องปลุก TTS จากการกดครั้งแรก (ทำครั้งเดียวต่อการเปิดหน้า ประโยคว่างทำให้คิวเสียงค้างตอนเล่นใหม่ได้)
    if (canSpeak && !ttsUnlocked) {
      ttsUnlocked = true;
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      speechSynthesis.speak(u);
    }
    goTo(scn.start);
  }
  function goHome() {
    hideClip();
    stopListening();
    stopSpeaking();
    renderScenarios();
    showScreen("title-screen");
  }
  function submitTyped() {
    const v = $("type-input").value.trim();
    if (v) evaluate([v]);
  }

  $("btn-retry").onclick = () => startGame(state.scenario);
  $("btn-again").onclick = goHome;
  $("btn-home").onclick = goHome;
  $("btn-mic").onclick = startListening;
  $("opt-miss").value = settings.miss;
  $("opt-time").value = String(settings.time);
  $("opt-miss").onchange = () => { settings.miss = $("opt-miss").value; saveSettings(); };
  $("opt-time").onchange = () => {
    settings.time = +$("opt-time").value; saveSettings();
    LIMIT_START = settings.time; LIMIT_MAX = Math.max(30, LIMIT_START * 2);
    applyStaticTexts();
  };
  // มือถือ: ข้อความของตัวละครซ่อนไว้ก่อน แตะกล่องเพื่อคลี่/ซ่อน
  $("dialog").onclick = (e) => { if (!e.target.closest("#btn-replay")) $("dialog").classList.toggle("collapsed"); };
  $("btn-replay").onclick = () => {
    if (!state.node) return;
    const clip = clipFor(state.nodeId);
    if (state.busy) return;
    sayLine();
  };
  $("btn-show-type").onclick = () => { $("type-box").classList.remove("hidden"); $("type-input").focus(); };
  $("btn-type").onclick = submitTyped;
  $("type-input").addEventListener("keydown", (e) => { if (e.key === "Enter") submitTyped(); });
  $("opt-showth").onchange = () => document.body.classList.toggle("hide-th", !$("opt-showth").checked);

  // เลขเวอร์ชัน (แก้พร้อมกับ ?v= ใน index.html และ video/index.html ทุกครั้งที่อัปเดต)
  const VERSION = "3.1";
  const VERSION_DATE = "12 Dec 2026";
  $("version").textContent = `v${VERSION} · ${VERSION_DATE}${VM ? " · 🎬" : ""}${dbgOn ? " · debug" : ""}`;
  // แตะเลขเวอร์ชัน 3 ครั้ง = เปิด/ปิดบันทึกดีบัก
  let vTaps = 0, vTimer = null;
  $("version").onclick = () => {
    vTaps++; clearTimeout(vTimer); vTimer = setTimeout(() => (vTaps = 0), 800);
    if (vTaps >= 3) {
      vTaps = 0; dbgOn = !dbgOn;
      try { dbgOn ? localStorage.setItem("nib_debug", "1") : localStorage.removeItem("nib_debug"); } catch (e) {}
      $("version").textContent = `v${VERSION} · ${VERSION_DATE}${VM ? " · 🎬" : ""}${dbgOn ? " · debug" : ""}`;
      const b = document.getElementById("dbg"); if (b && !dbgOn) b.remove();
    }
  };
  dbg(`เริ่ม · iOS=${IS_IOS} · SR=${!!SR} · ${navigator.userAgent.slice(0, 90)}`);
  // หน้าแรก: ฉากคาเฟ่ + ลีนา
  $("title-bg").innerHTML = ART.SCENES.cafe.bg;
  $("title-char").innerHTML = ART.CHAR_SVG.lena;
  document.querySelectorAll(".lang-btn").forEach((b) => { b.onclick = () => setLang(b.dataset.lang); });
  applyStaticTexts();
  renderScenarios();
  probeCovers();

  window.__game = { scoreSpeech, matchOption, evaluate, goTo, state };
})();
