// =====================================================================
//  ภาพฉากและตัวละคร (SVG + CSS animation) วาดด้วยโค้ดทั้งหมด ไม่ต้องใช้ไฟล์รูป
// =====================================================================

const ART = (() => {
  // ---------------------------------------------------------------- ตัวละคร
  const TORSO_SLIM = "M24 420 C24 334 60 306 120 302 C180 306 216 334 216 420Z";
  const TORSO_FAT = "M-36 420 C-40 312 40 286 120 284 C200 286 280 312 276 420Z";
  function outfit(o) {
    const TORSO = o.fat ? TORSO_FAT : TORSO_SLIM;
    switch (o.outfit) {
      case "vest":
        return `<path d="${TORSO}" fill="#a5d8ff"/>
         <path d="${o.fat ? "M-6 420 C-6 340 50 312 96 304 L120 360 L144 304 C190 312 246 340 246 420Z" : "M30 420 C26 350 60 318 96 304 L120 360 L144 304 C180 318 214 350 210 420Z"}" fill="#8b5a2b"/>
         <g stroke="#6f4520" stroke-width="3" opacity=".6">${[60, 80, 100, 140, 160, 180].map((x) => `<line x1="${x}" y1="330" x2="${x}" y2="420"/>`).join("")}</g>
         <path d="M96 304 L120 360 L144 304" fill="none" stroke="#6f4520" stroke-width="4"/>
         ${[372, 392, 412].map((y) => `<circle cx="120" cy="${y}" r="4" fill="#f1e3c8"/>`).join("")}
         <path d="M102 300 L120 316 L138 300" fill="#e7f5ff"/>
         ${o.fat ? `<ellipse cx="120" cy="410" rx="150" ry="70" fill="#8b5a2b"/><path d="M-10 380 Q120 330 250 380" stroke="#6f4520" stroke-width="4" fill="none" opacity=".5"/><path d="M120 360 L120 420" stroke="#6f4520" stroke-width="4"/>${[380, 400].map((y) => `<circle cx="120" cy="${y}" r="4" fill="#f1e3c8"/>`).join("")}` : ""}`;
      case "uniform":
        return `<path d="${TORSO}" fill="#1d2d5c"/>
         <path d="M98 302 L120 360 L142 302Z" fill="#f1f3f5"/>
         <path d="M114 312 L126 312 L130 372 L120 384 L110 372Z" fill="#c92a2a"/>
         <path d="M98 302 L120 360 L84 330Z M142 302 L120 360 L156 330Z" fill="#16244a"/>
         <rect x="152" y="350" width="30" height="20" rx="3" fill="#e9ecef"/>
         <rect x="156" y="355" width="22" height="3" fill="#adb5bd"/><rect x="156" y="361" width="16" height="3" fill="#adb5bd"/>
         <circle cx="120" cy="396" r="4" fill="#f2c94c"/>`;
      case "coat":
        return `<path d="${TORSO}" fill="#f8f9fa"/>
         <path d="M96 302 L120 350 L144 302Z" fill="#4dabf7"/>
         <path d="M96 302 L120 372 L120 420 L112 420 L82 336Z M144 302 L120 372 L120 420 L128 420 L158 336Z" fill="#e9ecef"/>
         <path d="M92 306 C80 350 96 380 120 380 C144 380 160 350 148 306" stroke="#495057" stroke-width="5" fill="none"/>
         <circle cx="120" cy="384" r="9" fill="#adb5bd" stroke="#495057" stroke-width="3"/>
         <rect x="150" y="384" width="34" height="8" rx="3" fill="#4dabf7"/>
         <rect x="154" y="376" width="4" height="22" rx="2" fill="#343a40"/>`;
      case "cardigan":
        return `<path d="${TORSO}" fill="#9c36b5"/>
         <path d="M96 302 L120 380 L144 302Z" fill="#fff4e6"/>
         <path d="M120 380 L120 420" stroke="#862e9c" stroke-width="4"/>
         <circle cx="128" cy="392" r="3.5" fill="#f3d9fa"/><circle cx="128" cy="410" r="3.5" fill="#f3d9fa"/>
         <g fill="#fff" stroke="#dee2e6">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const t = i / 6; const x = 100 + 40 * t; const y = 308 + 26 * Math.sin(Math.PI * t); return `<circle cx="${x}" cy="${y}" r="4"/>`; }).join("")}</g>`;
      case "suit":
        return `<path d="${TORSO}" fill="#343a40"/>
         <path d="M98 302 L120 372 L142 302Z" fill="#fff"/>
         <path d="M114 312 L126 312 L130 376 L120 390 L110 376Z" fill="#0ca678"/>
         <path d="M98 302 L120 380 L80 334Z M142 302 L120 380 L160 334Z" fill="#212529"/>
         <path d="M150 350 L170 350 L166 360 L154 360Z" fill="#fff"/>`;
      case "flannel":
        return `<path d="${TORSO}" fill="#c92a2a"/>
         <g stroke="#7a1414" stroke-width="5" opacity=".55">${[50, 80, 110, 140, 170, 200].map((x) => `<line x1="${x}" y1="320" x2="${x}" y2="420"/>`).join("")}${[340, 370, 400].map((y) => `<line x1="30" y1="${y}" x2="210" y2="${y}"/>`).join("")}</g>
         <g stroke="#ffa8a8" stroke-width="2" opacity=".6">${[65, 125, 185].map((x) => `<line x1="${x}" y1="320" x2="${x}" y2="420"/>`).join("")}</g>
         <path d="M98 302 L120 340 L142 302Z" fill="#343a40"/>
         <path d="M96 302 L120 340 L100 350Z M144 302 L120 340 L140 350Z" fill="#a61e1e"/>
         <line x1="120" y1="340" x2="120" y2="420" stroke="#7a1414" stroke-width="3"/>`;
      case "sweater":
        return `<path d="${TORSO}" fill="#0b7285"/>
         <path d="M96 302 Q120 330 144 302 L150 312 Q120 344 90 312Z" fill="#e3fafc"/>
         <path d="M60 330 L66 420 M180 330 L174 420" stroke="#095c6b" stroke-width="4"/>
         <g stroke="#3bc9db" stroke-width="5" opacity=".6"><line x1="40" y1="380" x2="200" y2="380"/><line x1="36" y1="396" x2="204" y2="396"/></g>
         <rect x="150" y="340" width="26" height="34" rx="3" fill="#fff"/><rect x="155" y="346" width="16" height="12" fill="#adb5bd"/><path d="M163 340 L163 318" stroke="#e03131" stroke-width="3"/>`;
      case "wirt":
        return `<path d="${TORSO}" fill="#f1f3f5"/>
         ${o.fat ? `<ellipse cx="120" cy="414" rx="150" ry="72" fill="#f1f3f5"/>` : ""}
         <path d="M${o.fat ? 52 : 70} 304 L${o.fat ? 64 : 84} 420 M${o.fat ? 188 : 170} 304 L${o.fat ? 176 : 156} 420" stroke="#2b8a3e" stroke-width="12"/>
         <path d="M100 298 L120 316 L140 298 L136 308 L120 322 L104 308Z" fill="#dee2e6"/>
         <path d="M102 310 L120 319 L102 328Z M138 310 L120 319 L138 328Z" fill="#c92a2a"/><circle cx="120" cy="319" r="4.5" fill="#a61e1e"/>
         <path d="${o.fat ? "M-6 420 C-10 380 46 356 120 354 C194 356 250 380 246 420Z" : "M50 420 C48 380 80 360 120 358 C160 360 192 380 190 420Z"}" fill="#fffaf0" stroke="#e9dccb" stroke-width="3"/>
         <path d="${o.fat ? "M-14 368 Q120 344 254 368" : "M40 368 Q120 350 200 368"}" stroke="#e9dccb" stroke-width="6" fill="none"/>
         <text x="96" y="404" text-anchor="middle" font-family="'Fredoka',sans-serif" font-weight="700" font-size="13" fill="#2b8a3e">Zur Linde</text>
         <rect x="152" y="380" width="36" height="32" rx="4" fill="#e9dccb"/>
         <rect x="158" y="366" width="24" height="28" fill="#fff" stroke="#adb5bd" stroke-width="2"/>
         ${[374, 380, 386].map((y) => `<line x1="162" y1="${y}" x2="178" y2="${y}" stroke="#74c0fc" stroke-width="2"/>`).join("")}
         <rect x="184" y="350" width="5" height="40" rx="2" fill="#fab005" transform="rotate(14 186 370)"/>`;
      default: // apron
        return `<path d="${TORSO}" fill="${o.shirt}"/>
         <path d="M80 420 L86 340 Q120 352 154 340 L160 420Z" fill="#f8f1e7"/>
         <path d="M86 340 L92 306 M154 340 L148 306" stroke="#f8f1e7" stroke-width="7" stroke-linecap="round"/>
         <rect x="104" y="372" width="32" height="20" rx="4" fill="#e9dccb"/>
         <text x="120" y="387" text-anchor="middle" font-size="12" font-family="sans-serif" font-weight="700" fill="#b5451b">☀</text>`;
    }
  }
  function hair(o) {
    const back = o.hairStyle === "long"
      ? `<path d="M56 190 C40 110 80 80 120 80 C160 80 200 110 184 190 C196 260 200 300 190 330 C160 312 80 312 50 330 C40 300 44 260 56 190Z" fill="${o.hairDark}"/>`
      : "";
    const pony = o.hairStyle === "long"
      ? `<path class="pony" d="M170 130 C220 150 222 240 196 300 C186 250 184 190 166 150Z" fill="${o.hairDark}"/>` : "";
    const bun = o.hairStyle === "bun" ? `<circle class="bun" cx="120" cy="104" r="28" fill="${o.hairDark}"/>` : "";
    let front;
    if (o.hairStyle === "long")
      front = `<path d="M60 180 C56 116 98 100 124 102 C166 104 188 140 182 182 C170 152 148 136 120 134 C100 150 80 166 60 180Z" fill="${o.hair}"/>`;
    else if (o.hairStyle === "bun")
      front = `<path d="M60 196 C52 132 90 116 120 116 C150 116 188 132 180 196 C176 160 156 140 120 142 C86 140 66 160 60 196Z" fill="${o.hair}"/>`;
    else if (o.hairStyle === "bald")
      front = `<g fill="${o.hair}"><ellipse cx="62" cy="176" rx="12" ry="22"/><ellipse cx="178" cy="176" rx="12" ry="22"/></g>`;
    else if (o.hairStyle === "curly")
      front = `<g fill="${o.hair}">${[[66,170,18],[80,140,22],[104,124,24],[132,120,24],[158,132,22],[176,160,18],[92,150,16],[146,146,16],[120,140,16]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
    else
      front = `<path d="M62 176 C58 120 92 104 120 104 C150 104 184 120 178 176 C170 150 150 140 120 140 C94 140 72 150 62 176Z" fill="${o.hair}"/>`;
    return { back, pony, bun, front };
  }

  function character(o) {
    const skin = o.skin, skinShade = o.skinShade;
    const h = hair(o);
    const cap = o.cap
      ? `<path d="M58 156 C58 104 90 90 120 90 C150 90 182 104 182 156Z" fill="#1d2d5c"/>
         <rect x="58" y="138" width="124" height="18" fill="#2a3f7a"/>
         <path d="M50 156 Q120 172 192 156 L190 168 Q120 186 52 168Z" fill="#111827"/>
         <circle cx="120" cy="124" r="9" fill="#f2c94c" stroke="#b8901f" stroke-width="2"/>`
      : "";
    const flatcap = o.flatcap
      ? `<path d="M56 162 C52 110 92 94 126 96 C164 98 192 118 186 160 Z" fill="#868e96"/>
         <g stroke="#6c757d" stroke-width="2" opacity=".7">${[110, 122, 134, 146].map((y) => `<path d="M62 ${y + 14} Q120 ${y - 6} 182 ${y + 14}" fill="none"/>`).join("")}</g>
         <path d="M52 158 Q120 150 194 156 Q204 170 186 174 Q120 166 58 172 Q44 168 52 158Z" fill="#6c757d"/>
         <circle cx="122" cy="98" r="5" fill="#6c757d"/>` : "";
    const mustache = o.mustache === "big"
      ? `<path d="M86 218 Q100 204 120 216 Q140 204 154 218 Q166 214 170 200 Q174 226 150 230 Q134 232 120 224 Q106 232 90 230 Q66 226 70 200 Q74 214 86 218Z" fill="${o.hair}"/>`
      : o.mustache
      ? `<path d="M98 220 Q110 210 120 218 Q130 210 142 220 Q132 230 120 224 Q108 230 98 220Z" fill="${o.hair}"/>` : "";
    const beard = o.beard && o.fat
      ? `<path d="M56 196 C54 262 90 290 120 290 C150 290 186 262 184 196 C176 236 154 250 120 250 C86 250 64 236 56 196Z" fill="${o.hair}"/>
         <g fill="${o.hairDark}" opacity=".6">${[[84, 262], [104, 274], [136, 274], [156, 262], [120, 280]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>`
      : o.beard
      ? `<path d="M64 200 C66 250 92 262 120 262 C148 262 174 250 176 200 C170 230 150 246 120 246 C90 246 70 230 64 200Z" fill="${o.hair}" opacity=".9"/>
         <path d="M100 222 Q120 212 140 222 Q120 230 100 222Z" fill="${o.hair}"/>` : "";
    return `
<svg class="char ${o.id}" viewBox="0 0 240 420" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <g class="breathe">
    ${h.back}
    ${outfit(o)}
    <rect x="104" y="252" width="32" height="58" rx="12" fill="${skinShade}"/>
    <g class="head">
      ${h.pony}${h.bun}
      <ellipse cx="62" cy="200" rx="10" ry="15" fill="${skinShade}"/>
      <ellipse cx="178" cy="200" rx="10" ry="15" fill="${skinShade}"/>
      ${o.earring ? `<circle cx="62" cy="218" r="4" fill="#f2c94c"/><circle cx="178" cy="218" r="4" fill="#f2c94c"/>` : ""}
      ${o.fat ? `<ellipse cx="120" cy="246" rx="44" ry="20" fill="${skinShade}"/>` : ""}
      <ellipse cx="120" cy="192" rx="${o.fat ? 66 : 58}" ry="${o.fat ? 68 : 66}" fill="${skin}"/>
      ${beard}
      ${h.front}
      ${cap}${flatcap}
      <path d="M88 176 Q100 168 112 175" stroke="${o.brow || o.hairDark}" stroke-width="${o.bushy ? 8 : 4}" fill="none" stroke-linecap="round"/>
      <path d="M128 175 Q140 168 152 176" stroke="${o.brow || o.hairDark}" stroke-width="${o.bushy ? 8 : 4}" fill="none" stroke-linecap="round"/>
      <g class="eyes">
        <ellipse cx="100" cy="194" rx="7" ry="9" fill="#2b2118"/>
        <ellipse cx="140" cy="194" rx="7" ry="9" fill="#2b2118"/>
        <circle cx="102" cy="190" r="2.5" fill="#fff"/>
        <circle cx="142" cy="190" r="2.5" fill="#fff"/>
      </g>
      ${o.glasses ? `<g fill="none" stroke="${o.glasses}" stroke-width="3"><circle cx="100" cy="194" r="15"/><circle cx="140" cy="194" r="15"/><path d="M115 194 L125 194"/></g>` : ""}
      ${o.wrinkles ? `<path d="M78 206 q4 4 8 2 M154 208 q4 2 8 -2" stroke="${skinShade}" stroke-width="2.5" fill="none"/>` : ""}
      <ellipse cx="86" cy="220" rx="${o.fat ? 15 : 10}" ry="${o.fat ? 9 : 6}" fill="#ff8787" opacity="${o.fat ? 0.55 : 0.35}"/>
      <ellipse cx="154" cy="220" rx="${o.fat ? 15 : 10}" ry="${o.fat ? 9 : 6}" fill="#ff8787" opacity="${o.fat ? 0.55 : 0.35}"/>
      <path d="M118 200 Q114 212 120 214" stroke="${skinShade}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${mustache}
      <g class="mouth">
        <path class="m-closed" d="M106 230 Q120 240 134 230" stroke="#8b3a3a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g class="m-open">
          <ellipse cx="120" cy="233" rx="11" ry="9" fill="#6b2323"/>
          <ellipse cx="120" cy="238" rx="7" ry="4" fill="#e8737a"/>
        </g>
      </g>
    </g>
  </g>
</svg>`;
  }

  const CHAR_SVG = {
    lena: character({ id: "lena", skin: "#f7d5b8", skinShade: "#e8b894", hair: "#d9480f", hairDark: "#a8370b",
      hairStyle: "long", outfit: "apron", shirt: "#2b8a3e", earring: true }),
    kontrolleur: character({ id: "kontrolleur", skin: "#f1c9a5", skinShade: "#d9a77f", hair: "#6b5b4b", hairDark: "#4a3f35",
      cap: true, mustache: true, outfit: "uniform", glasses: "#343a40" }),
    aerztin: character({ id: "aerztin", skin: "#c68e64", skinShade: "#a8714a", hair: "#2b2118", hairDark: "#1a120c",
      hairStyle: "bun", outfit: "coat", glasses: "#1971c2", earring: true }),
    vermieterin: character({ id: "vermieterin", skin: "#f8dcc6", skinShade: "#e3b898", hair: "#ced4da", hairDark: "#adb5bd",
      brow: "#868e96", hairStyle: "bun", outfit: "cardigan", glasses: "#862e9c", wrinkles: true }),
    jonas: character({ id: "jonas", skin: "#f3cfb0", skinShade: "#dcae8a", hair: "#8d5524", hairDark: "#5e3816",
      hairStyle: "curly", outfit: "sweater" }),
    opa: character({ id: "opa", skin: "#f9d6c1", skinShade: "#e5b49a", hair: "#f1f3f5", hairDark: "#dee2e6", brow: "#ced4da",
      hairStyle: "bald", outfit: "vest", fat: true, flatcap: true, mustache: true, beard: true, bushy: true, wrinkles: true }),
    wirt: character({ id: "wirt", skin: "#f6c6ad", skinShade: "#e0a487", hair: "#adb5bd", hairDark: "#868e96", brow: "#868e96",
      hairStyle: "bald", outfit: "wirt", fat: true, mustache: "big", bushy: true, wrinkles: true }),
    max: character({ id: "max", skin: "#f8d9bf", skinShade: "#e2b593", hair: "#f2c14e", hairDark: "#c9952a",
      hairStyle: "short", outfit: "flannel", glasses: "#495057", beard: true }),
    chef: character({ id: "chef", skin: "#e0b088", skinShade: "#c48f66", hair: "#212529", hairDark: "#111",
      hairStyle: "short", outfit: "suit", beard: true }),
  };

  // ---------------------------------------------------------------- ฉาก
  const svg = (inner, cls = "") =>
    `<svg class="scene-svg ${cls}" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  const clouds = (fill = "#fff", op = 0.9) => `
    <g class="drift" opacity="${op}" fill="${fill}">
      <g transform="translate(60 70)"><ellipse rx="40" ry="16"/><ellipse cx="30" cy="-10" rx="28" ry="18"/><ellipse cx="-26" cy="-4" rx="20" ry="12"/></g>
      <g transform="translate(330 40)"><ellipse rx="34" ry="13"/><ellipse cx="22" cy="-8" rx="22" ry="14"/></g>
      <g transform="translate(620 90)"><ellipse rx="44" ry="15"/><ellipse cx="-20" cy="-10" rx="26" ry="16"/></g>
      <g transform="translate(900 60)"><ellipse rx="40" ry="16"/><ellipse cx="30" cy="-10" rx="28" ry="18"/></g>
    </g>`;

  const lamp = (x) => `
    <g class="swing" style="transform-origin:${x}px 0px">
      <line x1="${x}" y1="0" x2="${x}" y2="70" stroke="#3b2a1e" stroke-width="3"/>
      <path d="M${x - 34} 108 Q${x} 56 ${x + 34} 108Z" fill="#2f4858"/>
      <ellipse cx="${x}" cy="110" rx="12" ry="6" fill="#ffe066"/>
      <ellipse class="glow" cx="${x}" cy="130" rx="70" ry="40" fill="#ffe8a3" opacity=".25"/>
    </g>`;

  const SCENES = {
    cafe: {
      sky: "#fbe3c4",
      bg: svg(`
        <defs><linearGradient id="cafeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ff"/><stop offset="1" stop-color="#d0ebff"/></linearGradient></defs>
        <rect width="800" height="600" fill="#f3d9b1"/>
        <g opacity=".18" stroke="#c08552" stroke-width="2">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 52}" y1="0" x2="${i * 52}" y2="420"/>`).join("")}</g>
        <rect y="420" width="800" height="180" fill="#8b5a3c"/>
        <rect y="416" width="800" height="10" fill="#6f4630"/>
        <!-- หน้าต่างเห็นหอโทรทัศน์เบอร์ลิน -->
        <g>
          <rect x="470" y="80" width="270" height="230" rx="10" fill="url(#cafeSky)"/>
          <svg x="470" y="80" width="270" height="230" viewBox="0 0 270 230">${clouds("#fff", 0.95)}
            <g fill="#748ba8"><rect x="0" y="170" width="50" height="60"/><rect x="45" y="150" width="40" height="80"/><rect x="180" y="160" width="45" height="70"/><rect x="220" y="140" width="50" height="90"/></g>
            <g fill="#5c6f8a"><rect x="128" y="60" width="6" height="170"/><circle cx="131" cy="92" r="17"/><rect x="129.5" y="20" width="3" height="56"/><circle cx="131" cy="20" r="3" fill="#ff6b6b" class="blink-light"/></g>
            <g fill="#8aa1bd"><rect x="90" y="180" width="30" height="50"/><rect x="145" y="175" width="34" height="55"/></g>
          </svg>
          <rect x="470" y="80" width="270" height="230" rx="10" fill="none" stroke="#6f4630" stroke-width="12"/>
          <line x1="605" y1="80" x2="605" y2="310" stroke="#6f4630" stroke-width="8"/>
          <rect x="455" y="306" width="300" height="14" rx="4" fill="#6f4630"/>
        </g>
        <!-- กระดานเมนู -->
        <g transform="rotate(-2 150 300)">
          <rect x="60" y="220" width="190" height="150" rx="8" fill="#2f3b35" stroke="#8b5a3c" stroke-width="10"/>
          <g font-family="'Patrick Hand', 'Comic Sans MS', cursive" fill="#f8f9fa" font-size="20">
            <text x="155" y="252" text-anchor="middle" font-size="24" fill="#ffd43b">Speisekarte</text>
            <text x="78" y="285">Kaffee</text><text x="232" y="285" text-anchor="end">2,80</text>
            <text x="78" y="312">Kräutertee</text><text x="232" y="312" text-anchor="end">2,50</text>
            <text x="78" y="339">Apfelstrudel</text><text x="232" y="339" text-anchor="end">3,90</text>
          </g>
        </g>
        <!-- ชั้นวางแก้ว -->
        <rect x="60" y="150" width="200" height="10" rx="3" fill="#6f4630"/>
        <g fill="#fff" stroke="#c08552" stroke-width="2">
          <path d="M80 150 L84 120 L106 120 L110 150Z"/><path d="M130 150 L134 116 L160 116 L164 150Z"/>
          <path d="M186 150 L190 124 L210 124 L214 150Z"/><rect x="226" y="118" width="22" height="32" rx="4" fill="#ffd8a8"/>
        </g>
        ${lamp(300)}${lamp(560)}
      `),
      fg: svg(`
        <rect x="-20" y="478" width="840" height="140" fill="#9c5b34"/>
        <rect x="-20" y="466" width="840" height="20" rx="4" fill="#d4a373"/>
        <g opacity=".25" stroke="#6f4630" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 70 + 20}" y1="496" x2="${i * 70 + 20}" y2="600"/>`).join("")}</g>
        <!-- เครื่องชงกาแฟ -->
        <g transform="translate(600 380)">
          <rect x="0" y="0" width="120" height="90" rx="10" fill="#adb5bd"/>
          <rect x="8" y="8" width="104" height="30" rx="6" fill="#495057"/>
          <circle cx="30" cy="23" r="7" fill="#51cf66" class="blink-light"/><circle cx="54" cy="23" r="7" fill="#ffd43b"/>
          <rect x="44" y="40" width="32" height="14" fill="#343a40"/>
          <path d="M48 66 L50 86 L70 86 L72 66Z" fill="#fff"/>
          <g class="steam" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round">
            <path d="M54 60 q-6 -12 0 -24 q6 -12 0 -24"/><path d="M66 60 q6 -12 0 -24 q-6 -12 0 -24"/>
          </g>
        </g>
        <!-- แก้วกาแฟ + ขนม -->
        <g transform="translate(140 440)">
          <path d="M0 30 L6 0 L40 0 L46 30Z" fill="#fff"/><path d="M44 8 q14 2 8 16" stroke="#fff" stroke-width="5" fill="none"/>
          <g class="steam small" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M16 -4 q-5 -10 0 -20"/><path d="M28 -4 q5 -10 0 -20"/></g>
          <ellipse cx="110" cy="30" rx="34" ry="6" fill="#e9ecef"/><path d="M84 28 Q110 0 136 28Z" fill="#e8a75a"/>
        </g>
        <!-- ต้นไม้ -->
        <g transform="translate(20 380)" class="sway">
          <path d="M30 90 L60 90 L54 60 L36 60Z" fill="#c2410c"/>
          <g fill="#40c057"><ellipse cx="44" cy="40" rx="14" ry="30" transform="rotate(-30 44 50)"/><ellipse cx="48" cy="36" rx="12" ry="32"/><ellipse cx="54" cy="42" rx="14" ry="28" transform="rotate(30 54 50)"/></g>
        </g>
      `),
    },

    ubahn: {
      sky: "#e9e4d4",
      bg: svg(`
        <g class="rumble">
          <rect width="800" height="600" fill="#ece6d3"/>
          <rect y="0" width="800" height="60" fill="#d9d1b8"/>
          <rect y="54" width="800" height="8" fill="#f2c94c"/>
          <!-- หน้าต่าง: อุโมงค์มืดกับไฟวิ่ง -->
          <g>
            <rect x="40" y="110" width="320" height="190" rx="22" fill="#151515"/>
            <rect x="440" y="110" width="320" height="190" rx="22" fill="#151515"/>
            <svg x="40" y="110" width="320" height="190"><g class="streaks"><rect x="0" y="60" width="90" height="5" fill="#ffd43b" opacity=".8"/><rect x="200" y="120" width="140" height="4" fill="#fff" opacity=".5"/><rect x="420" y="80" width="110" height="5" fill="#ffd43b" opacity=".8"/><rect x="560" y="140" width="90" height="4" fill="#fff" opacity=".5"/></g></svg>
            <svg x="440" y="110" width="320" height="190"><g class="streaks d2"><rect x="40" y="70" width="110" height="5" fill="#ffd43b" opacity=".8"/><rect x="260" y="130" width="120" height="4" fill="#fff" opacity=".5"/><rect x="480" y="90" width="90" height="5" fill="#ffd43b" opacity=".8"/></g></svg>
            <rect x="40" y="110" width="320" height="190" rx="22" fill="none" stroke="#b8ad8c" stroke-width="10"/>
            <rect x="440" y="110" width="320" height="190" rx="22" fill="none" stroke="#b8ad8c" stroke-width="10"/>
          </g>
          <!-- ป้ายสาย -->
          <rect x="330" y="72" width="140" height="30" rx="6" fill="#7e5330"/>
          <text x="400" y="94" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="20" fill="#fff">U5 ➜ Hauptbahnhof</text>
          <!-- ราวจับ -->
          <line x1="0" y1="40" x2="800" y2="40" stroke="#adb5bd" stroke-width="6"/>
          ${[120, 280, 520, 680].map((x, i) => `<g class="swing h${i % 2}" style="transform-origin:${x}px 40px"><line x1="${x}" y1="40" x2="${x}" y2="88" stroke="#495057" stroke-width="4"/><circle cx="${x}" cy="100" r="14" fill="none" stroke="#f2c94c" stroke-width="6"/></g>`).join("")}
          <rect x="398" y="40" width="8" height="560" fill="#f2c94c"/>
          <!-- เบาะ -->
          <rect y="430" width="800" height="170" fill="#3b5bdb"/>
          <g opacity=".35" fill="#fab005">${Array.from({ length: 40 }, (_, i) => `<rect x="${(i % 20) * 42 + 8}" y="${450 + Math.floor(i / 20) * 50}" width="16" height="16" transform="rotate(45 ${(i % 20) * 42 + 16} ${458 + Math.floor(i / 20) * 50})"/>`).join("")}</g>
          <rect y="420" width="800" height="14" fill="#2b4ac0"/>
        </g>
      `),
      fg: "",
    },

    museum: {
      sky: "#a5d8ff",
      bg: svg(`
        <defs><linearGradient id="musSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#d0ebff"/></linearGradient></defs>
        <rect width="800" height="600" fill="url(#musSky)"/>
        ${clouds()}
        <circle cx="690" cy="90" r="40" fill="#ffe066" class="pulse"/>
        <!-- อาคารพิพิธภัณฑ์ -->
        <path d="M160 200 L400 110 L640 200Z" fill="#e9dcc3"/>
        <rect x="150" y="196" width="500" height="22" fill="#d8c7a5"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${178 + i * 60}" y="218" width="24" height="220" fill="#f1e6cf"/><rect x="${172 + i * 60}" y="218" width="36" height="10" fill="#d8c7a5"/>`).join("")}
        <rect x="140" y="438" width="520" height="20" fill="#d8c7a5"/><rect x="120" y="458" width="560" height="20" fill="#cbb994"/>
        <rect y="478" width="800" height="122" fill="#8ce99a"/>
        <rect y="540" width="800" height="60" fill="#868e96"/>
        <g class="flap"><path d="M90 120 q10 -10 20 0 q10 -10 20 0" stroke="#343a40" stroke-width="3" fill="none"/></g>
      `),
      fg: "",
    },

    night: {
      sky: "#1b1f3b",
      bg: svg(`
        <rect width="800" height="600" fill="#1b1f3b"/>
        <g fill="#fff">${Array.from({ length: 30 }, (_, i) => `<circle class="twinkle t${i % 3}" cx="${(i * 137) % 800}" cy="${(i * 53) % 220}" r="${1 + (i % 3)}"/>`).join("")}</g>
        <circle cx="660" cy="90" r="34" fill="#fff3bf"/>
        <g fill="#2c2f55"><rect x="0" y="220" width="160" height="240"/><rect x="150" y="180" width="140" height="280"/><rect x="520" y="200" width="150" height="260"/><rect x="660" y="240" width="140" height="220"/></g>
        <g fill="#ffd43b" opacity=".85">${Array.from({ length: 24 }, (_, i) => `<rect class="twinkle t${i % 3}" x="${[20, 60, 100, 170, 210, 250, 540, 580, 620, 680, 720, 760][i % 12]}" y="${240 + Math.floor(i / 12) * 70}" width="18" height="24"/>`).join("")}</g>
        <!-- ไฟประดับ -->
        <path d="M0 140 Q200 220 400 150 Q600 220 800 140" stroke="#495057" stroke-width="2" fill="none"/>
        ${Array.from({ length: 16 }, (_, i) => { const x = i * 52 + 10; const y = 140 + Math.sin((x / 400) * Math.PI) * 60; return `<circle class="twinkle t${i % 3}" cx="${x}" cy="${y}" r="7" fill="${["#ff6b6b", "#ffd43b", "#69db7c", "#74c0fc"][i % 4]}"/>`; }).join("")}
        <rect y="460" width="800" height="140" fill="#1c3a5e"/>
        <g class="drift" stroke="#74c0fc" stroke-width="3" opacity=".5"><line x1="40" y1="500" x2="120" y2="500"/><line x1="300" y1="540" x2="400" y2="540"/><line x1="600" y1="510" x2="680" y2="510"/><line x1="860" y1="530" x2="940" y2="530"/></g>
      `),
      fg: "",
    },

    home: {
      sky: "#e7f5ff",
      bg: svg(`
        <rect width="800" height="600" fill="#e7f5ff"/>
        <rect y="440" width="800" height="160" fill="#c9a37a"/>
        <g opacity=".25" stroke="#8b5a3c" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 70}" y1="440" x2="${i * 70 - 60}" y2="600"/>`).join("")}</g>
        <rect x="80" y="100" width="220" height="200" rx="8" fill="#a5d8ff" stroke="#fff" stroke-width="12"/>
        <svg x="80" y="100" width="220" height="200" viewBox="0 0 220 200">${clouds()}</svg>
        <line x1="190" y1="100" x2="190" y2="300" stroke="#fff" stroke-width="8"/>
        <!-- กล่องย้ายบ้าน -->
        <g transform="translate(470 330)">
          <rect x="0" y="40" width="140" height="110" fill="#d9a066"/><rect x="0" y="40" width="140" height="18" fill="#c4874f"/>
          <rect x="60" y="40" width="20" height="110" fill="#f1e3c8" opacity=".7"/>
          <rect x="150" y="70" width="110" height="80" fill="#e0ac74"/><rect x="150" y="70" width="110" height="14" fill="#c4874f"/>
          <rect x="30" y="-30" width="100" height="70" fill="#e0ac74"/><text x="80" y="12" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#8b5a3c">Küche</text>
        </g>
        <!-- โคมไฟ + ต้นไม้ -->
        <g class="sway" transform="translate(340 300)"><path d="M10 140 L40 140 L34 110 L16 110Z" fill="#4dabf7"/><g fill="#40c057"><ellipse cx="25" cy="70" rx="14" ry="42"/><ellipse cx="10" cy="86" rx="10" ry="30" transform="rotate(-25 10 86)"/><ellipse cx="40" cy="86" rx="10" ry="30" transform="rotate(25 40 86)"/></g></g>
        <g transform="translate(700 180)"><line x1="20" y1="40" x2="20" y2="260" stroke="#495057" stroke-width="6"/><path d="M-10 40 L50 40 L36 0 L4 0Z" fill="#ffd43b"/><ellipse class="pulse" cx="20" cy="60" rx="50" ry="30" fill="#fff3bf" opacity=".4"/></g>
      `),
      fg: "",
    },

    street: {
      sky: "#a5d8ff",
      bg: svg(`
        <defs><linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4dabf7"/><stop offset="1" stop-color="#d0ebff"/></linearGradient></defs>
        <rect width="800" height="600" fill="url(#stSky)"/>
        ${clouds()}
        <!-- ประตูบรันเดนบวร์ก -->
        <g fill="#e6d3a3">
          <rect x="190" y="200" width="420" height="40"/><rect x="180" y="236" width="440" height="14" fill="#d8c08a"/>
          ${Array.from({ length: 6 }, (_, i) => `<rect x="${206 + i * 76}" y="250" width="26" height="200"/>`).join("")}
          <rect x="170" y="446" width="460" height="16" fill="#d8c08a"/>
          <rect x="350" y="170" width="100" height="32"/>
        </g>
        <g fill="#2b8a3e" class="pulse"><path d="M372 170 l10 -28 l16 6 l14 -10 l12 32Z"/><circle cx="400" cy="140" r="8"/></g>
        <rect y="462" width="800" height="138" fill="#ced4da"/>
        <g stroke="#adb5bd" stroke-width="4">${Array.from({ length: 10 }, (_, i) => `<line x1="${i * 90}" y1="462" x2="${i * 90 - 60}" y2="600"/>`).join("")}</g>
        <g class="tree sway" transform="translate(40 300)"><rect x="34" y="80" width="14" height="90" fill="#8b5a3c"/><circle cx="41" cy="60" r="50" fill="#51cf66"/></g>
        <g class="tree sway" transform="translate(660 300)"><rect x="34" y="80" width="14" height="90" fill="#8b5a3c"/><circle cx="41" cy="60" r="50" fill="#40c057"/></g>
        <g class="flap"><path d="M120 120 q10 -10 20 0 q10 -10 20 0" stroke="#343a40" stroke-width="3" fill="none"/><path d="M500 90 q8 -8 16 0 q8 -8 16 0" stroke="#343a40" stroke-width="3" fill="none"/></g>
      `),
      fg: "",
    },

    praxis: {
      sky: "#e6fcf5",
      bg: svg(`
        <rect width="800" height="600" fill="#e6fcf5"/>
        <rect y="430" width="800" height="170" fill="#c3fae8"/>
        <rect y="424" width="800" height="10" fill="#96f2d7"/>
        <!-- หน้าต่างมู่ลี่ -->
        <rect x="500" y="80" width="240" height="220" rx="6" fill="#a5d8ff"/>
        <svg x="500" y="80" width="240" height="220" viewBox="0 0 240 220">${clouds()}</svg>
        <g class="blinds">${Array.from({ length: 11 }, (_, i) => `<rect x="500" y="${82 + i * 20}" width="240" height="9" fill="#f8f9fa" opacity=".9"/>`).join("")}</g>
        <rect x="500" y="80" width="240" height="220" rx="6" fill="none" stroke="#fff" stroke-width="10"/>
        <!-- แผ่นวัดสายตา -->
        <rect x="80" y="90" width="130" height="180" rx="6" fill="#fff" stroke="#ced4da" stroke-width="3"/>
        <g font-family="sans-serif" font-weight="700" fill="#212529" text-anchor="middle">
          <text x="145" y="140" font-size="40">E</text><text x="145" y="180" font-size="26">F P</text>
          <text x="145" y="210" font-size="18">T O Z</text><text x="145" y="234" font-size="13">L P E D</text><text x="145" y="254" font-size="9">P E C F D</text>
        </g>
        <!-- ตู้ยา -->
        <rect x="260" y="120" width="170" height="130" rx="6" fill="#fff" stroke="#ced4da" stroke-width="3"/>
        <line x1="345" y1="120" x2="345" y2="250" stroke="#ced4da" stroke-width="3"/>
        <rect x="320" y="150" width="50" height="50" rx="6" fill="#fa5252"/><rect x="338" y="158" width="14" height="34" fill="#fff"/><rect x="328" y="168" width="34" height="14" fill="#fff"/>
        <!-- นาฬิกา -->
        <g transform="translate(450 50)"><circle r="26" fill="#fff" stroke="#495057" stroke-width="4"/><line x1="0" y1="0" x2="0" y2="-16" stroke="#495057" stroke-width="4"/><line class="tick" x1="0" y1="0" x2="12" y2="0" stroke="#fa5252" stroke-width="3"/></g>
        <!-- เตียงตรวจ -->
        <rect x="40" y="370" width="200" height="40" rx="8" fill="#63e6be"/><rect x="40" y="360" width="200" height="14" rx="6" fill="#fff"/>
        <rect x="56" y="410" width="10" height="40" fill="#868e96"/><rect x="214" y="410" width="10" height="40" fill="#868e96"/>
      `),
      fg: svg(`
        <rect x="-20" y="486" width="840" height="130" fill="#dee2e6"/>
        <rect x="-20" y="474" width="840" height="18" rx="4" fill="#f8f9fa"/>
        <g transform="translate(560 380)">
          <rect x="0" y="0" width="140" height="90" rx="8" fill="#343a40"/><rect x="8" y="8" width="124" height="70" rx="4" fill="#74c0fc"/>
          <path class="ecg" d="M14 44 L44 44 L52 28 L60 60 L68 44 L126 44" stroke="#fff" stroke-width="3" fill="none"/>
          <rect x="60" y="90" width="20" height="10" fill="#343a40"/>
        </g>
        <g transform="translate(150 440)"><rect width="60" height="40" rx="4" fill="#fff" stroke="#adb5bd" stroke-width="2"/><rect x="22" y="-6" width="16" height="10" rx="2" fill="#868e96"/><line x1="10" y1="16" x2="50" y2="16" stroke="#adb5bd" stroke-width="3"/><line x1="10" y1="26" x2="40" y2="26" stroke="#adb5bd" stroke-width="3"/></g>
      `),
    },

    wohnung: {
      sky: "#fff9db",
      bg: svg(`
        <rect width="800" height="600" fill="#fff9db"/>
        <rect y="440" width="800" height="160" fill="#d9a066"/>
        <g opacity=".3" stroke="#a0522d" stroke-width="3">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 64}" y1="440" x2="${i * 64 - 80}" y2="600"/>`).join("")}</g>
        <rect y="430" width="800" height="12" fill="#fff"/>
        <!-- หน้าต่างบานใหญ่ -->
        ${[90, 470].map((x) => `
          <rect x="${x}" y="60" width="240" height="300" rx="4" fill="#a5d8ff"/>
          <svg x="${x}" y="60" width="240" height="300" viewBox="0 0 240 300">${clouds()}<g fill="#69db7c"><circle cx="40" cy="300" r="70"/><circle cx="200" cy="310" r="80"/></g></svg>
          <rect x="${x}" y="60" width="240" height="300" rx="4" fill="none" stroke="#fff" stroke-width="14"/>
          <line x1="${x + 120}" y1="60" x2="${x + 120}" y2="360" stroke="#fff" stroke-width="10"/>
          <line x1="${x}" y1="160" x2="${x + 240}" y2="160" stroke="#fff" stroke-width="8"/>
          <rect x="${x + 20}" y="380" width="200" height="40" rx="6" fill="#f1f3f5" stroke="#dee2e6" stroke-width="3"/>`).join("")}
        <!-- แสงแดดส่อง -->
        <g class="sunbeam" fill="#fff3bf"><path d="M90 360 L330 360 L420 600 L60 600Z" opacity=".35"/><path d="M470 360 L710 360 L800 600 L440 600Z" opacity=".35"/></g>
        <!-- โคมระย้า -->
        ${lamp(400)}
      `),
      fg: "",
    },

    buero: {
      sky: "#e7f5ff",
      bg: svg(`
        <defs><linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#e7f5ff"/></linearGradient></defs>
        <rect width="800" height="600" fill="#f1f3f5"/>
        <!-- ผนังกระจกเห็นวิวเมือง -->
        <rect x="0" y="40" width="800" height="380" fill="url(#bSky)"/>
        <svg x="0" y="40" width="800" height="380" viewBox="0 0 800 380">${clouds()}
          <g fill="#91a7ff" opacity=".8"><rect x="20" y="200" width="80" height="180"/><rect x="110" y="150" width="60" height="230"/><rect x="560" y="170" width="70" height="210"/><rect x="640" y="120" width="90" height="260"/><rect x="740" y="220" width="60" height="160"/></g>
          <g fill="#748ffc"><rect x="396" y="60" width="8" height="320"/><circle cx="400" cy="110" r="22"/><rect x="398" y="10" width="4" height="70"/></g>
        </svg>
        <g stroke="#ced4da" stroke-width="10">${[0, 200, 400, 600, 800].map((x) => `<line x1="${x}" y1="40" x2="${x}" y2="420"/>`).join("")}</g>
        <rect y="30" width="800" height="14" fill="#dee2e6"/>
        <rect y="420" width="800" height="180" fill="#495057"/>
        <!-- ชั้นหนังสือ -->
        <g transform="translate(30 250)"><rect width="150" height="170" fill="#e9ecef" stroke="#adb5bd" stroke-width="4"/>
          ${[0, 1, 2].map((r) => Array.from({ length: 6 }, (_, i) => `<rect x="${10 + i * 22}" y="${12 + r * 54}" width="16" height="40" fill="${["#fa5252", "#4dabf7", "#ffd43b", "#51cf66", "#845ef7", "#ff922b"][(i + r) % 6]}"/>`).join("")).join("")}
        </g>
        <g class="sway" transform="translate(680 300)"><path d="M10 120 L50 120 L44 90 L16 90Z" fill="#fff"/><g fill="#2f9e44"><ellipse cx="30" cy="50" rx="14" ry="44"/><ellipse cx="12" cy="66" rx="10" ry="30" transform="rotate(-25 12 66)"/><ellipse cx="48" cy="66" rx="10" ry="30" transform="rotate(25 48 66)"/></g></g>
        <rect x="320" y="70" width="160" height="40" rx="8" fill="#fff" opacity=".9"/>
        <text x="400" y="98" text-anchor="middle" font-family="'Fredoka', sans-serif" font-weight="700" font-size="22" fill="#0ca678">TechNova</text>
      `),
      fg: svg(`
        <rect x="-20" y="480" width="840" height="140" fill="#e9ecef"/>
        <rect x="-20" y="466" width="840" height="18" rx="4" fill="#ffffff"/>
        <g transform="translate(560 392)">
          <path d="M0 74 L140 74 L150 84 L-10 84Z" fill="#adb5bd"/>
          <rect x="10" y="0" width="120" height="76" rx="6" fill="#343a40"/><rect x="16" y="6" width="108" height="62" rx="3" fill="#e7f5ff"/>
          <g class="blink-light"><rect x="26" y="16" width="60" height="6" fill="#4dabf7"/></g><rect x="26" y="30" width="80" height="5" fill="#adb5bd"/><rect x="26" y="40" width="70" height="5" fill="#adb5bd"/>
        </g>
        <g transform="translate(170 430)">
          <path d="M0 0 L6 40 L34 40 L40 0Z" fill="#0ca678"/><path d="M38 8 q14 2 8 18" stroke="#0ca678" stroke-width="5" fill="none"/>
          <g class="steam small" fill="none" stroke="#adb5bd" stroke-width="3" stroke-linecap="round"><path d="M14 -4 q-5 -10 0 -20"/><path d="M26 -4 q5 -10 0 -20"/></g>
        </g>
        <g transform="translate(280 450)"><rect width="90" height="22" rx="2" fill="#fff" stroke="#ced4da" stroke-width="2" transform="rotate(-6)"/><text x="10" y="16" font-size="12" font-family="sans-serif" fill="#868e96" transform="rotate(-6)">Lebenslauf</text></g>
      `),
    },

    kueche: {
      sky: "#fff4e6",
      bg: svg(`
        <rect width="800" height="600" fill="#fff4e6"/>
        <g opacity=".5">${Array.from({ length: 9 }, (_, r) => Array.from({ length: 14 }, (_, i) => `<rect x="${i * 60 + (r % 2) * 30}" y="${200 + r * 26}" width="56" height="22" fill="#ffe8cc" stroke="#ffd8a8"/>`).join("")).join("")}</g>
        <rect y="430" width="800" height="170" fill="#868e96"/>
        <g opacity=".3">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 80}" y="${430 + (i % 2) * 85}" width="80" height="85" fill="#495057"/>`).join("")}</g>
        <!-- ตู้เย็น -->
        <rect x="40" y="150" width="130" height="290" rx="10" fill="#f1f3f5" stroke="#ced4da" stroke-width="4"/>
        <line x1="40" y1="250" x2="170" y2="250" stroke="#ced4da" stroke-width="4"/>
        <rect x="150" y="190" width="8" height="40" rx="3" fill="#adb5bd"/><rect x="150" y="270" width="8" height="60" rx="3" fill="#adb5bd"/>
        <rect x="60" y="270" width="40" height="40" fill="#ffec99" transform="rotate(-6 80 290)"/>
        <text x="80" y="295" text-anchor="middle" font-family="'Patrick Hand',cursive" font-size="12" fill="#495057" transform="rotate(-6 80 290)">Milch!</text>
        <!-- บอร์ดประกาศ -->
        <rect x="230" y="70" width="230" height="150" rx="6" fill="#d9a066" stroke="#8b5a3c" stroke-width="8"/>
        <g font-family="'Patrick Hand',cursive" font-size="14" fill="#343a40">
          <g transform="rotate(-4 280 120)"><rect x="248" y="88" width="80" height="60" fill="#fff"/><text x="256" y="108">Sommerfest</text><text x="256" y="126">Fr, 17 Uhr</text></g>
          <g class="sway"><rect x="350" y="92" width="90" height="56" fill="#d0ebff"/><text x="358" y="114">Bitte Tassen</text><text x="358" y="132">spülen! ☺</text></g>
          <rect x="300" y="160" width="76" height="46" fill="#ffc9c9" transform="rotate(5 338 183)"/><text x="310" y="188" transform="rotate(5 338 183)">Kicker 🏆</text>
        </g>
        <!-- หน้าต่าง -->
        <rect x="540" y="60" width="210" height="190" rx="6" fill="#a5d8ff"/>
        <svg x="540" y="60" width="210" height="190" viewBox="0 0 210 190">${clouds()}<g fill="#91a7ff"><rect x="10" y="120" width="40" height="70"/><rect x="60" y="90" width="50" height="100"/><rect x="150" y="110" width="50" height="80"/></g></svg>
        <rect x="540" y="60" width="210" height="190" rx="6" fill="none" stroke="#fff" stroke-width="10"/>
        <!-- ชั้นแก้ว -->
        <rect x="540" y="290" width="210" height="10" fill="#8b5a3c"/>
        <g>${["#fa5252", "#4dabf7", "#ffd43b", "#51cf66", "#845ef7"].map((c, i) => `<rect x="${552 + i * 40}" y="262" width="26" height="28" rx="4" fill="${c}"/>`).join("")}</g>
        ${lamp(470)}
      `),
      fg: svg(`
        <rect x="-20" y="482" width="840" height="140" fill="#f8f9fa"/>
        <rect x="-20" y="468" width="840" height="18" rx="4" fill="#ced4da"/>
        <g transform="translate(600 370)">
          <rect x="0" y="0" width="110" height="100" rx="10" fill="#343a40"/><rect x="10" y="10" width="90" height="26" rx="4" fill="#495057"/>
          <circle cx="26" cy="23" r="6" fill="#51cf66" class="blink-light"/><rect x="40" y="40" width="30" height="14" fill="#212529"/>
          <path d="M42 72 L44 96 L66 96 L68 72Z" fill="#fff"/>
          <g class="steam" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M50 66 q-6 -12 0 -24"/><path d="M60 66 q6 -12 0 -24"/></g>
        </g>
        <g transform="translate(120 430)"><path d="M0 40 L4 0 L36 0 L40 40Z" fill="#fab005"/><path d="M38 8 q14 2 8 18" stroke="#fab005" stroke-width="5" fill="none"/><text x="20" y="28" text-anchor="middle" font-size="14">♥</text></g>
        <g transform="translate(220 444)"><rect width="100" height="28" rx="4" fill="#ffd8a8"/><circle cx="20" cy="8" r="10" fill="#c2410c"/><circle cx="48" cy="8" r="10" fill="#e8590c"/><circle cx="76" cy="8" r="10" fill="#c2410c"/></g>
      `),
    },

    maxroom: {
      sky: "#f1f3f5",
      bg: svg(`
        <rect width="800" height="600" fill="#dbe4ff"/>
        <rect y="0" width="800" height="24" fill="#fff"/>
        <path d="M0 24 Q20 34 40 24 Q60 34 80 24 Q100 34 120 24 Q140 34 160 24 Q180 34 200 24 Q220 34 240 24 Q260 34 280 24 Q300 34 320 24 Q340 34 360 24 Q380 34 400 24 Q420 34 440 24 Q460 34 480 24 Q500 34 520 24 Q540 34 560 24 Q580 34 600 24 Q620 34 640 24 Q660 34 680 24 Q700 34 720 24 Q740 34 760 24 Q780 34 800 24" fill="#fff"/>
        <rect y="440" width="800" height="160" fill="#b07d4f"/>
        <g opacity=".3" stroke="#7a5230" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${452 + i * 14}" x2="800" y2="${452 + i * 14}"/>`).join("")}</g>
        <!-- หน้าต่างอาคารเก่า -->
        <rect x="520" y="60" width="200" height="300" rx="90" fill="#ffd8a8"/>
        <svg x="520" y="60" width="200" height="300" viewBox="0 0 200 300"><rect width="200" height="300" fill="#ffc078"/>${clouds("#fff4e6", 0.9)}<g fill="#e8590c" opacity=".5"><rect x="0" y="200" width="60" height="100"/><rect x="70" y="170" width="50" height="130"/><rect x="130" y="210" width="70" height="90"/></g></svg>
        <rect x="520" y="60" width="200" height="300" rx="90" fill="none" stroke="#fff" stroke-width="14"/>
        <line x1="620" y1="60" x2="620" y2="360" stroke="#fff" stroke-width="8"/>
        <!-- ชั้นหนังสือ -->
        <g transform="translate(40 90)"><rect width="200" height="330" fill="#8b5a3c"/>
          ${[0, 1, 2, 3].map((r) => `<rect x="8" y="${8 + r * 80}" width="184" height="72" fill="#5c3b25"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${14 + i * 22}" y="${20 + r * 80 + (i % 3) * 4}" width="16" height="${60 - (i % 3) * 4}" fill="${["#e64980", "#4dabf7", "#ffd43b", "#51cf66", "#845ef7", "#ff922b", "#f8f9fa", "#20c997"][(i + r * 3) % 8]}"/>`).join("")).join("")}
        </g>
        <!-- โปสเตอร์ -->
        <g transform="rotate(3 350 150)"><rect x="290" y="80" width="130" height="170" fill="#fff" stroke="#343a40" stroke-width="4"/><circle cx="355" cy="140" r="34" fill="#fa5252"/><rect x="306" y="196" width="98" height="10" fill="#343a40"/><rect x="320" y="214" width="70" height="8" fill="#868e96"/></g>
        <!-- โซฟา -->
        <g transform="translate(260 330)"><rect x="0" y="30" width="260" height="90" rx="20" fill="#5c7cfa"/><rect x="10" y="0" width="240" height="60" rx="18" fill="#748ffc"/><rect x="-14" y="30" width="34" height="90" rx="14" fill="#4c6ef5"/><rect x="240" y="30" width="34" height="90" rx="14" fill="#4c6ef5"/></g>
        <g class="sway" transform="translate(730 300)"><path d="M10 140 L50 140 L44 110 L16 110Z" fill="#e67700"/><g fill="#2f9e44"><ellipse cx="30" cy="66" rx="14" ry="46"/><ellipse cx="12" cy="84" rx="10" ry="30" transform="rotate(-25 12 84)"/><ellipse cx="48" cy="84" rx="10" ry="30" transform="rotate(25 48 84)"/></g></g>
        ${lamp(400)}
      `),
      fg: svg(`
        <rect x="-20" y="480" width="840" height="140" fill="#8b5a3c"/>
        <rect x="-20" y="466" width="840" height="18" rx="4" fill="#a9714b"/>
        <!-- เอกสารบนโต๊ะ -->
        <g transform="translate(110 420) rotate(-8)">
          <rect width="120" height="80" fill="#fff" stroke="#ced4da" stroke-width="2"/>
          <rect x="10" y="10" width="50" height="8" fill="#1971c2"/><text x="64" y="18" font-family="sans-serif" font-size="9" fill="#495057">Amt</text>
          ${[30, 42, 54, 66].map((y) => `<line x1="10" y1="${y}" x2="${y === 66 ? 70 : 108}" y2="${y}" stroke="#adb5bd" stroke-width="3"/>`).join("")}
        </g>
        <g transform="translate(240 440) rotate(6)"><rect width="110" height="60" fill="#f8f0e3" stroke="#d8c7a5" stroke-width="2"/><path d="M0 0 L55 34 L110 0" fill="none" stroke="#d8c7a5" stroke-width="2"/><circle cx="92" cy="14" r="8" fill="#fa5252"/></g>
        <g transform="translate(600 420)"><path d="M0 0 L6 46 L38 46 L44 0Z" fill="#fff" stroke="#dee2e6"/><path d="M42 8 q16 2 10 20" stroke="#fff" stroke-width="5" fill="none"/>
          <g class="steam" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M16 -4 q-5 -10 0 -20"/><path d="M28 -4 q5 -10 0 -20"/></g></g>
        <g transform="translate(400 452)"><rect width="16" height="70" rx="3" fill="#fab005" transform="rotate(70)"/><path d="M-66 24 L-74 30 L-64 30Z" fill="#343a40"/></g>
      `),
    },

    kiez: {
      sky: "#a5d8ff",
      bg: svg(`
        <defs><linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#d0ebff"/></linearGradient></defs>
        <rect width="800" height="600" fill="url(#kSky)"/>
        ${clouds()}
        <!-- ตึกเก่าสีพาสเทล -->
        ${[[0, 120, "#ffd8a8"], [170, 90, "#d3f9d8"], [330, 140, "#ffc9c9"], [500, 100, "#e5dbff"], [650, 130, "#fff3bf"]].map(([x, y, c]) => `
          <rect x="${x}" y="${y}" width="${x === 650 ? 150 : 160}" height="${470 - y}" fill="${c}"/>
          <rect x="${x}" y="${y}" width="${x === 650 ? 150 : 160}" height="14" fill="rgba(0,0,0,.08)"/>
          ${Array.from({ length: Math.floor((420 - y) / 70) }, (_, r) => [0, 1, 2].map((k) => `<rect x="${x + 18 + k * 48}" y="${y + 30 + r * 70}" width="28" height="42" rx="3" fill="#74c0fc" stroke="#fff" stroke-width="4"/>`).join("")).join("")}`).join("")}
        <!-- ร้านชเปติ -->
        <rect x="330" y="380" width="160" height="90" fill="#495057"/>
        <rect x="336" y="386" width="148" height="56" fill="#ffe066" opacity=".85"/>
        <rect x="320" y="356" width="180" height="28" rx="4" fill="#e03131"/>
        <text x="410" y="377" text-anchor="middle" font-family="'Fredoka',sans-serif" font-weight="700" font-size="20" fill="#fff">SPÄTI</text>
        <circle class="blink-light" cx="470" cy="398" r="5" fill="#51cf66"/>
        <rect y="470" width="800" height="130" fill="#ced4da"/>
        <rect y="470" width="800" height="12" fill="#adb5bd"/>
        <g stroke="#adb5bd" stroke-width="3">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 54}" y1="482" x2="${i * 54 - 30}" y2="600"/>`).join("")}</g>
        <!-- ป้ายถนน + ป้ายรถราง -->
        <g transform="translate(120 330)"><rect x="-3" y="0" width="6" height="150" fill="#495057"/><rect x="-60" y="-6" width="120" height="26" rx="3" fill="#fff" stroke="#212529" stroke-width="3"/><text x="0" y="13" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="13" fill="#212529">Kastanienallee</text></g>
        <g transform="translate(640 320)"><rect x="-3" y="0" width="6" height="160" fill="#495057"/><circle cx="0" cy="0" r="22" fill="#ffd43b" stroke="#2b8a3e" stroke-width="5"/><text x="0" y="7" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="20" fill="#2b8a3e">H</text><rect x="-18" y="28" width="36" height="20" rx="3" fill="#e03131"/><text x="0" y="43" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="13" fill="#fff">M1</text></g>
        <!-- ต้นเกาลัด -->
        <g class="sway" transform="translate(230 240)"><rect x="34" y="120" width="16" height="120" fill="#8b5a3c"/><circle cx="42" cy="90" r="64" fill="#40c057"/><circle cx="10" cy="110" r="36" fill="#37b24d"/><circle cx="76" cy="112" r="38" fill="#37b24d"/></g>
        <g transform="translate(560 430)"><rect x="0" y="0" width="200" height="14" rx="4" fill="#2b8a3e"/><rect x="0" y="-40" width="200" height="12" rx="4" fill="#2b8a3e"/><rect x="14" y="14" width="10" height="40" fill="#343a40"/><rect x="176" y="14" width="10" height="40" fill="#343a40"/></g>
        <!-- นกพิราบ -->
        <g class="pigeon"><ellipse cx="560" cy="490" rx="14" ry="9" fill="#868e96"/><circle cx="572" cy="482" r="6" fill="#868e96"/><path d="M577 482 l6 2 l-6 2Z" fill="#f08c00"/></g>
        <g class="flap"><path d="M90 140 q10 -10 20 0 q10 -10 20 0" stroke="#343a40" stroke-width="3" fill="none"/></g>
      `),
      fg: svg(`
        <!-- หมาดัชชุนด์ -->
        <g class="dog" transform="translate(110 500)">
          <ellipse cx="50" cy="40" rx="50" ry="17" fill="#8d4b1f"/>
          <ellipse cx="104" cy="26" rx="20" ry="16" fill="#8d4b1f"/><ellipse cx="120" cy="32" rx="12" ry="8" fill="#a0522d"/><circle cx="130" cy="31" r="4" fill="#212529"/>
          <ellipse class="ear" cx="96" cy="32" rx="8" ry="15" fill="#5e2f12"/><circle cx="108" cy="22" r="3" fill="#212529"/>
          <rect x="10" y="48" width="9" height="18" rx="4" fill="#5e2f12"/><rect x="80" y="48" width="9" height="18" rx="4" fill="#5e2f12"/>
          <path class="tail" d="M2 34 Q-20 18 -14 6" stroke="#8d4b1f" stroke-width="7" fill="none" stroke-linecap="round"/>
          <rect x="84" y="36" width="20" height="6" rx="3" fill="#e03131"/>
        </g>
      `),
    },

    gasthaus: {
      sky: "#5c3a21",
      bg: svg(`
        <rect width="800" height="600" fill="#7a4a2a"/>
        <g stroke="#5c3a21" stroke-width="4" opacity=".6">${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 60}" y1="0" x2="${i * 60}" y2="300"/>`).join("")}</g>
        <rect y="0" width="800" height="26" fill="#4a2c17"/>
        <g fill="#4a2c17">${[120, 400, 680].map((x) => `<rect x="${x - 6}" y="26" width="12" height="10"/>`).join("")}</g>
        <rect y="296" width="800" height="12" fill="#4a2c17"/>
        <rect y="308" width="800" height="170" fill="#8b5a3c"/>
        <g stroke="#6f4520" stroke-width="3" opacity=".7">${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 40 + 6}" y="320" width="28" height="140" rx="4" fill="none"/>`).join("")}</g>
        <!-- หน้าต่างยามเย็น -->
        <g transform="translate(40 70)">
          <rect width="170" height="200" rx="6" fill="#364fc7"/>
          <rect x="10" y="10" width="150" height="180" fill="#4263eb"/>
          <circle class="glow" cx="120" cy="60" r="16" fill="#ffe066"/>
          <g fill="#1c2a6b">${[[14, 120, 40, 70], [60, 100, 50, 90], [116, 130, 40, 60]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>
          <g fill="#ffd43b">${[[24, 136], [72, 116], [92, 140], [124, 146]].map(([x, y]) => `<rect class="twinkle t${x % 3}" x="${x}" y="${y}" width="8" height="10"/>`).join("")}</g>
          <path d="M85 10 L85 190 M10 100 L160 100" stroke="#6f4520" stroke-width="8"/>
          <path d="M0 0 Q40 60 10 210 L-14 210 L-14 0Z M170 0 Q130 60 160 210 L184 210 L184 0Z" fill="#c92a2a"/>
          <g fill="#fff" opacity=".35">${[0, 1, 2, 3].map((i) => `<rect x="${-10 + i * 6}" y="0" width="2" height="210"/>`).join("")}</g>
        </g>
        <!-- กระดานดำเมนูวันนี้ -->
        <g transform="translate(270 60)">
          <rect width="250" height="190" rx="8" fill="#8b5a3c"/><rect x="10" y="10" width="230" height="170" fill="#2b2f2a"/>
          <text x="125" y="44" text-anchor="middle" font-family="'Fredoka',sans-serif" font-weight="700" font-size="24" fill="#ffe066">Heute</text>
          ${[["Schweinshaxe", "18,90"], ["Käsespätzle", "13,50"], ["Kön. Klopse", "15,80"], ["Apfelstrudel", "6,50"]].map(([n, pr], i) => `<text x="28" y="${80 + i * 26}" font-family="sans-serif" font-size="16" fill="#f1f3f5">${n}</text><text x="222" y="${80 + i * 26}" text-anchor="end" font-family="sans-serif" font-size="16" fill="#ffd8a8">${pr}</text>`).join("")}
        </g>
        <!-- เขากวาง -->
        <g transform="translate(400 18)" stroke="#f1e3c8" stroke-width="7" fill="none" stroke-linecap="round">
          <path d="M-20 30 Q-60 10 -70 -10 M-46 18 L-54 -8 M-60 12 L-78 6"/><path d="M20 30 Q60 10 70 -10 M46 18 L54 -8 M60 12 L78 6"/>
          <ellipse cx="0" cy="34" rx="24" ry="14" fill="#6f4520" stroke="none"/>
        </g>
        <!-- บาร์ + ก๊อกเบียร์ + แก้วเบียร์ -->
        <g transform="translate(560 100)">
          <rect width="240" height="12" fill="#4a2c17"/><rect y="70" width="240" height="12" fill="#4a2c17"/>
          ${[20, 64, 108, 152, 196].map((x) => `<g transform="translate(${x} 22)"><path d="M0 0 L26 0 L24 46 L2 46Z" fill="#e9ecef" stroke="#adb5bd" stroke-width="2"/><path d="M26 10 q12 2 8 22 q-4 4 -8 2" stroke="#adb5bd" stroke-width="4" fill="none"/></g>`).join("")}
          ${[20, 70, 120, 170].map((x) => `<g transform="translate(${x} 96)"><rect width="30" height="44" rx="3" fill="#2b8a3e" opacity=".8"/><rect x="6" y="-8" width="18" height="10" rx="3" fill="#e9ecef"/></g>`).join("")}
          <rect x="0" y="190" width="240" height="20" rx="4" fill="#5c3a21"/>
          <g transform="translate(40 150)">${[0, 34, 68].map((x) => `<rect x="${x}" y="0" width="8" height="40" fill="#adb5bd"/><path d="M${x - 6} 0 h20 v-10 h-20Z" fill="#c92a2a"/>`).join("")}</g>
        </g>
        <!-- โคมไฟห้อย -->
        ${[170, 640].map((x) => `<g transform="translate(${x} 26)"><g class="lamp"><line x1="0" y1="0" x2="0" y2="40" stroke="#212529" stroke-width="3"/><path d="M-30 70 Q0 30 30 70Z" fill="#2b8a3e"/><ellipse class="pulse" cx="0" cy="84" rx="40" ry="20" fill="#fff3bf" opacity=".45"/><circle cx="0" cy="72" r="8" fill="#ffe066"/></g></g>`).join("")}
        <rect y="478" width="800" height="122" fill="#6f4520"/>
        <g opacity=".3" stroke="#4a2c17" stroke-width="3">${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${490 + i * 12}" x2="800" y2="${490 + i * 12}"/>`).join("")}</g>
      `),
      fg: svg(`
        <!-- โต๊ะผ้าลายตาราง -->
        <path d="M-20 552 L820 552 L840 600 L-40 600Z" fill="#fff"/>
        <g fill="#e03131" opacity=".85">${Array.from({ length: 3 }, (_, r) => Array.from({ length: 22 }, (_, i) => (i + r) % 2 ? "" : `<rect x="${i * 40 - 30}" y="${552 + r * 16}" width="40" height="16"/>`).join("")).join("")}</g>
        <!-- แก้วเบียร์ -->
        <g transform="translate(640 462)">
          <path d="M0 0 L60 0 L56 96 L4 96Z" fill="#e8590c" opacity=".9"/>
          <path d="M0 0 L60 0 L56 96 L4 96Z" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
          <path d="M60 18 q26 4 22 34 q-4 22 -22 22" stroke="#fff" stroke-width="7" fill="none" opacity=".7"/>
          <g fill="#fff"><circle cx="10" cy="0" r="12"/><circle cx="28" cy="-6" r="14"/><circle cx="48" cy="-2" r="12"/></g>
          <g class="bubbles" fill="#fff" opacity=".6"><circle cx="20" cy="50" r="3"/><circle cx="36" cy="70" r="2.5"/><circle cx="28" cy="30" r="2"/></g>
        </g>
        <!-- เพรทเซล -->
        <g transform="translate(90 504)" fill="none" stroke="#a0522d" stroke-width="14" stroke-linecap="round">
          <path d="M10 46 C-10 10 40 -6 50 24 C60 -6 110 10 90 46 C80 66 30 66 50 24 C70 66 20 66 10 46"/>
          <g fill="#fff" stroke="none">${[[20, 20], [52, 10], [84, 20], [40, 50], [70, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join("")}</g>
        </g>
        <!-- เทียน -->
        <g transform="translate(250 500)"><rect x="-8" y="10" width="16" height="44" fill="#fff4e6"/><path class="flicker" d="M0 -14 Q10 0 0 10 Q-10 0 0 -14Z" fill="#ffa94d"/></g>
      `),
    },
  };

  return { CHAR_SVG, SCENES };
})();
