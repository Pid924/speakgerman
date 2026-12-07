// =====================================================================
//  ภาพฉากและตัวละคร (SVG + CSS animation) วาดด้วยโค้ดทั้งหมด ไม่ต้องใช้ไฟล์รูป
// =====================================================================

const ART = (() => {
  // ---------------------------------------------------------------- ตัวละคร
  function character(o) {
    const skin = o.skin, skinShade = o.skinShade;
    const hairBack = o.longHair
      ? `<path d="M56 190 C40 110 80 80 120 80 C160 80 200 110 184 190 C196 260 200 300 190 330 C160 312 80 312 50 330 C40 300 44 260 56 190Z" fill="${o.hairDark}"/>`
      : "";
    const ponytail = o.longHair
      ? `<path class="pony" d="M170 130 C220 150 222 240 196 300 C186 250 184 190 166 150Z" fill="${o.hairDark}"/>`
      : "";
    const bangs = o.longHair
      ? `<path d="M60 180 C56 116 98 100 124 102 C166 104 188 140 182 182 C170 152 148 136 120 134 C100 150 80 166 60 180Z" fill="${o.hair}"/>`
      : `<path d="M62 176 C58 120 92 104 120 104 C150 104 184 120 178 176 C170 150 150 140 120 140 C94 140 72 150 62 176Z" fill="${o.hair}"/>`;
    const cap = o.cap
      ? `<path d="M58 156 C58 104 90 90 120 90 C150 90 182 104 182 156Z" fill="#1d2d5c"/>
         <rect x="58" y="138" width="124" height="18" fill="#2a3f7a"/>
         <path d="M50 156 Q120 172 192 156 L190 168 Q120 186 52 168Z" fill="#111827"/>
         <circle cx="120" cy="124" r="9" fill="#f2c94c" stroke="#b8901f" stroke-width="2"/>`
      : "";
    const mustache = o.mustache
      ? `<path d="M98 220 Q110 210 120 218 Q130 210 142 220 Q132 230 120 224 Q108 230 98 220Z" fill="${o.hair}"/>`
      : "";
    const torso = o.uniform
      ? `<path d="M24 420 C24 334 60 306 120 302 C180 306 216 334 216 420Z" fill="#1d2d5c"/>
         <path d="M98 302 L120 360 L142 302Z" fill="#f1f3f5"/>
         <path d="M114 312 L126 312 L130 372 L120 384 L110 372Z" fill="#c92a2a"/>
         <path d="M98 302 L120 360 L84 330Z M142 302 L120 360 L156 330Z" fill="#16244a"/>
         <rect x="152" y="350" width="30" height="20" rx="3" fill="#e9ecef"/>
         <rect x="156" y="355" width="22" height="3" fill="#adb5bd"/><rect x="156" y="361" width="16" height="3" fill="#adb5bd"/>
         <circle cx="120" cy="396" r="4" fill="#f2c94c"/>`
      : `<path d="M24 420 C24 334 60 306 120 302 C180 306 216 334 216 420Z" fill="${o.shirt}"/>
         <path d="M80 420 L86 340 Q120 352 154 340 L160 420Z" fill="#f8f1e7"/>
         <path d="M86 340 L92 306 M154 340 L148 306" stroke="#f8f1e7" stroke-width="7" stroke-linecap="round"/>
         <rect x="104" y="372" width="32" height="20" rx="4" fill="#e9dccb"/>
         <text x="120" y="387" text-anchor="middle" font-size="12" font-family="sans-serif" font-weight="700" fill="#b5451b">☀</text>`;
    return `
<svg class="char ${o.id}" viewBox="0 0 240 420" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <g class="breathe">
    ${hairBack}
    ${torso}
    <rect x="104" y="252" width="32" height="58" rx="12" fill="${skinShade}"/>
    <g class="head">
      ${ponytail}
      <ellipse cx="62" cy="200" rx="10" ry="15" fill="${skinShade}"/>
      <ellipse cx="178" cy="200" rx="10" ry="15" fill="${skinShade}"/>
      ${o.earring ? `<circle cx="62" cy="218" r="4" fill="#f2c94c"/><circle cx="178" cy="218" r="4" fill="#f2c94c"/>` : ""}
      <ellipse cx="120" cy="192" rx="58" ry="66" fill="${skin}"/>
      ${bangs}
      ${cap}
      <path d="M88 176 Q100 168 112 175" stroke="${o.hairDark}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M128 175 Q140 168 152 176" stroke="${o.hairDark}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g class="eyes">
        <ellipse cx="100" cy="194" rx="7" ry="9" fill="#2b2118"/>
        <ellipse cx="140" cy="194" rx="7" ry="9" fill="#2b2118"/>
        <circle cx="102" cy="190" r="2.5" fill="#fff"/>
        <circle cx="142" cy="190" r="2.5" fill="#fff"/>
      </g>
      ${o.glasses ? `<g fill="none" stroke="#343a40" stroke-width="3"><circle cx="100" cy="194" r="15"/><circle cx="140" cy="194" r="15"/><path d="M115 194 L125 194"/></g>` : ""}
      <ellipse cx="86" cy="220" rx="10" ry="6" fill="#ff8787" opacity=".35"/>
      <ellipse cx="154" cy="220" rx="10" ry="6" fill="#ff8787" opacity=".35"/>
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
    lena: character({
      id: "lena", skin: "#f7d5b8", skinShade: "#e8b894", hair: "#d9480f", hairDark: "#a8370b",
      longHair: true, shirt: "#2b8a3e", earring: true,
    }),
    kontrolleur: character({
      id: "kontrolleur", skin: "#f1c9a5", skinShade: "#d9a77f", hair: "#6b5b4b", hairDark: "#4a3f35",
      cap: true, mustache: true, uniform: true, glasses: true,
    }),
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
  };

  return { CHAR_SVG, SCENES };
})();
