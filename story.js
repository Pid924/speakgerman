// =====================================================================
//  เนื้อเรื่อง "Neu in Berlin" (ระดับ B1)
//  ทุกโหนดที่มีบทพูดจะมี options 2 ตัวเลือก ผู้เล่นพูดตัวเลือกไหนก็ได้
//  ระบบจะจับเองว่าพูดตัวเลือกไหน แล้วไปที่ next ของตัวเลือกนั้น
//
//  node = { scene?, speaker, de, th, options: [{ de, th, next }, ...] }
//  ending node = { scene?, ending: { id, emoji, title, text } }
// =====================================================================

const CHARACTERS = {
  lena: { name: "Lena", role: "บาริสต้าที่ Café Sonne" },
  kontrolleur: { name: "Herr Krause", role: "เจ้าหน้าที่ตรวจตั๋ว" },
};

const SCENE_NAMES = {
  cafe: "Café Sonne · Berlin-Mitte",
  ubahn: "U-Bahn · Linie U5",
  street: "Unter den Linden",
  museum: "Museumsinsel",
  night: "Kreuzberg bei Nacht",
  home: "Deine neue Wohnung",
};

const STORY = {
  // ------------------------------------------------------------- เปิดเรื่อง
  start: {
    scene: "cafe",
    speaker: "lena",
    de: "Hallo! Du siehst aus, als hättest du einen langen Tag hinter dir. Was darf's sein?",
    th: "สวัสดี! ดูเหมือนคุณเพิ่งผ่านวันที่ยาวนานมานะ รับอะไรดีคะ?",
    options: [
      {
        de: "Ja, ich bin erst gestern angekommen und noch ziemlich müde. Einen großen Kaffee, bitte.",
        th: "ใช่ ฉันเพิ่งมาถึงเมื่อวานและยังเหนื่อยอยู่เลย ขอกาแฟแก้วใหญ่ครับ/ค่ะ",
        next: "neu_kaffee",
      },
      {
        de: "Eigentlich geht es mir gut, aber ich hätte gern einen Tee, weil ich keinen Kaffee vertrage.",
        th: "จริง ๆ ก็สบายดีนะ แต่ขอชาแทน เพราะฉันดื่มกาแฟไม่ค่อยได้",
        next: "neu_tee",
      },
    ],
  },

  neu_kaffee: {
    speaker: "lena",
    de: "Gestern erst? Dann bist du ja ganz neu in Berlin! Was hat dich hierher gebracht?",
    th: "เพิ่งมาเมื่อวานเองเหรอ? งั้นก็เพิ่งมาเบอร์ลินใหม่ ๆ เลยสิ! อะไรพาคุณมาที่นี่ล่ะ?",
    options: [
      {
        de: "Ich bin aus Thailand hierhergezogen, weil ich eine neue Stelle angefangen habe.",
        th: "ฉันย้ายมาจากไทย เพราะเพิ่งเริ่มงานใหม่ที่นี่",
        next: "job",
      },
      {
        de: "Ich mache hier einen Sprachkurs, damit ich später an einer Uni studieren kann.",
        th: "ฉันมาเรียนคอร์สภาษา เพื่อที่จะได้เข้ามหาวิทยาลัยในภายหลัง",
        next: "studium",
      },
    ],
  },

  neu_tee: {
    speaker: "lena",
    de: "Kein Problem, unser Kräutertee ist sowieso der beste in der Stadt. Wohnst du schon lange in Berlin?",
    th: "ไม่มีปัญหา ชาสมุนไพรของเราอร่อยที่สุดในเมืองอยู่แล้ว คุณอยู่เบอร์ลินมานานหรือยัง?",
    options: [
      {
        de: "Nein, ich bin aus Thailand hierhergezogen, weil ich eine neue Stelle angefangen habe.",
        th: "ยังเลย ฉันย้ายมาจากไทย เพราะเพิ่งเริ่มงานใหม่ที่นี่",
        next: "job",
      },
      {
        de: "Nein, ich mache hier einen Sprachkurs, damit ich später an einer Uni studieren kann.",
        th: "ยังเลย ฉันมาเรียนคอร์สภาษา เพื่อที่จะได้เข้ามหาวิทยาลัยในภายหลัง",
        next: "studium",
      },
    ],
  },

  // ------------------------------------------------------------- เส้นทางทำงาน
  job: {
    speaker: "lena",
    de: "Wie spannend! Hast du schon etwas von der Stadt gesehen, oder warst du nur mit dem Umzug beschäftigt?",
    th: "น่าตื่นเต้นจัง! ได้เที่ยวดูเมืองบ้างหรือยัง หรือยุ่งแต่เรื่องย้ายบ้าน?",
    options: [
      {
        de: "Ich habe schon das Brandenburger Tor gesehen, aber in den Museen war ich noch nicht.",
        th: "ไปดูประตูบรันเดนบวร์กมาแล้ว แต่ยังไม่ได้ไปพิพิธภัณฑ์เลย",
        next: "museum_angebot",
      },
      {
        de: "Nein, leider noch nicht. Ich hatte bisher überhaupt keine Zeit dafür.",
        th: "ยังเลย น่าเสียดาย จนถึงตอนนี้ไม่มีเวลาเลย",
        next: "abend_angebot",
      },
    ],
  },

  museum_angebot: {
    speaker: "lena",
    de: "Dann musst du unbedingt auf die Museumsinsel! Ich habe am Samstag frei. Hättest du Lust, mitzukommen?",
    th: "งั้นต้องไปเกาะพิพิธภัณฑ์ให้ได้! วันเสาร์ฉันว่าง อยากไปด้วยกันไหม?",
    options: [
      {
        de: "Das wäre toll! Wann und wo sollen wir uns treffen?",
        th: "ดีมากเลย! เราจะเจอกันกี่โมงและที่ไหนดี?",
        next: "end_museum",
      },
      {
        de: "Danke für das Angebot, aber ich gehe lieber allein, um in Ruhe alles anzuschauen.",
        th: "ขอบคุณที่ชวนนะ แต่ฉันอยากไปคนเดียว จะได้ดูทุกอย่างแบบสบาย ๆ",
        next: "weg",
      },
    ],
  },

  weg: {
    speaker: "lena",
    de: "Klar, verstehe ich. Am schnellsten kommst du mit der U5 dorthin, das sind nur drei Stationen.",
    th: "ได้สิ เข้าใจ ไปทางที่เร็วที่สุดคือรถไฟใต้ดินสาย U5 แค่สามสถานีเอง",
    options: [
      {
        de: "Danke für den Tipp! Muss ich das Ticket vorher am Automaten kaufen?",
        th: "ขอบคุณสำหรับคำแนะนำ! ต้องซื้อตั๋วที่ตู้ก่อนขึ้นไหม?",
        next: "ticket_tipp",
      },
      {
        de: "Alles klar, ich finde den Weg bestimmt auch ohne Hilfe.",
        th: "โอเค ฉันหาทางไปเองได้แน่นอน",
        next: "kontrolle_ohne",
      },
    ],
  },

  ticket_tipp: {
    speaker: "lena",
    de: "Ja, unbedingt! In der U-Bahn wird oft kontrolliert, und ohne Ticket wird es richtig teuer.",
    th: "ใช่ ต้องซื้อเลย! บนรถไฟใต้ดินมีตรวจตั๋วบ่อย ถ้าไม่มีตั๋วจะโดนปรับแพงมาก",
    options: [
      {
        de: "Gut zu wissen, dann kaufe ich mir gleich eine Tageskarte.",
        th: "ดีที่รู้ งั้นฉันจะซื้อตั๋วรายวันเลย",
        next: "kontrolle_mit",
      },
      {
        de: "Danke, dann hole ich mir am besten ein Monatsticket.",
        th: "ขอบคุณ งั้นซื้อตั๋วรายเดือนไปเลยดีกว่า",
        next: "kontrolle_mit",
      },
    ],
  },

  kontrolle_mit: {
    scene: "ubahn",
    speaker: "kontrolleur",
    de: "Guten Tag, die Fahrscheine bitte! ... Alles in Ordnung, vielen Dank.",
    th: "สวัสดีครับ ขอตรวจตั๋วครับ! ... เรียบร้อยครับ ขอบคุณมาก",
    options: [
      {
        de: "Entschuldigung, können Sie mir sagen, wo ich für die Museumsinsel aussteigen muss?",
        th: "ขอโทษนะครับ/คะ ช่วยบอกได้ไหมว่าต้องลงที่ไหนถ้าจะไปเกาะพิพิธภัณฑ์?",
        next: "end_allein",
      },
      {
        de: "Gern geschehen! Ich wünsche Ihnen noch einen schönen Tag.",
        th: "ยินดีครับ/ค่ะ! ขอให้มีวันที่ดีนะครับ/คะ",
        next: "end_allein",
      },
    ],
  },

  kontrolle_ohne: {
    scene: "ubahn",
    speaker: "kontrolleur",
    de: "Guten Tag, Ihren Fahrschein bitte! Sie haben keinen? Das kostet sechzig Euro.",
    th: "สวัสดีครับ ขอดูตั๋วครับ! ไม่มีเหรอครับ? ค่าปรับหกสิบยูโรครับ",
    options: [
      {
        de: "Es tut mir leid, ich wusste nicht, dass man das Ticket vorher kaufen muss.",
        th: "ขอโทษครับ/ค่ะ ฉันไม่รู้ว่าต้องซื้อตั๋วก่อนขึ้น",
        next: "end_strafe",
      },
      {
        de: "Das ist zwar ärgerlich, aber ich habe daraus auf jeden Fall gelernt.",
        th: "น่าหงุดหงิดนะ แต่ได้บทเรียนแน่นอน",
        next: "end_strafe",
      },
    ],
  },

  abend_angebot: {
    speaker: "lena",
    de: "Wenn du möchtest, zeige ich dir heute Abend nach meiner Schicht mein Lieblingsviertel Kreuzberg.",
    th: "ถ้าอยาก คืนนี้หลังเลิกงาน ฉันจะพาไปเที่ยวย่านโปรดของฉัน ครอยซ์แบร์ก",
    options: [
      {
        de: "Sehr gern! Ich würde mich freuen, ein paar Leute aus Berlin kennenzulernen.",
        th: "ยินดีมาก! ฉันอยากรู้จักคนเบอร์ลินบ้าง",
        next: "end_kreuzberg",
      },
      {
        de: "Lieber nicht, ich muss heute noch meine Möbel aufbauen.",
        th: "ไม่ดีกว่า วันนี้ฉันยังต้องประกอบเฟอร์นิเจอร์อยู่",
        next: "end_wohnung",
      },
    ],
  },

  // ------------------------------------------------------------- เส้นทางเรียน
  studium: {
    speaker: "lena",
    de: "Respekt! Wie lange lernst du denn schon Deutsch? Du sprichst nämlich ziemlich flüssig.",
    th: "นับถือเลย! เรียนภาษาเยอรมันมานานแค่ไหนแล้ว? พูดคล่องมากเลยนะ",
    options: [
      {
        de: "Seit ungefähr zwei Jahren, aber das Sprechen fällt mir immer noch schwer.",
        th: "ประมาณสองปีแล้ว แต่การพูดยังยากสำหรับฉันอยู่",
        next: "tandem_frage",
      },
      {
        de: "Erst seit einem Jahr, aber ich übe jeden Tag mit Podcasts und Serien.",
        th: "เพิ่งปีเดียวเอง แต่ฉันฝึกทุกวันด้วยพอดแคสต์และซีรีส์",
        next: "tandem_frage",
      },
    ],
  },

  tandem_frage: {
    speaker: "lena",
    de: "Ich lerne übrigens Thailändisch, weil ich nächstes Jahr nach Bangkok reisen will. Hättest du Lust auf ein Sprachtandem?",
    th: "จริง ๆ ฉันกำลังเรียนภาษาไทย เพราะปีหน้าจะไปเที่ยวกรุงเทพฯ สนใจแลกเปลี่ยนภาษากันไหม?",
    options: [
      {
        de: "Auf jeden Fall! So können wir uns gegenseitig helfen.",
        th: "แน่นอน! แบบนี้เราจะได้ช่วยกันและกัน",
        next: "tandem_ort",
      },
      {
        de: "Das klingt interessant, aber im Moment habe ich leider zu viel zu tun.",
        th: "น่าสนใจนะ แต่ตอนนี้ฉันมีเรื่องต้องทำเยอะเกินไป",
        next: "tandem_nein",
      },
    ],
  },

  tandem_ort: {
    speaker: "lena",
    de: "Super! Sollen wir uns lieber hier im Café treffen oder online sprechen?",
    th: "เยี่ยม! เราจะเจอกันที่คาเฟ่นี้ หรือคุยกันออนไลน์ดี?",
    options: [
      {
        de: "Am liebsten hier im Café, denn persönlich lernt man viel besser.",
        th: "ที่คาเฟ่นี้ดีที่สุด เพราะเจอกันตัวจริงเรียนรู้ได้ดีกว่ามาก",
        next: "end_tandem",
      },
      {
        de: "Online wäre praktischer für mich, weil ich ziemlich weit weg wohne.",
        th: "ออนไลน์สะดวกกว่าสำหรับฉัน เพราะบ้านค่อนข้างไกล",
        next: "end_online",
      },
    ],
  },

  tandem_nein: {
    speaker: "lena",
    de: "Schade! Aber falls du deine Meinung änderst, schreibe ich dir meine Nummer auf.",
    th: "น่าเสียดาย! แต่ถ้าเปลี่ยนใจ ฉันจะเขียนเบอร์ไว้ให้นะ",
    options: [
      {
        de: "Danke, ich melde mich bestimmt, sobald ich mehr Zeit habe.",
        th: "ขอบคุณ ฉันจะติดต่อไปแน่นอนเมื่อมีเวลามากขึ้น",
        next: "end_spaeter",
      },
      {
        de: "Das ist nett, aber ich konzentriere mich lieber erst einmal auf meinen Kurs.",
        th: "ใจดีจัง แต่ตอนนี้ฉันขอโฟกัสกับคอร์สเรียนก่อน",
        next: "end_solo",
      },
    ],
  },

  // ------------------------------------------------------------- ฉากจบ
  end_museum: {
    scene: "museum",
    ending: { id: "museum", emoji: "🏛️", title: "สุดสัปดาห์ที่เกาะพิพิธภัณฑ์",
      text: "วันเสาร์คุณกับลีนาไปดูรูปปั้นเนเฟอร์ติติด้วยกัน คุยกันเป็นภาษาเยอรมันทั้งวัน และได้เพื่อนสนิทคนแรกในเบอร์ลิน!" },
  },
  end_allein: {
    scene: "museum",
    ending: { id: "allein", emoji: "🎒", title: "นักเดินทางผู้รอบคอบ",
      text: "คุณซื้อตั๋วไว้เรียบร้อย ผ่านการตรวจตั๋วสบาย ๆ และใช้เวลาทั้งวันที่พิพิธภัณฑ์แบบไม่รีบ" },
  },
  end_strafe: {
    scene: "ubahn",
    ending: { id: "strafe", emoji: "💸", title: "โดนปรับ 60 ยูโร",
      text: "บทเรียนราคาแพง! ในเยอรมนีต้องซื้อและมีตั๋ว (Fahrschein) ก่อนขึ้นรถไฟเสมอ ครั้งหน้าลองถามลีนาเรื่องตั๋วดูนะ" },
  },
  end_kreuzberg: {
    scene: "night",
    ending: { id: "kreuzberg", emoji: "🌃", title: "คืนแรกในครอยซ์แบร์ก",
      text: "ลีนาพาไปกินเคบับ ฟังดนตรีสดริมคลอง และแนะนำเพื่อน ๆ ให้รู้จัก เบอร์ลินเริ่มรู้สึกเหมือนบ้านแล้ว" },
  },
  end_wohnung: {
    scene: "home",
    ending: { id: "wohnung", emoji: "📦", title: "บ้านใหม่ที่เรียบร้อย",
      text: "คุณประกอบเฟอร์นิเจอร์จนเสร็จ บ้านน่าอยู่มาก แต่ก็ยังไม่มีเพื่อนในเมืองนี้เลย ครั้งหน้าลองตอบรับคำชวนดูไหม?" },
  },
  end_tandem: {
    scene: "cafe",
    ending: { id: "tandem", emoji: "🏆", title: "คู่หูแลกเปลี่ยนภาษา (ฉากจบที่ดีที่สุด)",
      text: "ทุกวันเสาร์คุณกับลีนาเจอกันที่คาเฟ่ ผลัดกันสอนภาษา ไม่กี่เดือนต่อมาคุณสอบ B2 ผ่าน และลีนาก็สั่งผัดไทยเป็นภาษาไทยได้แล้ว!" },
  },
  end_online: {
    scene: "home",
    ending: { id: "online", emoji: "💻", title: "เพื่อนภาษาออนไลน์",
      text: "คุณกับลีนาวิดีโอคอลกันทุกสัปดาห์ สะดวกดีและได้ฝึกพูดสม่ำเสมอ ภาษาเยอรมันของคุณดีขึ้นเรื่อย ๆ" },
  },
  end_spaeter: {
    scene: "cafe",
    ending: { id: "spaeter", emoji: "📱", title: "เบอร์โทรในกระเป๋า",
      text: "หนึ่งเดือนต่อมา คุณส่งข้อความหาลีนา และเริ่มฝึกภาษาด้วยกันในที่สุด บางครั้งก็ต้องใช้เวลาหน่อย" },
  },
  end_solo: {
    scene: "home",
    ending: { id: "solo", emoji: "📚", title: "ตั้งใจเรียนคนเดียว",
      text: "คุณทุ่มเทกับคอร์สเรียนจนได้เกรดดี แต่การพูดยังไม่ค่อยคล่อง บางทีการมีคู่ฝึกพูดอาจช่วยได้มากนะ" },
  },
};

const ALL_ENDINGS = ["tandem", "museum", "kreuzberg", "online", "spaeter", "allein", "wohnung", "solo", "strafe"];
