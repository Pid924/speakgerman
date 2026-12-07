// เนื้อเรื่องของเกม
// แต่ละโหนด (node) มี:
//   speaker  : id ของตัวละครที่พูด
//   de / th  : ประโยคที่ตัวละครพูด (ภาษาเยอรมัน / คำแปลไทย)
//   reply    : ประโยคที่ผู้เล่นต้องอ่านออกเสียง { de, th, next }
//   choices  : (แทน reply) ตัวเลือกให้ผู้เล่นเลือก แล้วอ่านประโยคนั้น [{ de, th, next }]
//   ending   : (ถ้ามี) โหนดนี้เป็นฉากจบ
//   scene    : (ถ้ามี) เปลี่ยนฉากหลัง

const CHARACTERS = {
  lena: { name: "Lena", avatar: "👩‍🦰", role: "พนักงานคาเฟ่" },
  kontrolleur: { name: "Kontrolleur", avatar: "👮", role: "เจ้าหน้าที่ตรวจตั๋ว" },
  narrator: { name: "", avatar: "📖", role: "" },
};

const SCENES = {
  cafe: { title: "Café Sonne, Berlin", emoji: "☕", bg: "linear-gradient(160deg,#fde7c8,#f7c59f)" },
  ubahn: { title: "U-Bahn, Berlin", emoji: "🚇", bg: "linear-gradient(160deg,#cfe3ff,#9fb8e8)" },
  street: { title: "Berlin Mitte", emoji: "🏛️", bg: "linear-gradient(160deg,#e0f2e9,#a8d5ba)" },
};

const STORY = {
  start: {
    scene: "cafe",
    speaker: "lena",
    de: "Hallo! Willkommen im Café Sonne. Was darf ich dir bringen?",
    th: "สวัสดี! ยินดีต้อนรับสู่คาเฟ่ซอนเนอ รับอะไรดีคะ?",
    reply: { de: "Hallo! Einen Kaffee, bitte.", th: "สวัสดีครับ/ค่ะ! ขอกาแฟหนึ่งแก้วครับ/ค่ะ", next: "milch" },
  },
  milch: {
    speaker: "lena",
    de: "Gerne! Mit Milch oder ohne?",
    th: "ได้เลย! ใส่นมหรือไม่ใส่คะ?",
    reply: { de: "Mit Milch, bitte.", th: "ใส่นมครับ/ค่ะ", next: "woher" },
  },
  woher: {
    speaker: "lena",
    de: "Du bist nicht von hier, oder? Woher kommst du?",
    th: "คุณไม่ใช่คนที่นี่ใช่ไหม? มาจากไหนเหรอ?",
    reply: { de: "Ich komme aus Thailand.", th: "ฉันมาจากประเทศไทย", next: "warum" },
  },

  // ===== ทางแยกที่ 1 =====
  warum: {
    speaker: "lena",
    de: "Oh, Thailand! Was machst du in Berlin?",
    th: "โอ้ ประเทศไทย! มาทำอะไรที่เบอร์ลินเหรอ?",
    choices: [
      { de: "Ich mache hier Urlaub.", th: "ฉันมาเที่ยวพักผ่อน", next: "tor" },
      { de: "Ich lerne hier Deutsch.", th: "ฉันมาเรียนภาษาเยอรมันที่นี่", next: "lob" },
    ],
  },

  // ----- เส้นทางนักท่องเที่ยว -----
  tor: {
    speaker: "lena",
    de: "Super! Hast du schon das Brandenburger Tor gesehen?",
    th: "เยี่ยมเลย! ไปดูประตูบรันเดนบวร์กมาหรือยัง?",
    reply: { de: "Nein, noch nicht. Wo ist es?", th: "ยังเลย มันอยู่ที่ไหนเหรอ?", next: "angebot" },
  },
  angebot: {
    speaker: "lena",
    de: "Nimm die U-Bahn, nur zwei Stationen. Oder ich zeige dir die Stadt nach der Arbeit!",
    th: "นั่งรถไฟใต้ดินไปแค่สองสถานี หรือจะให้ฉันพาเที่ยวหลังเลิกงานก็ได้นะ!",
    choices: [
      { de: "Danke, ich fahre allein mit der U-Bahn.", th: "ขอบคุณ ฉันจะนั่งรถไฟใต้ดินไปเอง", next: "tschuess" },
      { de: "Gerne! Wann bist du fertig?", th: "ยินดีเลย! เธอเลิกงานกี่โมง?", next: "fuenf" },
    ],
  },
  fuenf: {
    speaker: "lena",
    de: "Um fünf Uhr. Wir treffen uns hier vor dem Café.",
    th: "ห้าโมงเย็น เจอกันที่หน้าคาเฟ่นี้นะ",
    reply: { de: "Bis später, Lena!", th: "แล้วเจอกันนะ ลีนา!", next: "end_freunde" },
  },
  tschuess: {
    speaker: "lena",
    de: "Okay! Viel Spaß in Berlin!",
    th: "โอเค! ขอให้สนุกกับเบอร์ลินนะ!",
    reply: { de: "Danke! Tschüss!", th: "ขอบคุณ! บ๊ายบาย!", next: "kontrolle" },
  },

  // ===== ทางแยกที่ 2 (ในรถไฟใต้ดิน) =====
  kontrolle: {
    scene: "ubahn",
    speaker: "kontrolleur",
    de: "Guten Tag. Ihre Fahrkarte, bitte!",
    th: "สวัสดีครับ ขอดูตั๋วโดยสารด้วยครับ!",
    choices: [
      { de: "Hier ist meine Fahrkarte.", th: "นี่ตั๋วของฉันค่ะ/ครับ", next: "gute_fahrt" },
      { de: "Entschuldigung, ich habe keine Fahrkarte.", th: "ขอโทษ ฉันไม่มีตั๋ว", next: "strafe" },
    ],
  },
  gute_fahrt: {
    speaker: "kontrolleur",
    de: "Danke schön. Gute Fahrt!",
    th: "ขอบคุณครับ เดินทางปลอดภัยนะครับ!",
    reply: { de: "Danke, Ihnen auch!", th: "ขอบคุณ คุณก็เช่นกันนะ!", next: "end_allein" },
  },
  strafe: {
    speaker: "kontrolleur",
    de: "Das tut mir leid. Das kostet sechzig Euro.",
    th: "เสียใจด้วยครับ ค่าปรับหกสิบยูโรครับ",
    reply: { de: "Oh nein! Das ist teuer!", th: "โอ้ไม่นะ! แพงจัง!", next: "end_strafe" },
  },

  // ----- เส้นทางนักเรียน -----
  lob: {
    speaker: "lena",
    de: "Toll! Dein Deutsch ist schon sehr gut.",
    th: "เยี่ยมเลย! ภาษาเยอรมันของคุณดีมากแล้วนะ",
    reply: { de: "Danke, aber ich lerne noch.", th: "ขอบคุณ แต่ฉันยังเรียนอยู่", next: "tandem" },
  },
  tandem: {
    speaker: "lena",
    de: "Ich möchte Thailändisch lernen. Wollen wir ein Sprachtandem machen?",
    th: "ฉันอยากเรียนภาษาไทย เรามาแลกเปลี่ยนภาษากันไหม?",
    choices: [
      { de: "Ja, sehr gerne! Hier ist meine Nummer.", th: "ได้เลย ยินดีมาก! นี่เบอร์ของฉัน", next: "samstag" },
      { de: "Tut mir leid, ich habe keine Zeit.", th: "ขอโทษนะ ฉันไม่มีเวลา", next: "schade" },
    ],
  },
  samstag: {
    speaker: "lena",
    de: "Perfekt! Dann treffen wir uns am Samstag.",
    th: "เยี่ยม! งั้นเจอกันวันเสาร์นะ",
    reply: { de: "Ich freue mich!", th: "ฉันตั้งตารอเลย!", next: "end_tandem" },
  },
  schade: {
    speaker: "lena",
    de: "Schade. Na dann, viel Erfolg beim Lernen!",
    th: "น่าเสียดายจัง งั้นขอให้เรียนสำเร็จนะ!",
    reply: { de: "Danke schön. Auf Wiedersehen!", th: "ขอบคุณมาก ลาก่อน!", next: "end_solo" },
  },

  // ===== ฉากจบ =====
  end_freunde: {
    scene: "street",
    ending: {
      id: "freunde", emoji: "🤝", title: "เพื่อนใหม่ในเบอร์ลิน",
      text: "ตอนห้าโมงเย็น ลีนาพาคุณเดินเที่ยวประตูบรันเดนบวร์กและย่านมิทเทอ คุณได้เพื่อนชาวเยอรมันคนแรก!",
    },
  },
  end_allein: {
    scene: "street",
    ending: {
      id: "allein", emoji: "🎒", title: "นักเดินทางเดี่ยวสายมีวินัย",
      text: "คุณซื้อตั๋วไว้เรียบร้อย ไปถึงประตูบรันเดนบวร์กอย่างราบรื่น และถ่ายรูปสวย ๆ กลับมาเพียบ",
    },
  },
  end_strafe: {
    scene: "ubahn",
    ending: {
      id: "strafe", emoji: "💸", title: "โดนปรับ 60 ยูโร",
      text: "บทเรียนราคาแพง! ในเยอรมนีต้องซื้อตั๋ว (Fahrkarte) ก่อนขึ้นรถไฟเสมอ ลองเล่นใหม่แล้วเลือกทางอื่นดูนะ",
    },
  },
  end_tandem: {
    scene: "cafe",
    ending: {
      id: "tandem", emoji: "🏆", title: "คู่หูแลกเปลี่ยนภาษา (ฉากจบที่ดีที่สุด)",
      text: "ทุกวันเสาร์คุณกับลีนาฝึกภาษากัน เธอสอนภาษาเยอรมัน คุณสอนภาษาไทย ไม่กี่เดือนต่อมาคุณพูดเยอรมันได้คล่องขึ้นมาก!",
    },
  },
  end_solo: {
    scene: "cafe",
    ending: {
      id: "solo", emoji: "📚", title: "ตั้งใจเรียนคนเดียว",
      text: "คุณกลับไปตั้งใจเรียนต่อเอง ก็ไปได้ดี แต่บางทีการมีคู่ฝึกพูดอาจช่วยให้เก่งเร็วขึ้นนะ",
    },
  },
};

const ALL_ENDINGS = ["tandem", "freunde", "allein", "solo", "strafe"];
