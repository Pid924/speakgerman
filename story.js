// =====================================================================
//  เนื้อเรื่อง "Neu in Berlin" (ระดับ B1)
//  ทุกโหนดที่มีบทพูดจะมี options 2 ตัวเลือก ผู้เล่นพูดตัวเลือกไหนก็ได้
//  ระบบจะจับเองว่าพูดตัวเลือกไหน แล้วไปที่ next ของตัวเลือกนั้น
//
//  node = { scene?, speaker, de, th, options: [{ de, th, next }, ...] }
//  ending node = { scene?, ending: { id, emoji, title, text } }
// =====================================================================

const CHARACTERS = {
  lena: { name: "Lena", role: "บาริสต้าที่ Café Sonne", gender: "f" },
  kontrolleur: { name: "Herr Krause", role: "เจ้าหน้าที่ตรวจตั๋ว", gender: "m" },
  aerztin: { name: "Dr. Wagner", role: "แพทย์ประจำคลินิก", gender: "f" },
  vermieterin: { name: "Frau Schmidt", role: "เจ้าของห้องเช่า", gender: "f" },
  chef: { name: "Herr Yilmaz", role: "ผู้จัดการฝ่ายบุคคล", gender: "m" },
  jonas: { name: "Jonas", role: "เพื่อนร่วมงาน", gender: "m" },
  max: { name: "Max", role: "เพื่อนชาวเยอรมัน", gender: "m" },
  opa: { name: "Herr Schulze", role: "คุณลุงแถวบ้าน", gender: "m", old: true },
  wirt: { name: "Herr Bauer", role: "เจ้าของร้านอาหาร", gender: "m" },
};

const SCENE_NAMES = {
  cafe: "Café Sonne · Berlin-Mitte",
  ubahn: "U-Bahn · Linie U5",
  street: "Unter den Linden",
  museum: "Museumsinsel",
  night: "Kreuzberg bei Nacht",
  home: "Deine neue Wohnung",
  praxis: "Hausarztpraxis Dr. Wagner",
  wohnung: "Wohnungsbesichtigung · Prenzlauer Berg",
  buero: "Vorstellungsgespräch · TechNova GmbH",
  kueche: "Teeküche im Büro · Montagmorgen",
  maxroom: "Bei Max · Altbauwohnung in Friedrichshain",
  kiez: "Straßenecke in Prenzlauer Berg · Sonntag",
  gasthaus: "Gasthaus Zur Linde · Schöneberg",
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


// =====================================================================
//  สถานการณ์ที่ 2: หาหมอ (Beim Arzt)
// =====================================================================
Object.assign(STORY, {
  arzt_start: {
    scene: "praxis", speaker: "aerztin",
    de: "Guten Tag! Nehmen Sie bitte Platz. Was führt Sie heute zu mir?",
    th: "สวัสดีค่ะ เชิญนั่งค่ะ วันนี้มีอาการอะไรมาคะ?",
    options: [
      { de: "Seit drei Tagen habe ich starke Kopfschmerzen und kann nachts kaum schlafen.",
        th: "ฉันปวดหัวมากมาสามวันแล้ว และกลางคืนแทบนอนไม่หลับ", next: "arzt_kopf" },
      { de: "Ich habe mir beim Joggen den Fuß verletzt, und jetzt ist er ziemlich geschwollen.",
        th: "ฉันเจ็บเท้าตอนวิ่ง และตอนนี้มันบวมมาก", next: "arzt_fuss" },
    ],
  },
  arzt_kopf: {
    speaker: "aerztin",
    de: "Hatten Sie in letzter Zeit viel Stress, oder haben Sie vielleicht zu wenig getrunken?",
    th: "ช่วงนี้เครียดมากไหมคะ หรืออาจจะดื่มน้ำน้อยเกินไป?",
    options: [
      { de: "Ja, ich habe gerade sehr viel Stress bei der Arbeit, weil ein großes Projekt bald endet.",
        th: "ใช่ ตอนนี้เครียดเรื่องงานมาก เพราะโปรเจกต์ใหญ่ใกล้จะจบแล้ว", next: "arzt_stress" },
      { de: "Eigentlich nicht, aber ich sitze jeden Tag mindestens zehn Stunden vor dem Computer.",
        th: "ไม่ค่อยนะ แต่ฉันนั่งหน้าคอมพิวเตอร์อย่างน้อยวันละสิบชั่วโมง", next: "arzt_computer" },
    ],
  },
  arzt_stress: {
    speaker: "aerztin",
    de: "Dann sollten Sie sich ein paar Tage ausruhen. Soll ich Sie für den Rest der Woche krankschreiben?",
    th: "งั้นควรพักสักสองสามวันนะคะ ให้หมอออกใบรับรองแพทย์ให้หยุดงานถึงสิ้นสัปดาห์ไหมคะ?",
    options: [
      { de: "Ja, bitte. Ich glaube, eine Pause würde mir wirklich guttun.",
        th: "ได้ครับ/ค่ะ ฉันคิดว่าการได้พักจะดีกับฉันจริง ๆ", next: "end_erholung" },
      { de: "Lieber nicht, ich nehme einfach eine Tablette und arbeite weiter.",
        th: "ไม่ดีกว่า ฉันจะกินยาแล้วทำงานต่อ", next: "end_tablette" },
    ],
  },
  arzt_computer: {
    speaker: "aerztin",
    de: "Das erklärt einiges. Vielleicht liegt es an Ihren Augen. Tragen Sie normalerweise eine Brille?",
    th: "นั่นอธิบายได้หลายอย่าง อาจเป็นเพราะสายตา ปกติใส่แว่นไหมคะ?",
    options: [
      { de: "Nein, ich habe bisher noch nie eine Brille gebraucht.",
        th: "ไม่เคยเลย จนถึงตอนนี้ไม่เคยต้องใช้แว่น", next: "end_augen" },
      { de: "Ja, aber ich trage sie fast nie, weil sie mich bei der Arbeit stört.",
        th: "ใส่ แต่แทบไม่เคยใส่เลย เพราะมันเกะกะเวลาทำงาน", next: "end_brille" },
    ],
  },
  arzt_fuss: {
    speaker: "aerztin",
    de: "Oh, das sieht nicht gut aus. Können Sie den Fuß noch bewegen, oder tut es zu sehr weh?",
    th: "โอ้ ดูไม่ค่อยดีเลย ยังขยับเท้าได้ไหม หรือเจ็บเกินไป?",
    options: [
      { de: "Ich kann ihn ein bisschen bewegen, aber das Auftreten tut sehr weh.",
        th: "ขยับได้นิดหน่อย แต่เวลาลงน้ำหนักเจ็บมาก", next: "arzt_roentgen" },
      { de: "Bewegen geht schon, und es ist heute viel besser als gestern.",
        th: "ขยับได้ และวันนี้ดีขึ้นกว่าเมื่อวานเยอะแล้ว", next: "arzt_salbe" },
    ],
  },
  arzt_roentgen: {
    speaker: "aerztin",
    de: "Sicherheitshalber möchte ich ein Röntgenbild machen lassen. Könnten Sie heute Nachmittag noch einmal vorbeikommen?",
    th: "เพื่อความแน่ใจ หมออยากให้ไปเอกซเรย์ บ่ายนี้กลับมาอีกครั้งได้ไหมคะ?",
    options: [
      { de: "Natürlich, ich nehme mir den Nachmittag frei.",
        th: "ได้เลย ฉันจะลางานช่วงบ่าย", next: "end_roentgen" },
      { de: "Heute passt es leider nicht. Könnten wir einen Termin für morgen vereinbaren?",
        th: "วันนี้ไม่สะดวกเลย นัดเป็นพรุ่งนี้ได้ไหม?", next: "end_morgen" },
    ],
  },
  arzt_salbe: {
    speaker: "aerztin",
    de: "Dann ist es wahrscheinlich nur eine Verstauchung. Ich verschreibe Ihnen eine Salbe. Haben Sie noch Fragen?",
    th: "งั้นน่าจะแค่ข้อเท้าแพลง หมอจะสั่งยาทาให้ มีคำถามอะไรอีกไหมคะ?",
    options: [
      { de: "Wie lange sollte ich warten, bevor ich wieder Sport mache?",
        th: "ควรรอนานแค่ไหนก่อนจะกลับไปออกกำลังกาย?", next: "end_geduld" },
      { de: "Nein, das war alles. Vielen Dank für Ihre Hilfe, Frau Doktor.",
        th: "ไม่มีแล้ว ขอบคุณมากที่ช่วยนะครับ/คะ คุณหมอ", next: "end_salbe" },
    ],
  },
  end_erholung: { scene: "home", ending: { id: "erholung", emoji: "🛌", title: "พักผ่อนเต็มที่",
    text: "คุณได้ใบรับรองแพทย์ (Krankschreibung) พักผ่อนสามวัน อาการปวดหัวหายไป และกลับไปทำงานด้วยพลังเต็มเปี่ยม" } },
  end_tablette: { scene: "buero", ending: { id: "tablette", emoji: "💊", title: "ฝืนทำงานต่อ",
    text: "ยาช่วยได้แค่ชั่วคราว อีกสัปดาห์คุณก็ต้องกลับไปหาหมออีก ครั้งหน้าลองพักบ้างนะ ในเยอรมนีการลาป่วยเป็นเรื่องปกติ" } },
  end_augen: { scene: "praxis", ending: { id: "augen", emoji: "👓", title: "แว่นอันแรก",
    text: "หมอส่งตัวไปหาจักษุแพทย์ (Augenarzt) ปรากฏว่าคุณสายตาสั้นนิดหน่อย พอได้แว่นใหม่ อาการปวดหัวก็หายไปเลย" } },
  end_brille: { scene: "buero", ending: { id: "brille", emoji: "🤓", title: "ใส่แว่นซะที",
    text: "หมอแนะนำให้ใส่แว่นทุกครั้งที่ทำงานและพักสายตาทุกชั่วโมง ทำตามไม่กี่วัน อาการปวดหัวก็ดีขึ้นมาก" } },
  end_roentgen: { scene: "praxis", ending: { id: "roentgen", emoji: "🩻", title: "ผลเอกซเรย์ปลอดภัย",
    text: "ผลเอกซเรย์ออกมาว่ากระดูกไม่หัก แค่เอ็นอักเสบ คุณได้ผ้าพันและไม้ค้ำ อีกสองสัปดาห์ก็เดินได้ปกติ" } },
  end_morgen: { scene: "home", ending: { id: "morgen", emoji: "📅", title: "นัดพรุ่งนี้",
    text: "คืนนั้นเท้าบวมขึ้นอีก แต่พรุ่งนี้หมอก็ดูแลให้เรียบร้อย ครั้งหน้าถ้าเจ็บมาก รีบตรวจเลยดีกว่านะ" } },
  end_geduld: { scene: "museum", ending: { id: "geduld", emoji: "🏃", title: "นักวิ่งผู้อดทน",
    text: "หมอบอกให้รอสองสัปดาห์ คุณทำตามอย่างเคร่งครัด และกลับมาวิ่งในสวนเทียร์การ์เทินได้อย่างปลอดภัย" } },
  end_salbe: { scene: "home", ending: { id: "salbe", emoji: "🧴", title: "ยาทาวิเศษ",
    text: "คุณไปรับยาที่ร้านขายยา (Apotheke) ทายาทุกวัน ไม่กี่วันเท้าก็หายบวม แต่รีบกลับไปวิ่งเร็วไปหน่อยนะ" } },
});

// =====================================================================
//  สถานการณ์ที่ 3: ดูห้องเช่า (Wohnungsbesichtigung)
// =====================================================================
Object.assign(STORY, {
  wg_start: {
    scene: "wohnung", speaker: "vermieterin",
    de: "Guten Tag! Sie sind bestimmt wegen der Wohnungsbesichtigung hier. Kommen Sie doch herein!",
    th: "สวัสดีค่ะ! คุณคงมาดูห้องใช่ไหม เชิญเข้ามาเลยค่ะ!",
    options: [
      { de: "Guten Tag, Frau Schmidt! Vielen Dank, dass ich die Wohnung heute schon anschauen darf.",
        th: "สวัสดีครับ/ค่ะ คุณชมิดท์! ขอบคุณที่ให้มาดูห้องได้ตั้งแต่วันนี้", next: "wg_tour" },
      { de: "Guten Tag! Entschuldigen Sie bitte die Verspätung, die U-Bahn hatte eine Störung.",
        th: "สวัสดีครับ/ค่ะ! ขอโทษที่มาสาย รถไฟใต้ดินขัดข้อง", next: "wg_spaet" },
    ],
  },
  wg_spaet: {
    speaker: "vermieterin",
    de: "Kein Problem, das passiert in Berlin leider öfter. Haben Sie das Haus denn gleich gefunden?",
    th: "ไม่เป็นไรค่ะ ที่เบอร์ลินเกิดขึ้นบ่อย แล้วหาตึกเจอเลยไหมคะ?",
    options: [
      { de: "Ja, dank Ihrer genauen Beschreibung habe ich es sofort gefunden.",
        th: "เจอเลย เพราะคุณบอกทางละเอียดมาก", next: "wg_tour" },
      { de: "Nicht ganz, ich bin zuerst zum falschen Eingang gegangen.",
        th: "ไม่เชิง ตอนแรกฉันไปผิดทางเข้า", next: "wg_tour" },
    ],
  },
  wg_tour: {
    speaker: "vermieterin",
    de: "Das hier ist das Wohnzimmer. Es ist sehr hell und ruhig, weil die Fenster zum Hof gehen. Was ist Ihnen bei einer Wohnung besonders wichtig?",
    th: "นี่คือห้องนั่งเล่น สว่างและเงียบมาก เพราะหน้าต่างหันเข้าสวนด้านใน คุณให้ความสำคัญกับอะไรเป็นพิเศษเวลาเลือกห้อง?",
    options: [
      { de: "Mir ist wichtig, dass die Wohnung ruhig ist, denn ich arbeite oft von zu Hause.",
        th: "สำหรับฉัน ห้องต้องเงียบ เพราะฉันทำงานที่บ้านบ่อย", next: "wg_fragen" },
      { de: "Für mich ist vor allem die Miete wichtig, weil ich noch nicht so viel verdiene.",
        th: "สำหรับฉัน ค่าเช่าสำคัญที่สุด เพราะยังมีรายได้ไม่มาก", next: "wg_miete" },
    ],
  },
  wg_miete: {
    speaker: "vermieterin",
    de: "Die Kaltmiete beträgt siebenhundertfünfzig Euro, dazu kommen etwa hundertfünfzig Euro Nebenkosten. Passt das in Ihr Budget?",
    th: "ค่าเช่าไม่รวมค่าน้ำไฟ 750 ยูโร บวกค่าใช้จ่ายส่วนกลางอีกประมาณ 150 ยูโร อยู่ในงบไหมคะ?",
    options: [
      { de: "Das ist etwas mehr, als ich geplant hatte, aber ich könnte es schaffen.",
        th: "แพงกว่าที่วางแผนไว้นิดหน่อย แต่ก็น่าจะไหว", next: "wg_unterlagen" },
      { de: "Ehrlich gesagt ist mir das zu teuer. Könnten Sie mit dem Preis etwas runtergehen?",
        th: "พูดตรง ๆ แพงไปสำหรับฉัน ลดราคาลงได้อีกหน่อยไหม?", next: "wg_verhandeln" },
    ],
  },
  wg_verhandeln: {
    speaker: "vermieterin",
    de: "Leider nicht. Für diese Lage ist der Preis wirklich fair, und es gibt schon viele Interessenten.",
    th: "ไม่ได้ค่ะ สำหรับทำเลนี้ราคานี้ยุติธรรมแล้ว และมีคนสนใจเยอะด้วย",
    options: [
      { de: "Verstehe. Dann suche ich lieber weiter, aber vielen Dank für Ihre Zeit.",
        th: "เข้าใจครับ/ค่ะ งั้นฉันขอหาที่อื่นต่อ แต่ขอบคุณที่สละเวลานะ", next: "end_weitersuchen" },
      { de: "Na gut, ich nehme sie trotzdem, weil die Lage einfach perfekt ist.",
        th: "ก็ได้ ฉันเอาห้องนี้ เพราะทำเลดีมากจริง ๆ", next: "wg_unterlagen" },
    ],
  },
  wg_fragen: {
    speaker: "vermieterin",
    de: "Da sind Sie hier genau richtig. Haben Sie sonst noch Fragen zur Wohnung?",
    th: "งั้นที่นี่เหมาะกับคุณเลยค่ะ มีคำถามอื่นเกี่ยวกับห้องอีกไหมคะ?",
    options: [
      { de: "Darf man hier eigentlich Haustiere halten? Ich habe nämlich eine Katze.",
        th: "ที่นี่เลี้ยงสัตว์ได้ไหม? พอดีฉันมีแมวหนึ่งตัว", next: "wg_katze" },
      { de: "Ab wann wäre die Wohnung frei, und wie hoch ist die Kaution?",
        th: "ห้องว่างตั้งแต่เมื่อไหร่ และค่ามัดจำเท่าไหร่?", next: "wg_unterlagen" },
    ],
  },
  wg_katze: {
    speaker: "vermieterin",
    de: "Eine Katze? Eigentlich sind Haustiere hier nicht erlaubt. Aber ich muss zugeben, ich liebe Katzen.",
    th: "แมวเหรอ? จริง ๆ ที่นี่ไม่อนุญาตให้เลี้ยงสัตว์ แต่ต้องยอมรับว่าฉันรักแมวมาก",
    options: [
      { de: "Sie ist sehr ruhig, und ich verspreche Ihnen, dass es keine Probleme geben wird.",
        th: "แมวฉันเงียบมาก และฉันสัญญาว่าจะไม่มีปัญหาแน่นอน", next: "end_katze" },
      { de: "Schade, dann müsste ich mir leider eine andere Wohnung suchen.",
        th: "น่าเสียดาย งั้นฉันคงต้องหาห้องอื่น", next: "end_weitersuchen" },
    ],
  },
  wg_unterlagen: {
    speaker: "vermieterin",
    de: "Die Wohnung gefällt Ihnen? Das freut mich! Wann könnten Sie denn einziehen?",
    th: "ชอบห้องนี้เหรอ? ดีใจจัง! แล้วคุณจะย้ายเข้ามาได้เมื่อไหร่?",
    options: [
      { de: "Sofort! Ich könnte schon am ersten des nächsten Monats einziehen.",
        th: "ได้ทันทีเลย! ย้ายเข้าได้ตั้งแต่วันที่หนึ่งของเดือนหน้า", next: "end_vertrag" },
      { de: "Leider erst in drei Monaten, ich muss vorher meine alte Wohnung kündigen.",
        th: "เสียดายที่ต้องอีกสามเดือน เพราะต้องแจ้งยกเลิกห้องเก่าก่อน", next: "end_warteliste" },
    ],
  },
  end_vertrag: { scene: "home", ending: { id: "vertrag", emoji: "🔑", title: "ได้กุญแจห้องใหม่!",
    text: "เพราะย้ายเข้าได้เร็ว คุณชมิดท์จึงเซ็นสัญญากับคุณทันที ในเบอร์ลินที่หาห้องยาก นี่คือชัยชนะครั้งใหญ่!" } },
  end_warteliste: { scene: "wohnung", ending: { id: "warteliste", emoji: "⏳", title: "ช้าไปนิดเดียว",
    text: "คุณชมิดท์อยากได้ผู้เช่าที่ย้ายเข้าได้เร็ว ห้องเลยไปเป็นของคนที่มาดูห้องต่อจากคุณ บทเรียน: ในเบอร์ลิน ห้องดี ๆ ไม่รอใคร!" } },
  end_katze: { scene: "home", ending: { id: "katze", emoji: "🐈", title: "บ้านใหม่ของเจ้าเหมียว",
    text: "คุณชมิดท์ยอมให้เลี้ยงแมวเป็นกรณีพิเศษ และแวะมาเยี่ยมเจ้าเหมียวทุกสัปดาห์พร้อมขนมแมว" } },
  end_weitersuchen: { scene: "street", ending: { id: "weitersuchen", emoji: "🔍", title: "หาห้องต่อไป",
    text: "การหาห้องในเบอร์ลินไม่ง่าย แต่คุณได้ฝึกพูดเรื่องค่าเช่า ค่ามัดจำ และเอกสารครบแล้ว ห้องหน้าต้องได้แน่!" } },
});

// =====================================================================
//  สถานการณ์ที่ 4: สัมภาษณ์งาน (Vorstellungsgespräch)
// =====================================================================
Object.assign(STORY, {
  job_start: {
    scene: "buero", speaker: "chef",
    de: "Guten Morgen und herzlich willkommen bei TechNova! Erzählen Sie mir doch bitte ein bisschen über sich.",
    th: "สวัสดีตอนเช้า ยินดีต้อนรับสู่ TechNova ครับ! ช่วยเล่าเกี่ยวกับตัวเองสักหน่อยครับ",
    options: [
      { de: "Gern. Ich komme aus Thailand und habe dort fünf Jahre in der IT-Branche gearbeitet.",
        th: "ยินดีครับ/ค่ะ ฉันมาจากประเทศไทย และทำงานในสายไอทีที่นั่นมาห้าปี", next: "job_warum" },
      { de: "Ich habe in Bangkok Marketing studiert und danach bei einer internationalen Agentur gearbeitet.",
        th: "ฉันเรียนการตลาดที่กรุงเทพฯ แล้วทำงานที่เอเจนซีต่างชาติ", next: "job_warum" },
    ],
  },
  job_warum: {
    speaker: "chef",
    de: "Sehr interessant! Und warum möchten Sie ausgerechnet bei uns arbeiten?",
    th: "น่าสนใจมาก! แล้วทำไมถึงอยากทำงานกับเราโดยเฉพาะครับ?",
    options: [
      { de: "Weil Ihre Firma für innovative Projekte bekannt ist und ich mich weiterentwickeln möchte.",
        th: "เพราะบริษัทของคุณขึ้นชื่อเรื่องโปรเจกต์ที่สร้างสรรค์ และฉันอยากพัฒนาตัวเอง", next: "job_schwaeche" },
      { de: "Ehrlich gesagt suche ich vor allem eine Stelle, bei der ich gut verdiene.",
        th: "พูดตรง ๆ ฉันมองหางานที่ได้เงินเดือนดีเป็นหลัก", next: "job_ehrlich" },
    ],
  },
  job_ehrlich: {
    speaker: "chef",
    de: "Das ist zumindest ehrlich. Aber was könnten Sie unserem Team außer Ihrer Erfahrung bieten?",
    th: "อย่างน้อยก็ซื่อตรงดีครับ แต่นอกจากประสบการณ์แล้ว คุณจะให้อะไรกับทีมเราได้บ้าง?",
    options: [
      { de: "Ich spreche drei Sprachen und kann gut mit Kunden aus Asien kommunizieren.",
        th: "ฉันพูดได้สามภาษา และสื่อสารกับลูกค้าจากเอเชียได้ดี", next: "job_gehalt" },
      { de: "Darüber habe ich mir, ehrlich gesagt, noch keine Gedanken gemacht.",
        th: "พูดตรง ๆ ฉันยังไม่เคยคิดเรื่องนี้เลย", next: "end_absage" },
    ],
  },
  job_schwaeche: {
    speaker: "chef",
    de: "Das hört man gern. Was würden Sie denn als Ihre größte Schwäche bezeichnen?",
    th: "ดีใจที่ได้ยินครับ แล้วคุณคิดว่าจุดอ่อนที่ใหญ่ที่สุดของคุณคืออะไร?",
    options: [
      { de: "Manchmal bin ich zu perfektionistisch, aber ich lerne gerade, Prioritäten zu setzen.",
        th: "บางครั้งฉันเพอร์เฟกชันนิสต์เกินไป แต่กำลังฝึกจัดลำดับความสำคัญอยู่", next: "job_gehalt" },
      { de: "Mein Deutsch ist noch nicht perfekt, deshalb besuche ich abends einen Kurs.",
        th: "ภาษาเยอรมันของฉันยังไม่สมบูรณ์ ฉันจึงเรียนคอร์สตอนเย็นอยู่", next: "job_gehalt" },
    ],
  },
  job_gehalt: {
    speaker: "chef",
    de: "Gut, dann zum Schluss noch eine wichtige Frage: Welche Gehaltsvorstellung haben Sie?",
    th: "ดีครับ คำถามสุดท้ายที่สำคัญ: คุณคาดหวังเงินเดือนเท่าไหร่?",
    options: [
      { de: "Ich stelle mir ein Gehalt vor, das meiner Erfahrung und dem Markt in Berlin entspricht.",
        th: "ฉันคาดหวังเงินเดือนที่เหมาะกับประสบการณ์และตลาดงานในเบอร์ลิน", next: "end_zusage" },
      { de: "Da bin ich flexibel, denn eine gute Arbeitsatmosphäre ist mir wichtiger.",
        th: "ฉันยืดหยุ่นได้ เพราะบรรยากาศการทำงานที่ดีสำคัญกว่าสำหรับฉัน", next: "end_probetag" },
    ],
  },
  end_zusage: { scene: "buero", ending: { id: "zusage", emoji: "🎉", title: "ได้งานแล้ว!",
    text: "สามวันต่อมาคุณได้รับอีเมล \"Herzlichen Glückwunsch!\" พร้อมข้อเสนอเงินเดือนที่ดี ยินดีด้วยกับงานแรกในเยอรมนี!" } },
  end_probetag: { scene: "buero", ending: { id: "probetag", emoji: "🤝", title: "เชิญมาทดลองงาน",
    text: "คุณได้รับเชิญให้มาทดลองงานหนึ่งวัน (Probetag) ทีมชอบคุณมาก แต่อย่าลืมต่อรองเงินเดือนตอนเซ็นสัญญานะ" } },
  end_absage: { scene: "street", ending: { id: "absage", emoji: "📩", title: "อีเมลปฏิเสธ",
    text: "\"Leider müssen wir Ihnen mitteilen...\" ครั้งนี้ไม่ผ่าน การสัมภาษณ์ในเยอรมนีต้องเตรียมตอบว่าเราให้อะไรกับบริษัทได้บ้าง ลองใหม่นะ!" } },
});

// =====================================================================
//  สถานการณ์ที่ 5: คุยกับเพื่อนร่วมงาน (Small Talk im Büro)
// =====================================================================
Object.assign(STORY, {
  kol_start: {
    scene: "kueche", speaker: "jonas",
    de: "Morgen! Na, wie war dein Wochenende? Hast du etwas Schönes gemacht?",
    th: "อรุณสวัสดิ์! สุดสัปดาห์เป็นไงบ้าง? ได้ทำอะไรสนุก ๆ ไหม?",
    options: [
      { de: "Ja, ich war mit Freunden am Wannsee, und wir haben den ganzen Tag gegrillt.",
        th: "ใช่ ไปทะเลสาบวันน์เซกับเพื่อน ๆ แล้วก็ปิ้งย่างกันทั้งวัน", next: "kol_wochenende" },
      { de: "Nicht wirklich, ich habe das ganze Wochenende für meine Deutschprüfung gelernt.",
        th: "ไม่เชิง ฉันอ่านหนังสือเตรียมสอบภาษาเยอรมันทั้งสุดสัปดาห์เลย", next: "kol_pruefung" },
    ],
  },
  kol_wochenende: {
    speaker: "jonas",
    de: "Klingt super! Ich war leider krank und lag nur im Bett. Übrigens, hast du schon von der neuen Chefin gehört?",
    th: "ฟังดูดีมาก! ฉันป่วยเลยนอนอยู่บนเตียงทั้งวัน ว่าแต่ ได้ข่าวเรื่องหัวหน้าคนใหม่หรือยัง?",
    options: [
      { de: "Nein, davon habe ich noch nichts gehört. Weißt du, wann sie anfängt?",
        th: "ยังไม่ได้ยินอะไรเลย รู้ไหมว่าเธอจะเริ่มงานเมื่อไหร่?", next: "kol_chefin" },
      { de: "Ja, angeblich hat sie vorher bei einer großen Firma in München gearbeitet.",
        th: "ได้ยินมา เขาว่ากันว่าก่อนหน้านี้เธอทำงานที่บริษัทใหญ่ในมิวนิก", next: "kol_chefin" },
    ],
  },
  kol_pruefung: {
    speaker: "jonas",
    de: "Respekt! Wann ist die Prüfung denn? Ich drücke dir auf jeden Fall die Daumen!",
    th: "นับถือเลย! สอบวันไหนเหรอ? เป็นกำลังใจให้นะ!",
    options: [
      { de: "Nächsten Freitag, und ehrlich gesagt bin ich schon ziemlich nervös.",
        th: "ศุกร์หน้า บอกตรง ๆ ว่าตอนนี้ตื่นเต้นมากแล้ว", next: "kol_tipp" },
      { de: "Danke! Ich hoffe, dass sich die ganze Arbeit am Ende lohnt.",
        th: "ขอบคุณ! หวังว่าที่ทุ่มเทมาทั้งหมดจะคุ้มค่า", next: "kol_chefin" },
    ],
  },
  kol_tipp: {
    speaker: "jonas",
    de: "Das verstehe ich gut. Wenn du willst, können wir in der Mittagspause zusammen Sprechen üben.",
    th: "เข้าใจเลย ถ้าอยาก ช่วงพักเที่ยงเรามาฝึกพูดด้วยกันได้นะ",
    options: [
      { de: "Das wäre wirklich nett von dir, vielen Dank!",
        th: "นายใจดีมากเลย ขอบคุณมาก!", next: "kol_mittag" },
      { de: "Danke, aber in der Pause möchte ich lieber ein bisschen abschalten.",
        th: "ขอบคุณ แต่ช่วงพักฉันอยากพักสมองบ้าง", next: "kol_chefin" },
    ],
  },
  kol_mittag: {
    speaker: "jonas",
    de: "Super! Dann treffen wir uns um zwölf in der Kantine. Was isst du eigentlich am liebsten?",
    th: "เยี่ยม! งั้นเจอกันเที่ยงตรงที่โรงอาหารนะ ว่าแต่ชอบกินอะไรที่สุด?",
    options: [
      { de: "Am liebsten esse ich scharf, deshalb vermisse ich das thailändische Essen sehr.",
        th: "ชอบกินเผ็ดที่สุด เลยคิดถึงอาหารไทยมาก", next: "end_kochen" },
      { de: "Ich probiere gern neue Sachen, also zeig mir ruhig dein Lieblingsessen.",
        th: "ฉันชอบลองของใหม่ ๆ พาไปกินอาหารจานโปรดของนายเลย", next: "end_currywurst" },
    ],
  },
  kol_chefin: {
    speaker: "jonas",
    de: "Die neue Chefin will uns übrigens heute um zehn Uhr alle kennenlernen. Hast du deine Präsentation für das Meeting schon fertig?",
    th: "ว่าแต่ หัวหน้าคนใหม่อยากเจอทุกคนวันนี้สิบโมง พรีเซนเทชันสำหรับประชุมเสร็จหรือยัง?",
    options: [
      { de: "Ja, die habe ich gestern Abend noch fertig gemacht.",
        th: "เสร็จแล้ว ทำเสร็จเมื่อคืนนี้เอง", next: "kol_meeting" },
      { de: "Oh nein, die habe ich völlig vergessen! Kannst du mir vielleicht helfen?",
        th: "โอ้ไม่นะ ลืมไปเลย! ช่วยฉันหน่อยได้ไหม?", next: "kol_hilfe" },
    ],
  },
  kol_meeting: {
    speaker: "jonas",
    de: "Super, dann bist du ja gut vorbereitet. Wollen wir nach der Arbeit noch zusammen etwas trinken gehen?",
    th: "เยี่ยม งั้นก็เตรียมพร้อมแล้วสิ หลังเลิกงานไปดื่มอะไรด้วยกันไหม?",
    options: [
      { de: "Gern! Lass uns doch auch die anderen aus dem Team fragen.",
        th: "ไปสิ! ชวนคนอื่นในทีมไปด้วยกันเถอะ", next: "end_afterwork" },
      { de: "Heute leider nicht, ich habe abends schon einen Termin.",
        th: "วันนี้ไม่ได้ ตอนเย็นมีนัดแล้ว", next: "end_profi" },
    ],
  },
  kol_hilfe: {
    speaker: "jonas",
    de: "Klar, aber dafür musst du mir beim nächsten Projekt auch helfen. Abgemacht?",
    th: "ได้สิ แต่โปรเจกต์หน้าต้องช่วยฉันด้วยนะ ตกลงไหม?",
    options: [
      { de: "Abgemacht! Ohne dich wäre ich heute wirklich verloren.",
        th: "ตกลง! วันนี้ถ้าไม่มีนาย ฉันแย่แน่ ๆ", next: "end_teamwork" },
      { de: "Eigentlich schaffe ich es auch allein, wenn ich mich beeile.",
        th: "จริง ๆ ฉันทำคนเดียวก็ทัน ถ้ารีบหน่อย", next: "end_stress" },
    ],
  },
  end_afterwork: { scene: "night", ending: { id: "afterwork", emoji: "🍻", title: "Feierabendbier กับทีม",
    text: "หลังเลิกงานทั้งทีมไปนั่งเบียร์การ์เดนด้วยกัน คุณได้รู้จักเพื่อนร่วมงานมากขึ้น และเริ่มรู้สึกเป็นส่วนหนึ่งของทีมจริง ๆ" } },
  end_profi: { scene: "buero", ending: { id: "profi", emoji: "📊", title: "พรีเซนต์ปังในวันแรก",
    text: "หัวหน้าคนใหม่ประทับใจพรีเซนเทชันของคุณมาก แต่อย่าลืมหาเวลาไปเจอเพื่อนร่วมงานนอกออฟฟิศบ้างนะ" } },
  end_teamwork: { scene: "buero", ending: { id: "teamwork", emoji: "🙌", title: "ทีมเวิร์กสุดยอด",
    text: "โยนัสช่วยทำสไลด์จนเสร็จทันประชุม หัวหน้าชมว่าทีมนี้ทำงานเข้าขากันดีมาก และคุณก็ได้เพื่อนสนิทในที่ทำงาน" } },
  end_stress: { scene: "buero", ending: { id: "stress", emoji: "😰", title: "ทำคนเดียวไม่ทัน",
    text: "คุณรีบทำสไลด์คนเดียว แต่เสร็จไม่ทันประชุม บทเรียน: ยอมรับความช่วยเหลือจากเพื่อนร่วมงานบ้างก็ไม่เสียหายนะ" } },
  end_kochen: { scene: "home", ending: { id: "kochen", emoji: "🌶️", title: "ปาร์ตี้อาหารไทย",
    text: "โยนัสอยากลองอาหารไทยมาก สุดสัปดาห์นั้นคุณเลยชวนเพื่อนร่วมงานมาทำต้มยำที่บ้าน ทุกคนเผ็ดจนน้ำตาไหลแต่ชอบมาก!" } },
  end_currywurst: { scene: "street", ending: { id: "currywurst", emoji: "🌭", title: "เคอร์รี่เวิร์สต์ครั้งแรก",
    text: "โยนัสพาไปกินเคอร์รี่เวิร์สต์ร้านดังในเบอร์ลิน ระหว่างกินก็ฝึกพูดเยอรมันกันอย่างสนุก ภาษาดีขึ้นทุกวัน!" } },
});

// =====================================================================
//  สถานการณ์ที่ 6: ขอให้เพื่อนช่วยเรื่องเอกสาร (Papierkram mit Max)
// =====================================================================
Object.assign(STORY, {
  doc_start: {
    scene: "maxroom", speaker: "max",
    de: "Hey, schön dich zu sehen! Komm rein. Du hast am Telefon gesagt, dass du Hilfe mit einem Brief brauchst?",
    th: "เฮ้ ดีใจที่ได้เจอ! เข้ามาสิ ที่โทรมาบอกว่าอยากให้ช่วยเรื่องจดหมายใช่ไหม?",
    options: [
      { de: "Ja, ich habe einen Brief von der Ausländerbehörde bekommen, aber ich verstehe das Amtsdeutsch nicht.",
        th: "ใช่ ฉันได้จดหมายจากสำนักงานคนต่างชาติ แต่อ่านภาษาราชการไม่เข้าใจเลย", next: "doc_auslaender" },
      { de: "Genau, ich soll plötzlich Rundfunkbeitrag bezahlen und weiß nicht, was das überhaupt ist.",
        th: "ใช่ อยู่ ๆ ก็ต้องจ่ายค่าธรรมเนียมวิทยุโทรทัศน์ แต่ไม่รู้เลยว่ามันคืออะไร", next: "doc_rundfunk" },
    ],
  },
  doc_auslaender: {
    speaker: "max",
    de: "Zeig mal her... Aha, dein Aufenthaltstitel läuft in sechs Wochen ab. Du musst ihn rechtzeitig verlängern lassen.",
    th: "ขอดูหน่อย... อ๋อ ใบอนุญาตพำนักของนายจะหมดอายุในหกสัปดาห์ ต้องรีบไปต่ออายุให้ทันนะ",
    options: [
      { de: "Oh nein! Welche Unterlagen brauche ich denn für die Verlängerung?",
        th: "โอ้ไม่นะ! ต้องใช้เอกสารอะไรบ้างสำหรับการต่ออายุ?", next: "doc_unterlagen" },
      { de: "Kann ich den Termin online buchen, oder muss ich persönlich hingehen?",
        th: "จองคิวออนไลน์ได้ไหม หรือต้องไปด้วยตัวเอง?", next: "doc_termin" },
    ],
  },
  doc_unterlagen: {
    speaker: "max",
    de: "Du brauchst deinen Pass, ein biometrisches Foto, deinen Arbeitsvertrag und eine Meldebescheinigung. Hast du dich eigentlich schon angemeldet?",
    th: "ต้องใช้พาสปอร์ต รูปถ่ายไบโอเมตริก สัญญาจ้างงาน และใบรับรองการแจ้งที่อยู่ ว่าแต่ไปแจ้งที่อยู่แล้วหรือยัง?",
    options: [
      { de: "Ja, ich habe mich gleich in der ersten Woche beim Bürgeramt angemeldet.",
        th: "แจ้งแล้ว ไปแจ้งที่สำนักงานเขตตั้งแต่สัปดาห์แรกเลย", next: "doc_formular" },
      { de: "Nein, das habe ich noch nicht gemacht. Ist das wirklich so wichtig?",
        th: "ยังเลย มันสำคัญขนาดนั้นเลยเหรอ?", next: "doc_anmeldung" },
    ],
  },
  doc_anmeldung: {
    speaker: "max",
    de: "Sehr wichtig! Ohne Anmeldung bekommst du keine Steuer-ID und oft auch kein Bankkonto. Das solltest du sofort erledigen.",
    th: "สำคัญมาก! ถ้าไม่แจ้งที่อยู่ จะไม่ได้เลขประจำตัวผู้เสียภาษี และมักเปิดบัญชีธนาคารไม่ได้ด้วย ควรรีบไปจัดการเลย",
    options: [
      { de: "Danke, dass du mich daran erinnerst. Würdest du vielleicht mit zum Bürgeramt kommen?",
        th: "ขอบใจที่เตือนนะ ไปสำนักงานเขตเป็นเพื่อนหน่อยได้ไหม?", next: "end_buergeramt" },
      { de: "Das mache ich später, im Moment habe ich einfach zu viel Stress.",
        th: "ไว้ทำทีหลังละกัน ตอนนี้เครียดเกินไป", next: "end_bussgeld" },
    ],
  },
  doc_termin: {
    speaker: "max",
    de: "Online geht es zwar, aber die Termine sind oft wochenlang ausgebucht. Am besten schaust du jeden Morgen ganz früh nach.",
    th: "จองออนไลน์ได้ แต่คิวมักเต็มเป็นสัปดาห์ ๆ ทางที่ดีคือเข้าไปเช็กทุกเช้าตั้งแต่เช้ามืด",
    options: [
      { de: "Gute Idee, dann stelle ich mir morgen einen Wecker für sechs Uhr.",
        th: "ไอเดียดี งั้นพรุ่งนี้จะตั้งนาฬิกาปลุกตอนหกโมงเช้า", next: "end_termin" },
      { de: "Das ist mir zu kompliziert. Könntest du nicht einfach für mich anrufen?",
        th: "มันยุ่งยากเกินไปสำหรับฉัน นายช่วยโทรแทนให้ไม่ได้เหรอ?", next: "doc_anrufen" },
    ],
  },
  doc_anrufen: {
    speaker: "max",
    de: "Na gut, aber nur dieses eine Mal. Beim nächsten Mal musst du selbst telefonieren, okay?",
    th: "ก็ได้ แต่ครั้งนี้ครั้งเดียวนะ ครั้งหน้าต้องโทรเองแล้ว โอเคไหม?",
    options: [
      { de: "Versprochen! Und als Dankeschön lade ich dich danach zum Essen ein.",
        th: "สัญญา! แล้วเป็นการขอบคุณ เดี๋ยวฉันเลี้ยงข้าวนายเอง", next: "end_freundschaft" },
      { de: "Okay, aber ehrlich gesagt habe ich Angst, am Telefon Deutsch zu sprechen.",
        th: "โอเค แต่บอกตรง ๆ ฉันกลัวการพูดเยอรมันทางโทรศัพท์", next: "end_telefon" },
    ],
  },
  doc_formular: {
    speaker: "max",
    de: "Perfekt, dann füllen wir jetzt zusammen den Antrag aus. Hast du einen Kugelschreiber? Meiner ist leider leer.",
    th: "เยี่ยม งั้นมากรอกแบบฟอร์มคำร้องด้วยกันเลย มีปากกาไหม? ของฉันหมึกหมดซะแล้ว",
    options: [
      { de: "Ja, hier, nimm meinen. Ich habe immer zwei in der Tasche.",
        th: "มี นี่ ใช้ของฉันเลย ฉันพกติดกระเป๋าไว้สองด้ามตลอด", next: "end_formular" },
      { de: "Leider nicht, aber können wir das Formular nicht auch online ausfüllen?",
        th: "เสียดายไม่มี แต่เรากรอกแบบฟอร์มออนไลน์ก็ได้ไม่ใช่เหรอ?", next: "end_formular" },
    ],
  },
  doc_rundfunk: {
    speaker: "max",
    de: "Ach, der Rundfunkbeitrag! Den muss in Deutschland jeder Haushalt bezahlen, auch wenn man gar keinen Fernseher hat.",
    th: "อ๋อ ค่าธรรมเนียมวิทยุโทรทัศน์! ในเยอรมนีทุกครัวเรือนต้องจ่าย ถึงจะไม่มีทีวีก็ตาม",
    options: [
      { de: "Echt? Aber ich schaue doch nur Serien auf meinem Laptop!",
        th: "จริงเหรอ? แต่ฉันดูแค่ซีรีส์ในแล็ปท็อปเองนะ!", next: "doc_rundfunk2" },
      { de: "Und wie viel kostet das ungefähr, und wie kann ich das bezahlen?",
        th: "แล้วราคาประมาณเท่าไหร่ และจ่ายยังไง?", next: "doc_rundfunk2" },
    ],
  },
  doc_rundfunk2: {
    speaker: "max",
    de: "Etwa achtzehn Euro im Monat, aber nur einmal pro Wohnung. Wohnst du allein, oder teilst du dir die Wohnung mit jemandem?",
    th: "ประมาณเดือนละสิบแปดยูโร แต่จ่ายแค่ครั้งเดียวต่อหนึ่งที่พัก นายอยู่คนเดียว หรือแชร์ห้องกับใคร?",
    options: [
      { de: "Ich wohne in einer WG mit zwei anderen Leuten.",
        th: "ฉันอยู่ห้องแชร์กับอีกสองคน", next: "end_wg_teilen" },
      { de: "Ich wohne allein in einer kleinen Einzimmerwohnung.",
        th: "ฉันอยู่คนเดียวในห้องสตูดิโอเล็ก ๆ", next: "doc_allein" },
    ],
  },
  doc_allein: {
    speaker: "max",
    de: "Dann musst du leider den vollen Betrag zahlen. Am einfachsten ist ein Lastschriftverfahren, dann vergisst du es nie.",
    th: "งั้นก็ต้องจ่ายเต็มจำนวน วิธีที่ง่ายที่สุดคือตั้งหักบัญชีอัตโนมัติ จะได้ไม่ลืม",
    options: [
      { de: "Alles klar, dann richte ich das gleich heute Abend online ein.",
        th: "โอเค งั้นคืนนี้จะตั้งค่าออนไลน์เลย", next: "end_lastschrift" },
      { de: "Ich ignoriere den Brief einfach erst mal, das hat doch noch Zeit.",
        th: "ขอเมินจดหมายไปก่อนละกัน ยังมีเวลาอยู่", next: "end_mahnung" },
    ],
  },
  end_buergeramt: { scene: "street", ending: { id: "buergeramt", emoji: "📝", title: "ไปสำนักงานเขตด้วยกัน",
    text: "แม็กซ์ไปเป็นเพื่อนที่ Bürgeramt ได้ใบแจ้งที่อยู่ (Meldebescheinigung) ในวันเดียว ทีนี้ก็ต่อวีซ่าได้สบายแล้ว!" } },
  end_bussgeld: { scene: "home", ending: { id: "bussgeld", emoji: "💶", title: "โดนค่าปรับเพราะแจ้งช้า",
    text: "ในเยอรมนีต้องแจ้งที่อยู่ภายใน 2 สัปดาห์หลังย้ายเข้า คุณแจ้งช้าเลยโดนปรับ แถมต่อวีซ่าก็ล่าช้าไปอีก" } },
  end_termin: { scene: "home", ending: { id: "termin", emoji: "⏰", title: "นักล่าคิวยามเช้า",
    text: "ตื่นหกโมงเช้าสามวันติด ในที่สุดก็จองคิวได้! การต่ออายุใบอนุญาตพำนักผ่านไปด้วยดี ความอดทนให้ผลเสมอ" } },
  end_freundschaft: { scene: "night", ending: { id: "freundschaft", emoji: "🍜", title: "มิตรภาพแลกด้วยอาหาร",
    text: "แม็กซ์โทรจองคิวให้สำเร็จ คืนนั้นคุณเลยพาเขาไปกินร้านอาหารไทยเป็นการขอบคุณ แม็กซ์ติดใจแกงเขียวหวานมาก" } },
  end_telefon: { scene: "maxroom", ending: { id: "telefon", emoji: "☎️", title: "ฝึกโทรศัพท์กับแม็กซ์",
    text: "แม็กซ์เสนอให้ฝึกโทรศัพท์จำลองกันทุกสัปดาห์ ไม่นานคุณก็โทรนัดหมอและราชการเป็นภาษาเยอรมันได้เองอย่างมั่นใจ" } },
  end_formular: { scene: "maxroom", ending: { id: "formular", emoji: "✅", title: "เอกสารครบ พร้อมยื่น",
    text: "คุณกับแม็กซ์กรอกแบบฟอร์มจนเสร็จ เอกสารครบทุกอย่าง การต่ออายุใบอนุญาตพำนักผ่านฉลุย Papierkram ก็ไม่น่ากลัวอีกต่อไป!" } },
  end_wg_teilen: { scene: "home", ending: { id: "wg_teilen", emoji: "👥", title: "หารสามสบายกระเป๋า",
    text: "ในห้องแชร์ต้องจ่ายแค่บ้านละครั้ง คุณกับเพื่อนร่วมห้องเลยหารกันคนละหกยูโรต่อเดือน ง่ายนิดเดียว!" } },
  end_lastschrift: { scene: "maxroom", ending: { id: "lastschrift", emoji: "💳", title: "ตั้งหักบัญชีเรียบร้อย",
    text: "คุณตั้งหักบัญชีอัตโนมัติ (Lastschrift) ทุกอย่างจ่ายตรงเวลา ไม่มีจดหมายทวงอีกเลย เป็นผู้ใหญ่ในเยอรมนีเต็มตัวแล้ว!" } },
  end_mahnung: { scene: "home", ending: { id: "mahnung", emoji: "📬", title: "จดหมายทวงหนี้",
    text: "สามเดือนต่อมา จดหมายทวง (Mahnung) มาพร้อมค่าธรรมเนียมเพิ่ม บทเรียน: จดหมายจากราชการเยอรมันห้ามเมินเด็ดขาด!" } },
});

// =====================================================================
//  สถานการณ์ที่ 7: ถามทางคุณลุงแถวบ้าน (Nach dem Weg fragen) — 3 ตัวเลือกทุกบท
//  add = คะแนนความเป็นมิตร (nett) ที่มีผลต่อฉากจบ
// =====================================================================
Object.assign(STORY, {
  opa_start: {
    scene: "kiez", speaker: "opa",
    de: "Na, junger Mensch, Sie sehen aber verloren aus! Kann ich Ihnen irgendwie helfen?",
    th: "อ้าว พ่อหนุ่ม/แม่หนู ดูเหมือนหลงทางนะ ให้ลุงช่วยอะไรไหม?",
    options: [
      { de: "Ja, gerne! Mein Handy ist leer, und ich suche den Flohmarkt im Mauerpark.",
        th: "ได้เลยครับ/ค่ะ! มือถือแบตหมด แล้วฉันกำลังหาตลาดนัดของมือสองที่ Mauerpark", next: "opa_weg" },
      { de: "Entschuldigen Sie bitte die Störung. Wissen Sie zufällig, wie ich zum Mauerpark komme?",
        th: "ขอโทษที่รบกวนนะครับ/คะ คุณพอจะรู้ไหมว่าไป Mauerpark ยังไง?", next: "opa_weg", add: 1 },
      { de: "Nein danke, ich komme schon klar. Ich schaue nur kurz auf die Karte.",
        th: "ไม่เป็นไร ขอบคุณ ฉันจัดการได้ แค่ดูแผนที่แป๊บเดียว", next: "opa_karte", add: -1 },
    ],
  },
  opa_karte: {
    speaker: "opa",
    de: "Auf die Karte da? Die hängt hier schon seit neunzehnhundertfünfundneunzig! Wo wollen Sie denn eigentlich hin?",
    th: "แผนที่นั่นน่ะเหรอ? มันติดอยู่ตรงนี้ตั้งแต่ปี 1995 แล้ว! จริง ๆ จะไปไหนล่ะ?",
    options: [
      { de: "Oh, das wusste ich nicht. Ich möchte eigentlich zum Mauerpark.",
        th: "โอ้ ไม่รู้มาก่อนเลย จริง ๆ ฉันอยากไป Mauerpark", next: "opa_weg" },
      { de: "Ehrlich gesagt habe ich mich verlaufen. Könnten Sie mir doch helfen?",
        th: "พูดตรง ๆ ฉันหลงทาง ช่วยฉันหน่อยได้ไหม?", next: "opa_weg", add: 1 },
      { de: "Zum Flohmarkt, aber ich habe keine Ahnung, in welche Richtung ich gehen muss.",
        th: "ไปตลาดนัด แต่ไม่รู้เลยว่าต้องเดินไปทางไหน", next: "opa_weg" },
    ],
  },
  opa_weg: {
    speaker: "opa",
    de: "Zum Mauerpark? Da wohne ich seit fünfzig Jahren um die Ecke! Gehen Sie zu Fuß, oder nehmen Sie die Straßenbahn?",
    th: "Mauerpark เหรอ? ลุงอยู่แถวนั้นมาห้าสิบปีแล้ว! จะเดินไป หรือนั่งรถราง?",
    options: [
      { de: "Ich gehe lieber zu Fuß, dann sehe ich mehr von der Gegend.",
        th: "ขอเดินดีกว่า จะได้เห็นย่านนี้มากขึ้น", next: "opa_fuss" },
      { de: "Mit der Straßenbahn wäre es schneller, glaube ich.",
        th: "นั่งรถรางน่าจะเร็วกว่านะ", next: "opa_tram" },
      { de: "Was würden Sie mir denn empfehlen? Sie kennen sich hier ja am besten aus.",
        th: "คุณลุงแนะนำแบบไหนครับ/คะ? คุณลุงรู้จักแถวนี้ดีที่สุดอยู่แล้ว", next: "opa_empfehlung", add: 1 },
    ],
  },
  opa_fuss: {
    speaker: "opa",
    de: "Sehr gut! Gehen Sie hier geradeaus bis zur Ampel, dann links in die Kastanienallee und immer weiter bis zum Ende.",
    th: "ดีมาก! เดินตรงไปจนถึงไฟแดง แล้วเลี้ยวซ้ายเข้าถนนคาสตาเนียนอัลเล แล้วเดินตรงไปเรื่อย ๆ จนสุด",
    options: [
      { de: "Also geradeaus bis zur Ampel, dann links und immer weiter. Habe ich das richtig verstanden?",
        th: "ตรงไปถึงไฟแดง เลี้ยวซ้าย แล้วตรงไปเรื่อย ๆ ฉันเข้าใจถูกไหม?", next: "opa_richtig", add: 1 },
      { de: "Und wie lange dauert das ungefähr zu Fuß?",
        th: "แล้วเดินไปใช้เวลาประมาณเท่าไหร่?", next: "opa_dauer" },
      { de: "Danke! Gibt es unterwegs vielleicht ein gutes Café?",
        th: "ขอบคุณ! ระหว่างทางมีคาเฟ่ดี ๆ ไหม?", next: "opa_cafe" },
    ],
  },
  opa_richtig: {
    speaker: "opa",
    de: "Ganz genau! Sie haben aber gut zugehört. Sie sprechen ja schon prima Deutsch. Woher kommen Sie denn?",
    th: "ถูกต้อง! ตั้งใจฟังดีนะเนี่ย พูดเยอรมันเก่งแล้วนะ มาจากไหนล่ะ?",
    options: [
      { de: "Aus Thailand. Ich wohne erst seit ein paar Monaten in Berlin.",
        th: "จากประเทศไทย เพิ่งอยู่เบอร์ลินมาไม่กี่เดือน", next: "opa_thailand" },
      { de: "Vielen Dank für das Kompliment! Ich komme aus Bangkok.",
        th: "ขอบคุณสำหรับคำชมครับ/ค่ะ! ฉันมาจากกรุงเทพฯ", next: "opa_thailand", add: 1 },
      { de: "Aus Thailand, aber mein Deutsch ist leider noch lange nicht perfekt.",
        th: "จากไทย แต่ภาษาเยอรมันยังห่างไกลจากคำว่าสมบูรณ์แบบ", next: "opa_thailand" },
    ],
  },
  opa_dauer: {
    speaker: "opa",
    de: "Mit meinen alten Beinen zwanzig Minuten, mit Ihren jungen Beinen vielleicht zehn! Woher kommen Sie eigentlich?",
    th: "ขาแก่ ๆ ของลุงใช้ยี่สิบนาที ขาหนุ่มสาวอย่างเธออาจแค่สิบนาที! ว่าแต่มาจากไหนล่ะ?",
    options: [
      { de: "Aus Thailand. Ich wohne erst seit ein paar Monaten in Berlin.",
        th: "จากประเทศไทย เพิ่งอยู่เบอร์ลินมาไม่กี่เดือน", next: "opa_thailand" },
      { de: "Ihre Beine sind bestimmt schneller, als Sie denken! Ich komme aus Bangkok.",
        th: "ขาคุณลุงต้องเร็วกว่าที่คิดแน่ ๆ! ฉันมาจากกรุงเทพฯ", next: "opa_thailand", add: 1 },
      { de: "Aus Thailand, aber ich muss mich jetzt leider ein bisschen beeilen.",
        th: "จากไทย แต่ตอนนี้ต้องรีบหน่อยแล้ว", next: "opa_end", add: -1 },
    ],
  },
  opa_cafe: {
    speaker: "opa",
    de: "An der Ecke gibt es eine Bäckerei mit dem besten Streuselkuchen in ganz Prenzlauer Berg! Aber verraten Sie es keinem.",
    th: "ตรงหัวมุมมีร้านเบเกอรี่ที่มีเค้กชโตรยเซิลอร่อยที่สุดในย่านเพรนซ์เลาเออร์แบร์ก! แต่อย่าบอกใครนะ",
    options: [
      { de: "Versprochen! Darf ich Sie als Dankeschön auf ein Stück Kuchen einladen?",
        th: "สัญญา! ขอเลี้ยงเค้กคุณลุงสักชิ้นเป็นการขอบคุณได้ไหม?", next: "end_kuchen" },
      { de: "Streuselkuchen? Was ist das genau? Das habe ich noch nie probiert.",
        th: "เค้กชโตรยเซิลคืออะไรเหรอ? ไม่เคยลองเลย", next: "opa_streusel" },
      { de: "Danke für den Tipp, aber ich habe es leider etwas eilig.",
        th: "ขอบคุณสำหรับคำแนะนำ แต่ตอนนี้รีบนิดหน่อย", next: "opa_end", add: -1 },
    ],
  },
  opa_streusel: {
    speaker: "opa",
    de: "Was, noch nie? Ein Hefekuchen mit Butterstreuseln obendrauf, einfach himmlisch! Den hat schon meine Oma gebacken.",
    th: "อะไรนะ ไม่เคยเลยเหรอ? เค้กยีสต์โรยหน้าด้วยเนยกรุบ ๆ อร่อยสุดยอด! คุณยายของลุงก็อบเป็นประจำ",
    options: [
      { de: "Das klingt köstlich! Kommen Sie doch mit, ich lade Sie ein.",
        th: "ฟังดูอร่อยมาก! ไปด้วยกันสิ ฉันเลี้ยงเอง", next: "end_kuchen" },
      { de: "Dann probiere ich ihn auf dem Rückweg, vielen Dank!",
        th: "งั้นขากลับจะแวะลองนะ ขอบคุณมาก!", next: "opa_end" },
      { de: "Ich muss gestehen, ich mag eigentlich lieber herzhafte Sachen.",
        th: "ต้องสารภาพว่าจริง ๆ ชอบของคาวมากกว่า", next: "opa_end" },
    ],
  },
  opa_tram: {
    speaker: "opa",
    de: "Die M1 fährt gleich da drüben ab, nur zwei Stationen. Aber Vorsicht, sonntags ist die Bahn immer total voll.",
    th: "รถราง M1 ออกจากป้ายตรงโน้น แค่สองป้ายเอง แต่ระวังนะ วันอาทิตย์คนแน่นตลอด",
    options: [
      { de: "Kein Problem, ich stehe gern ein bisschen.",
        th: "ไม่เป็นไร ยืนนิดหน่อยไม่เป็นปัญหา", next: "opa_ticket" },
      { de: "Hmm, dann gehe ich vielleicht doch lieber zu Fuß.",
        th: "อืม งั้นเดินไปดีกว่ามั้ง", next: "opa_fuss" },
      { de: "Wie oft fährt die Straßenbahn denn am Sonntag?",
        th: "วันอาทิตย์รถรางมาบ่อยแค่ไหน?", next: "opa_ticket" },
    ],
  },
  opa_ticket: {
    speaker: "opa",
    de: "Ungefähr alle zehn Minuten. Haben Sie denn eine Fahrkarte? Früher hat man die beim Schaffner gekauft, heute geht alles mit dem Handy!",
    th: "ประมาณทุกสิบนาที มีตั๋วหรือยัง? สมัยก่อนซื้อกับพนักงานบนรถ เดี๋ยวนี้ทุกอย่างใช้มือถือหมด!",
    options: [
      { de: "Ja, ich habe ein Deutschlandticket, das gilt überall.",
        th: "มีครับ/ค่ะ ฉันมีดอยช์ลันด์ทิกเก็ต ใช้ได้ทุกที่", next: "end_tram" },
      { de: "Leider nicht, und mein Handy ist ja leer. Wo kann ich eine kaufen?",
        th: "ยังไม่มี แล้วมือถือก็แบตหมด ซื้อได้ที่ไหน?", next: "opa_automat" },
      { de: "Mit dem Handy? Ach du meine Güte, dann gehe ich lieber zu Fuß.",
        th: "ใช้มือถือเหรอ? ตายแล้ว งั้นเดินไปดีกว่า", next: "opa_fuss" },
    ],
  },
  opa_automat: {
    speaker: "opa",
    de: "In der Bahn gibt es einen Automaten, der nimmt aber nur Karte oder Münzen. Haben Sie Kleingeld dabei?",
    th: "บนรถรางมีตู้ขายตั๋ว แต่รับแค่บัตรกับเหรียญ มีเหรียญติดตัวไหม?",
    options: [
      { de: "Ja, ich habe genug Münzen dabei. Vielen Dank für den Tipp!",
        th: "มีเหรียญพอ ขอบคุณสำหรับคำแนะนำ!", next: "end_tram" },
      { de: "Nein, nur einen Zwanzig-Euro-Schein. Was mache ich denn jetzt?",
        th: "ไม่มี มีแต่แบงก์ยี่สิบยูโร ทำยังไงดี?", next: "opa_wechseln" },
      { de: "Dann zahle ich einfach mit Karte, das ist am einfachsten.",
        th: "งั้นจ่ายด้วยบัตรเลย ง่ายที่สุด", next: "end_tram" },
    ],
  },
  opa_wechseln: {
    speaker: "opa",
    de: "Kommen Sie, ich wechsle Ihnen das schnell. Ich habe immer ein Portemonnaie voller Münzen, wie alle alten Berliner!",
    th: "มานี่ ลุงแลกให้เอง ลุงพกกระเป๋าเงินเต็มไปด้วยเหรียญตลอด เหมือนคนเบอร์ลินรุ่นเก่าทุกคนนั่นแหละ!",
    options: [
      { de: "Das ist wirklich unglaublich nett von Ihnen, vielen herzlichen Dank!",
        th: "คุณลุงใจดีมากจริง ๆ ขอบคุณจากใจเลยครับ/ค่ะ!", next: "opa_end", add: 2 },
      { de: "Sind Sie sicher? Ich möchte Ihnen wirklich keine Umstände machen.",
        th: "แน่ใจเหรอครับ/คะ? ไม่อยากรบกวนคุณลุงเลย", next: "opa_end", add: 1 },
      { de: "Danke, aber ich frage lieber im Späti nebenan.",
        th: "ขอบคุณ แต่ขอไปถามที่ร้านชเปติข้าง ๆ ดีกว่า", next: "end_spaeti" },
    ],
  },
  opa_empfehlung: {
    speaker: "opa",
    de: "Zu Fuß natürlich! Ich laufe jeden Tag mit meinem Dackel Waldi dorthin. Wissen Sie was, ich begleite Sie ein Stück!",
    th: "เดินสิ! ลุงเดินไปทุกวันกับวัลดี้ หมาดัชชุนด์ของลุง รู้อะไรไหม เดี๋ยวลุงเดินไปส่งสักช่วง!",
    options: [
      { de: "Das wäre wunderbar! Dann können Sie mir unterwegs etwas über die Gegend erzählen.",
        th: "ดีมากเลย! ระหว่างทางคุณลุงจะได้เล่าเรื่องย่านนี้ให้ฟัง", next: "opa_spaziergang", add: 2 },
      { de: "Das ist sehr nett, aber ich möchte Sie wirklich nicht aufhalten.",
        th: "ใจดีมาก แต่ไม่อยากรบกวนเวลาคุณลุงจริง ๆ", next: "opa_fuss" },
      { de: "Gerne, aber nur, wenn wir nicht zu schnell gehen. Ich bin noch etwas müde.",
        th: "ได้เลย แต่ขอเดินช้า ๆ นะ ยังเหนื่อยอยู่นิดหน่อย", next: "opa_spaziergang", add: 1 },
    ],
  },
  opa_spaziergang: {
    speaker: "opa",
    de: "Wissen Sie, genau hier stand früher die Mauer. Als junger Mann habe ich auf der anderen Seite gewohnt.",
    th: "รู้ไหม ตรงนี้แหละเคยเป็นที่ตั้งกำแพงเบอร์ลิน ตอนหนุ่ม ๆ ลุงอาศัยอยู่อีกฝั่งหนึ่ง",
    options: [
      { de: "Wirklich? Wie war das Leben damals, als die Stadt noch geteilt war?",
        th: "จริงเหรอ? ชีวิตสมัยที่เมืองยังถูกแบ่งเป็นยังไงบ้าง?", next: "opa_geschichte", add: 1 },
      { de: "Das kann ich mir kaum vorstellen. Heute sieht alles so friedlich aus.",
        th: "นึกภาพแทบไม่ออกเลย ทุกวันนี้ดูสงบสุขมาก", next: "opa_geschichte" },
      { de: "Wahnsinn! Waren Sie dabei, als die Mauer gefallen ist?",
        th: "สุดยอด! คุณลุงอยู่ที่นั่นตอนกำแพงถูกทลายไหม?", next: "opa_mauerfall", add: 1 },
    ],
  },
  opa_geschichte: {
    speaker: "opa",
    de: "Es war oft schwer, aber wir hatten auch schöne Zeiten. Die Nachbarn haben sich damals viel mehr geholfen als heute.",
    th: "หลายครั้งก็ลำบาก แต่ก็มีช่วงเวลาดี ๆ สมัยนั้นเพื่อนบ้านช่วยเหลือกันมากกว่าทุกวันนี้เยอะ",
    options: [
      { de: "Das finde ich schade. Heute kennt man seine Nachbarn oft gar nicht mehr.",
        th: "น่าเสียดายนะ ทุกวันนี้หลายคนไม่รู้จักเพื่อนบ้านเลย", next: "opa_ankunft" },
      { de: "In Thailand ist das zum Glück noch anders, da kennt jeder jeden.",
        th: "โชคดีที่ไทยยังไม่เป็นแบบนั้น ทุกคนรู้จักกันหมด", next: "opa_ankunft", add: 1 },
      { de: "Dann sind Sie ja ein lebendiges Geschichtsbuch, Herr Schulze!",
        th: "งั้นคุณลุงก็เป็นหนังสือประวัติศาสตร์เดินได้เลยนะครับ/คะ คุณชูลท์เซอ!", next: "opa_ankunft", add: 1 },
    ],
  },
  opa_mauerfall: {
    speaker: "opa",
    de: "Und ob! Im November neunundachtzig habe ich mit wildfremden Leuten auf der Straße getanzt und Sekt getrunken.",
    th: "แน่นอนสิ! พฤศจิกายนปี 89 ลุงเต้นรำบนถนนและดื่มสปาร์กลิงไวน์กับคนแปลกหน้าเต็มไปหมด",
    options: [
      { de: "Das muss ein unglaublich emotionaler Moment gewesen sein.",
        th: "ต้องเป็นช่วงเวลาที่ซาบซึ้งมากแน่ ๆ", next: "opa_ankunft", add: 1 },
      { de: "Davon habe ich in der Schule gelernt, aber es von Ihnen zu hören, ist etwas ganz anderes.",
        th: "ฉันเคยเรียนเรื่องนี้ที่โรงเรียน แต่ได้ฟังจากคุณลุงเองมันต่างกันมาก", next: "opa_ankunft", add: 1 },
      { de: "Haben Sie vielleicht noch Fotos von damals?",
        th: "คุณลุงยังมีรูปสมัยนั้นอยู่ไหม?", next: "opa_ankunft" },
    ],
  },
  opa_ankunft: {
    speaker: "opa",
    de: "So, da sind wir! Das ist der Mauerpark. Was suchen Sie denn eigentlich auf dem Flohmarkt?",
    th: "เอาล่ะ ถึงแล้ว! นี่แหละ Mauerpark ว่าแต่มาหาอะไรที่ตลาดนัดล่ะ?",
    options: [
      { de: "Ich brauche noch Möbel für meine Wohnung, am liebsten etwas Altes mit Charakter.",
        th: "ยังต้องการเฟอร์นิเจอร์เข้าห้อง ชอบของเก่าที่มีเสน่ห์", next: "opa_end" },
      { de: "Ich suche ein Geschenk für meine Mutter, etwas typisch Berlinerisches.",
        th: "กำลังหาของขวัญให้แม่ อะไรที่เป็นสไตล์เบอร์ลินแท้ ๆ", next: "opa_end", add: 1 },
      { de: "Eigentlich nichts Bestimmtes, ich möchte einfach die Atmosphäre genießen.",
        th: "จริง ๆ ไม่ได้มาหาอะไรเป็นพิเศษ แค่อยากมาซึมซับบรรยากาศ", next: "opa_end" },
    ],
  },
  opa_thailand: {
    speaker: "opa",
    de: "Thailand! Da war ich vor zwanzig Jahren mit meiner Frau. Das Essen war herrlich, aber viel zu scharf für mich!",
    th: "ประเทศไทย! ลุงเคยไปกับภรรยาเมื่อยี่สิบปีก่อน อาหารอร่อยมาก แต่เผ็ดเกินไปสำหรับลุง!",
    options: [
      { de: "Das höre ich oft! Welches Gericht hat Ihnen denn am besten geschmeckt?",
        th: "ได้ยินแบบนี้บ่อยเลย! คุณลุงชอบอาหารจานไหนที่สุด?", next: "opa_essen", add: 1 },
      { de: "Dann müssen Sie unbedingt mal wieder hinfahren, es hat sich viel verändert.",
        th: "งั้นต้องกลับไปอีกนะ เปลี่ยนไปเยอะแล้ว", next: "opa_end" },
      { de: "Schön! Aber jetzt muss ich mich langsam beeilen, der Flohmarkt schließt bald.",
        th: "ดีจัง! แต่ตอนนี้ต้องรีบแล้ว ตลาดนัดใกล้ปิดแล้ว", next: "opa_end", add: -1 },
    ],
  },
  opa_essen: {
    speaker: "opa",
    de: "Diese Suppe mit Kokosmilch, Tom ... Tom Kha! Meine Frau hat versucht, sie nachzukochen, aber es war nie dasselbe.",
    th: "ซุปกะทินั่นไง ต้ม... ต้มข่า! ภรรยาลุงพยายามทำตาม แต่ไม่เคยได้รสเหมือนเลย",
    options: [
      { de: "Wenn Sie möchten, koche ich Ihnen einmal eine richtige Tom Kha!",
        th: "ถ้าคุณลุงอยาก ฉันจะทำต้มข่าแท้ ๆ ให้กินสักครั้ง!", next: "opa_end", add: 2 },
      { de: "Ich kann Ihnen gern ein einfaches Rezept aufschreiben.",
        th: "ฉันเขียนสูตรง่าย ๆ ให้ได้นะ", next: "opa_end", add: 1 },
      { de: "Das glaube ich, die richtigen Kräuter findet man hier nur schwer.",
        th: "เชื่อเลย สมุนไพรแท้ ๆ หาที่นี่ยากมาก", next: "opa_end" },
    ],
  },
  // จุดตัดสินฉากจบตามคะแนนความเป็นมิตร
  opa_end: {
    route: (v) => (v.nett >= 4 ? "end_opa_freund" : v.nett >= 1 ? "end_flohmarkt" : "end_kurz"),
    targets: ["end_opa_freund", "end_flohmarkt", "end_kurz"],
  },
  end_opa_freund: { scene: "kiez", ending: { id: "opa_freund", emoji: "👴", title: "คุณปู่คนใหม่ในเบอร์ลิน (ฉากจบที่ดีที่สุด)",
    text: "คุณชูลท์เซอประทับใจคุณมาก ชวนมากินกาแฟกับเค้กที่บ้านทุกวันอาทิตย์ และวัลดี้ก็ติดคุณแจ ในเมืองใหญ่ คุณได้ครอบครัวที่สองแล้ว!" } },
  end_flohmarkt: { scene: "kiez", ending: { id: "flohmarkt", emoji: "🛍️", title: "ขุมทรัพย์ที่ตลาดนัด",
    text: "คุณไปถึง Mauerpark ทันเวลา เจอของเก่าสวย ๆ ในราคาถูก และได้ร้องเพลงคาราโอเกะกลางแจ้งกับคนเบอร์ลิน วันอาทิตย์ที่สมบูรณ์แบบ!" } },
  end_kurz: { scene: "kiez", ending: { id: "kurz", emoji: "🗺️", title: "ถึงแล้ว แต่ขาดอะไรไปนิด",
    text: "คุณหาทางเจอ แต่บทสนทนาสั้นและห้วนไปหน่อย คุณลุงเลยไม่ได้เล่าเรื่องเด็ด ๆ ให้ฟัง ครั้งหน้าลองสุภาพและคุยเล่นมากขึ้นดูนะ" } },
  end_tram: { scene: "kiez", ending: { id: "tram", emoji: "🚋", title: "นั่งรถราง M1 ฉิวเดียวถึง",
    text: "คุณนั่งรถรางสองป้ายก็ถึง Mauerpark เร็วทันใจ แต่พลาดเรื่องเล่าสนุก ๆ ของคุณลุงไป ลองเดินไปด้วยกันครั้งหน้านะ" } },
  end_spaeti: { scene: "kiez", ending: { id: "spaeti", emoji: "🏪", title: "แลกเงินที่ร้านชเปติ",
    text: "ร้านชเปติแลกเหรียญให้แต่ต้องซื้อของด้วย คุณได้ทั้งเหรียญและน้ำมาเต (Club-Mate) หนึ่งขวด คุณลุงยิ้มและโบกมือลาอยู่ไกล ๆ" } },
  end_kuchen: { scene: "cafe", ending: { id: "kuchen", emoji: "🍰", title: "เค้กชโตรยเซิลกับคุณลุง",
    text: "คุณกับคุณลุงนั่งกินเค้กชโตรยเซิลด้วยกัน ลุงเล่าเรื่องเบอร์ลินสมัยก่อนจนลืมเวลา ตลาดนัดปิดพอดี แต่คุณได้เพื่อนต่างวัยที่ดีที่สุด!" } },
});

// =====================================================================
//  สถานการณ์ที่ 8: ร้านอาหารของคุณลุงเจ้าของร้าน (Im Gasthaus) — 3 ตัวเลือกทุกบท
//  add = คะแนนความเป็นมิตร (nett) ที่มีผลต่อฉากจบ
// =====================================================================
Object.assign(STORY, {
  wirt_start: {
    scene: "gasthaus", speaker: "wirt",
    de: "Guten Abend und herzlich willkommen im Gasthaus Zur Linde! Haben Sie reserviert, oder sind Sie spontan vorbeigekommen?",
    th: "สวัสดีตอนเย็น ยินดีต้อนรับสู่ร้าน Zur Linde! จองโต๊ะไว้หรือเปล่า หรือแวะมาเองแบบไม่ได้วางแผน?",
    options: [
      { de: "Guten Abend! Ich habe leider nicht reserviert. Haben Sie noch einen Tisch für eine Person frei?",
        th: "สวัสดีครับ/ค่ะ! เสียดายที่ไม่ได้จองไว้ ยังมีโต๊ะว่างสำหรับหนึ่งคนไหม?", next: "wirt_tisch" },
      { de: "Ganz spontan, ehrlich gesagt. Es hat draußen auf der Straße so herrlich gerochen!",
        th: "แวะมาเองเลย พูดตรง ๆ คือกลิ่นหอมลอยไปถึงข้างนอกถนนเลย!", next: "wirt_tisch", add: 1 },
      { de: "Einen Tisch, bitte. Ich habe nicht viel Zeit, also bitte schnell.",
        th: "ขอโต๊ะหนึ่ง ไม่ค่อยมีเวลา เร็ว ๆ หน่อยนะ", next: "wirt_eilig", add: -1 },
    ],
  },
  wirt_eilig: {
    speaker: "wirt",
    de: "Schnell? Bei uns wird alles frisch gekocht, junger Mensch! Aber gut, die Gulaschsuppe geht ganz schnell. Möchten Sie die?",
    th: "เร็ว ๆ เหรอ? ร้านเราทำสดทุกจานนะ พ่อหนุ่ม/แม่หนู! แต่ก็ได้ ซุปกูลาชเสิร์ฟได้เร็วมาก เอาไหม?",
    options: [
      { de: "Ja, perfekt. Eine Gulaschsuppe und ein Wasser, bitte.",
        th: "ได้ เยี่ยมเลย ซุปกูลาชหนึ่งที่กับน้ำเปล่าหนึ่งแก้ว", next: "wirt_rechnung" },
      { de: "Entschuldigung, das war unhöflich von mir. Ich nehme mir doch etwas Zeit.",
        th: "ขอโทษครับ/ค่ะ เมื่อกี้เสียมารยาทไปหน่อย งั้นขอใช้เวลาสักหน่อยดีกว่า", next: "wirt_tisch", add: 2 },
      { de: "Haben Sie vielleicht auch etwas zum Mitnehmen?",
        th: "มีอะไรแบบสั่งกลับบ้านไหม?", next: "end_mitnehmen" },
    ],
  },
  wirt_tisch: {
    speaker: "wirt",
    de: "Sie haben Glück, der Tisch am Fenster ist gerade frei geworden. Setzen Sie sich! Was darf ich Ihnen zu trinken bringen?",
    th: "โชคดีนะ โต๊ะริมหน้าต่างเพิ่งว่างพอดี นั่งเลย! จะรับเครื่องดื่มอะไรดี?",
    options: [
      { de: "Ein großes Bier vom Fass, bitte. Welches können Sie empfehlen?",
        th: "เบียร์สดแก้วใหญ่หนึ่งแก้ว แนะนำตัวไหนดี?", next: "wirt_bier" },
      { de: "Für mich bitte nur eine Apfelschorle, ich trinke keinen Alkohol.",
        th: "ขอแค่น้ำแอปเปิลโซดา ฉันไม่ดื่มแอลกอฮอล์", next: "wirt_schorle" },
      { de: "Was trinken die Berliner denn typischerweise zum Abendessen?",
        th: "คนเบอร์ลินปกติดื่มอะไรกับมื้อเย็นเหรอ?", next: "wirt_bier", add: 1 },
    ],
  },
  wirt_bier: {
    speaker: "wirt",
    de: "Unser Hausbier braue ich selbst im Keller, ein dunkles Landbier. Das Rezept hat schon mein Vater erfunden!",
    th: "เบียร์ประจำร้านลุงหมักเองในห้องใต้ดิน เป็นเบียร์ดำสไตล์ชนบท สูตรนี้พ่อของลุงคิดขึ้นเลยนะ!",
    options: [
      { de: "Dann muss ich es unbedingt probieren. Ein großes, bitte!",
        th: "งั้นต้องลองให้ได้ ขอแก้วใหญ่เลย!", next: "wirt_karte", add: 1 },
      { de: "Sie brauen Ihr eigenes Bier? Wie lange dauert das denn?",
        th: "คุณลุงหมักเบียร์เองเหรอ? ใช้เวลานานแค่ไหน?", next: "wirt_brauen", add: 1 },
      { de: "Ich mag eigentlich lieber helles Bier. Haben Sie auch ein Pils?",
        th: "จริง ๆ ชอบเบียร์สีอ่อนมากกว่า มีพิลส์ไหม?", next: "wirt_karte" },
    ],
  },
  wirt_brauen: {
    speaker: "wirt",
    de: "Ungefähr sechs Wochen, mit viel Geduld und Liebe. Wenn Sie möchten, zeige ich Ihnen nachher den Keller.",
    th: "ประมาณหกสัปดาห์ ต้องใช้ความอดทนและความรักเยอะ ถ้าอยาก เดี๋ยวลุงพาไปดูห้องใต้ดินทีหลังได้นะ",
    options: [
      { de: "Sehr gern! Das wäre wirklich ein besonderes Erlebnis für mich.",
        th: "อยากไปมากเลย! คงเป็นประสบการณ์พิเศษจริง ๆ", next: "wirt_karte", add: 2 },
      { de: "Das ist sehr nett, aber ich möchte Sie nicht von der Arbeit abhalten.",
        th: "ใจดีมาก แต่ไม่อยากรบกวนเวลาทำงานของคุณลุง", next: "wirt_karte", add: 1 },
      { de: "Vielleicht ein anderes Mal, heute bin ich ziemlich müde.",
        th: "ไว้คราวหน้าดีกว่า วันนี้ค่อนข้างเหนื่อย", next: "wirt_karte" },
    ],
  },
  wirt_schorle: {
    speaker: "wirt",
    de: "Kein Problem! Unsere Schorle machen wir mit Äpfeln aus dem Garten meiner Schwester in Brandenburg.",
    th: "ไม่มีปัญหา! น้ำแอปเปิลโซดาของร้านทำจากแอปเปิลในสวนของน้องสาวลุงที่บรันเดินบวร์ก",
    options: [
      { de: "Wie schön! Dann schmeckt sie bestimmt viel besser als aus dem Supermarkt.",
        th: "ดีจัง! งั้นต้องอร่อยกว่าในซูเปอร์มาร์เก็ตเยอะแน่ ๆ", next: "wirt_karte", add: 1 },
      { de: "Super, dann bitte eine große Schorle mit viel Eis.",
        th: "เยี่ยม งั้นขอแก้วใหญ่ ใส่น้ำแข็งเยอะ ๆ", next: "wirt_karte" },
      { de: "Hat Ihre Schwester einen großen Garten auf dem Land?",
        th: "น้องสาวคุณลุงมีสวนใหญ่ที่ต่างจังหวัดเหรอ?", next: "wirt_karte", add: 1 },
    ],
  },
  wirt_karte: {
    speaker: "wirt",
    de: "So, hier ist die Speisekarte. Heute empfehle ich die Schweinshaxe mit Sauerkraut, aber Vorsicht, die ist riesig, genau wie ich!",
    th: "เอาล่ะ นี่เมนู วันนี้ลุงแนะนำขาหมูเยอรมันกับซาวเออร์เคราท์ แต่ระวังนะ จานใหญ่มาก ใหญ่เหมือนลุงเลย!",
    options: [
      { de: "Haha, das klingt nach einer echten Herausforderung. Die nehme ich!",
        th: "ฮ่า ๆ ฟังดูเป็นความท้าทายจริง ๆ เอาจานนี้เลย!", next: "wirt_haxe", add: 1 },
      { de: "Ich esse leider kein Schweinefleisch. Haben Sie auch etwas Vegetarisches?",
        th: "เสียดายที่ฉันไม่กินหมู มีเมนูมังสวิรัติไหม?", next: "wirt_vegi" },
      { de: "Und was ist Ihr persönliches Lieblingsgericht auf der Karte?",
        th: "แล้วจานโปรดของคุณลุงเองในเมนูคืออะไร?", next: "wirt_liebling", add: 1 },
    ],
  },
  wirt_haxe: {
    speaker: "wirt",
    de: "Mutig! Dazu gibt es Kartoffelknödel und scharfen Senf. Wie hungrig sind Sie denn? Eine halbe Portion geht auch.",
    th: "กล้าหาญ! เสิร์ฟคู่กับเกี๊ยวมันฝรั่งและมัสตาร์ดเผ็ด หิวแค่ไหนล่ะ? ครึ่งที่ก็ได้นะ",
    options: [
      { de: "Ich habe seit dem Frühstück nichts gegessen, also bitte die ganze Portion!",
        th: "ไม่ได้กินอะไรเลยตั้งแต่มื้อเช้า ขอเต็มที่เลย!", next: "wirt_warten" },
      { de: "Lieber eine halbe Portion, dann bleibt noch Platz für den Nachtisch.",
        th: "ขอครึ่งที่ดีกว่า จะได้มีที่ว่างไว้ของหวาน", next: "wirt_warten", add: 1 },
      { de: "Könnten Sie statt Sauerkraut vielleicht einen Salat dazu machen?",
        th: "เปลี่ยนซาวเออร์เคราท์เป็นสลัดได้ไหม?", next: "wirt_warten" },
    ],
  },
  wirt_vegi: {
    speaker: "wirt",
    de: "Natürlich! Meine Käsespätzle sind die besten in ganz Berlin, mit Röstzwiebeln und viel Bergkäse.",
    th: "มีแน่นอน! ชเปตเซิลชีสของลุงอร่อยที่สุดในเบอร์ลิน โรยหอมเจียวและชีสภูเขาเยอะ ๆ",
    options: [
      { de: "Das klingt fantastisch, die nehme ich sehr gern!",
        th: "ฟังดูยอดเยี่ยม เอาจานนี้เลย!", next: "wirt_warten", add: 1 },
      { de: "Sind die sehr schwer? Ich möchte heute eher etwas Leichtes essen.",
        th: "หนักท้องมากไหม? วันนี้อยากกินอะไรเบา ๆ", next: "wirt_leicht" },
      { de: "Was genau sind Spätzle? Davon habe ich noch nie gehört.",
        th: "ชเปตเซิลคืออะไรเหรอ? ไม่เคยได้ยินเลย", next: "wirt_spaetzle", add: 1 },
    ],
  },
  wirt_spaetzle: {
    speaker: "wirt",
    de: "Das sind kleine Nudeln aus Mehl, Eiern und Wasser. Meine Oma hat sie noch mit dem Messer vom Brett geschabt!",
    th: "มันคือเส้นก๋วยเตี๋ยวเล็ก ๆ ทำจากแป้ง ไข่ และน้ำ คุณยายของลุงยังใช้มีดขูดแป้งลงจากเขียงเองเลย!",
    options: [
      { de: "Und machen Sie die heute auch noch von Hand?",
        th: "แล้วทุกวันนี้คุณลุงยังทำด้วยมืออยู่ไหม?", next: "wirt_warten", add: 1 },
      { de: "Das erinnert mich ein bisschen an die Nudeln bei uns in Thailand.",
        th: "ทำให้นึกถึงก๋วยเตี๋ยวที่ไทยนิดหน่อย", next: "wirt_thai", add: 1 },
      { de: "Interessant! Dann probiere ich sie heute zum ersten Mal.",
        th: "น่าสนใจ! งั้นวันนี้จะลองเป็นครั้งแรก", next: "wirt_warten" },
    ],
  },
  wirt_leicht: {
    speaker: "wirt",
    de: "Leicht? In meinem Gasthaus? Na gut, ich kann Ihnen eine Kartoffelsuppe mit frischem Brot machen.",
    th: "เบา ๆ เหรอ? ในร้านของลุงเนี่ยนะ? ก็ได้ ลุงทำซุปมันฝรั่งกับขนมปังสดให้ได้",
    options: [
      { de: "Perfekt, das ist genau das Richtige für heute Abend.",
        th: "เพอร์เฟกต์ เหมาะกับคืนนี้พอดีเลย", next: "wirt_warten" },
      { de: "Ach, dann doch lieber die Käsespätzle. Man lebt nur einmal!",
        th: "อ้า งั้นเอาชเปตเซิลชีสดีกว่า ชีวิตมีครั้งเดียว!", next: "wirt_warten", add: 1 },
      { de: "Haben Sie nicht einfach nur einen gemischten Salat?",
        th: "ไม่มีแค่สลัดรวมธรรมดาเหรอ?", next: "wirt_warten", add: -1 },
    ],
  },
  wirt_liebling: {
    speaker: "wirt",
    de: "Ehrlich gesagt die Königsberger Klopse, nach dem Rezept meiner Frau. Sie hat dreißig Jahre hier in der Küche gestanden.",
    th: "บอกตรง ๆ คือมีทบอลเคอนิกส์แบร์ก ตามสูตรของภรรยาลุง เธอยืนทำอาหารในครัวนี้มาสามสิบปี",
    options: [
      { de: "Dann nehme ich die Klopse, zu Ehren Ihrer Frau!",
        th: "งั้นขอมีทบอล เพื่อเป็นเกียรติแก่ภรรยาคุณลุง!", next: "wirt_frau", add: 2 },
      { de: "Was sind Königsberger Klopse genau?",
        th: "มีทบอลเคอนิกส์แบร์กคืออะไรเหรอ?", next: "wirt_klopse" },
      { de: "Kocht Ihre Frau heute nicht mehr hier in der Küche?",
        th: "ทุกวันนี้ภรรยาคุณลุงไม่ได้ทำอาหารในครัวแล้วเหรอ?", next: "wirt_frau", add: 1 },
    ],
  },
  wirt_klopse: {
    speaker: "wirt",
    de: "Fleischbällchen in einer weißen Soße mit Kapern, dazu Salzkartoffeln. Ein echter Klassiker aus Ostpreußen.",
    th: "ลูกชิ้นเนื้อในซอสขาวใส่เคเปอร์ กินกับมันฝรั่งต้ม เป็นอาหารคลาสสิกจากปรัสเซียตะวันออก",
    options: [
      { de: "Kapern und Fleischbällchen? Das klingt ungewöhnlich, aber ich probiere es!",
        th: "เคเปอร์กับลูกชิ้นเนื้อ? ฟังดูแปลก แต่ขอลองดู!", next: "wirt_warten", add: 1 },
      { de: "Hm, ich mag keine Kapern. Kann man die vielleicht weglassen?",
        th: "อืม ไม่ชอบเคเปอร์ ไม่ใส่ได้ไหม?", next: "wirt_warten" },
      { de: "Das klingt lecker. Hat Ihre Frau Ihnen das Rezept beigebracht?",
        th: "ฟังดูอร่อย ภรรยาคุณลุงสอนสูตรนี้ให้เหรอ?", next: "wirt_frau", add: 1 },
    ],
  },
  wirt_frau: {
    speaker: "wirt",
    de: "Meine Erika ist letztes Jahr in Rente gegangen. Jetzt koche ich allein, und ehrlich gesagt vermisse ich sie jeden Tag in der Küche.",
    th: "เอริกาภรรยาลุงเกษียณไปเมื่อปีที่แล้ว ตอนนี้ลุงทำอาหารคนเดียว บอกตรง ๆ ว่าคิดถึงเธอในครัวทุกวัน",
    options: [
      { de: "Das verstehe ich. Man merkt, wie sehr Sie Ihr Gasthaus lieben.",
        th: "เข้าใจเลย ดูออกว่าคุณลุงรักร้านนี้มากแค่ไหน", next: "wirt_warten", add: 1 },
      { de: "Dann ist sie bestimmt stolz, dass Sie ihre Rezepte weiterkochen.",
        th: "งั้นเธอต้องภูมิใจแน่ ๆ ที่คุณลุงยังทำอาหารตามสูตรของเธอต่อ", next: "wirt_warten", add: 2 },
      { de: "Kommt sie denn manchmal noch zum Essen vorbei?",
        th: "แล้วเธอยังแวะมากินข้าวที่ร้านบ้างไหม?", next: "wirt_warten", add: 1 },
    ],
  },
  wirt_thai: {
    speaker: "wirt",
    de: "Aus Thailand kommen Sie? Ich liebe Pad Thai! Aber ehrlich, ich weiß überhaupt nicht, wie man das richtig kocht.",
    th: "มาจากประเทศไทยเหรอ? ลุงชอบผัดไทยมาก! แต่บอกตรง ๆ ไม่รู้เลยว่าทำยังไงให้ถูกต้อง",
    options: [
      { de: "Wenn Sie wollen, zeige ich Ihnen irgendwann, wie man es richtig macht!",
        th: "ถ้าคุณลุงอยาก วันหลังฉันจะสอนทำแบบถูกต้องให้!", next: "wirt_warten", add: 2 },
      { de: "Das Geheimnis ist Tamarinde, die bekommt man im Asialaden.",
        th: "เคล็ดลับคือมะขามเปียก หาซื้อได้ที่ร้านของเอเชีย", next: "wirt_warten", add: 1 },
      { de: "Ehrlich gesagt koche ich selbst auch nicht besonders gut.",
        th: "พูดตรง ๆ ตัวฉันเองก็ทำอาหารไม่ค่อยเก่ง", next: "wirt_warten" },
    ],
  },
  wirt_warten: {
    speaker: "wirt",
    de: "So, bitte schön, frisch aus der Küche! Lassen Sie es sich schmecken. Und, wie schmeckt es Ihnen?",
    th: "เอ้า เชิญเลย ร้อน ๆ จากครัว! ทานให้อร่อยนะ เป็นไง รสชาติถูกปากไหม?",
    options: [
      { de: "Einfach köstlich! Das ist das beste Essen, das ich in Berlin gegessen habe.",
        th: "อร่อยสุด ๆ! เป็นอาหารที่ดีที่สุดที่เคยกินในเบอร์ลินเลย", next: "wirt_nachtisch", add: 1 },
      { de: "Sehr lecker, aber für meinen Geschmack ein bisschen zu salzig.",
        th: "อร่อยมาก แต่สำหรับฉันเค็มไปนิดหน่อย", next: "wirt_salz" },
      { de: "Wirklich gut! Kochen Sie eigentlich jeden Tag ganz allein?",
        th: "อร่อยจริง ๆ! ว่าแต่คุณลุงทำอาหารคนเดียวทุกวันเลยเหรอ?", next: "wirt_nachtisch", add: 1 },
    ],
  },
  wirt_salz: {
    speaker: "wirt",
    de: "Zu salzig? Oh je, das tut mir leid! Soll ich Ihnen schnell etwas anderes bringen?",
    th: "เค็มไปเหรอ? ตายแล้ว ขอโทษนะ! ให้ลุงรีบเอาอย่างอื่นมาเปลี่ยนให้ไหม?",
    options: [
      { de: "Nein, nein, alles gut. Es schmeckt trotzdem sehr lecker.",
        th: "ไม่เป็นไร ไม่ต้อง ยังไงก็อร่อยมาก", next: "wirt_nachtisch", add: 1 },
      { de: "Vielleicht nur ein Glas Wasser dazu, dann passt das schon.",
        th: "ขอแค่น้ำเปล่าสักแก้ว แค่นั้นก็พอแล้ว", next: "wirt_nachtisch" },
      { de: "Ja, bitte. Ich hätte wirklich lieber ein anderes Gericht.",
        th: "ใช่ ขอเปลี่ยนเป็นจานอื่นจริง ๆ ดีกว่า", next: "wirt_rechnung", add: -1 },
    ],
  },
  wirt_nachtisch: {
    speaker: "wirt",
    de: "Das freut mich! Haben Sie noch Platz für einen Nachtisch? Heute gibt es hausgemachten Apfelstrudel mit Vanillesoße.",
    th: "ดีใจจัง! ยังมีที่ว่างสำหรับของหวานไหม? วันนี้มีสตรูเดิลแอปเปิลทำเองราดซอสวานิลลา",
    options: [
      { de: "Für Apfelstrudel ist immer Platz! Sehr gern.",
        th: "สตรูเดิลแอปเปิลมีที่ว่างเสมอ! เอาเลย", next: "wirt_strudel", add: 1 },
      { de: "Ich bin leider total satt. Nur noch einen Kaffee, bitte.",
        th: "เสียดาย อิ่มมากแล้ว ขอแค่กาแฟแก้วเดียว", next: "wirt_rechnung" },
      { de: "Nur wenn Sie mir verraten, ob der auch nach Erikas Rezept ist!",
        th: "ได้ แต่คุณลุงต้องบอกก่อนว่าใช้สูตรของเอริกาด้วยหรือเปล่า!", next: "wirt_strudel", add: 1 },
    ],
  },
  wirt_strudel: {
    speaker: "wirt",
    de: "Bitte schön! Sagen Sie mal, Sie sind doch nicht von hier. Was hat Sie eigentlich nach Berlin verschlagen?",
    th: "เชิญเลย! ว่าแต่ เธอไม่ใช่คนที่นี่ใช่ไหม อะไรพาเธอมาเบอร์ลินล่ะ?",
    options: [
      { de: "Ich mache hier eine Ausbildung zur Pflegefachkraft und lerne fleißig Deutsch.",
        th: "ฉันมาฝึกอาชีพเป็นพยาบาลที่นี่ และตั้งใจเรียนภาษาเยอรมันอยู่", next: "wirt_rechnung", add: 1 },
      { de: "Ich arbeite in einer IT-Firma und wohne erst seit ein paar Monaten hier.",
        th: "ฉันทำงานบริษัทไอที และเพิ่งย้ายมาอยู่ได้ไม่กี่เดือน", next: "wirt_rechnung" },
      { de: "Die Liebe, ehrlich gesagt! Aber das ist eine lange Geschichte.",
        th: "ความรักน่ะสิ พูดตรง ๆ! แต่เป็นเรื่องยาวเลย", next: "wirt_rechnung", add: 1 },
    ],
  },
  wirt_rechnung: {
    speaker: "wirt",
    de: "So, darf es noch etwas sein, oder möchten Sie zahlen? Zusammen macht das dreiundzwanzig Euro fünfzig.",
    th: "เอาล่ะ จะรับอะไรเพิ่มไหม หรือจะเช็กบิลเลย? ทั้งหมดยี่สิบสามยูโรห้าสิบเซ็นต์",
    options: [
      { de: "Machen Sie fünfundzwanzig, stimmt so. Es war wirklich wunderbar!",
        th: "คิดยี่สิบห้าเลย ไม่ต้องทอน อร่อยมากจริง ๆ!", next: "wirt_end", add: 1 },
      { de: "Kann ich hier auch mit Karte bezahlen?",
        th: "จ่ายด้วยบัตรได้ไหม?", next: "wirt_bar" },
      { de: "Dreiundzwanzig fünfzig, bitte sehr. Hier ist das Geld.",
        th: "ยี่สิบสามห้าสิบ นี่เงินครับ/ค่ะ", next: "wirt_end" },
    ],
  },
  wirt_bar: {
    speaker: "wirt",
    de: "Mit Karte? Tut mir leid, bei uns nur bar, wie früher. Aber gleich um die Ecke ist ein Geldautomat.",
    th: "บัตรเหรอ? ขอโทษนะ ร้านเรารับแต่เงินสด แบบสมัยก่อน แต่ตรงหัวมุมมีตู้กดเงินอยู่",
    options: [
      { de: "Kein Problem, ich bin in fünf Minuten wieder zurück!",
        th: "ไม่มีปัญหา เดี๋ยวห้านาทีกลับมา!", next: "wirt_end" },
      { de: "Oh nein, ich habe nur zehn Euro dabei. Was machen wir denn jetzt?",
        th: "ตายแล้ว มีเงินติดตัวแค่สิบยูโร ทำยังไงดี?", next: "wirt_pleite" },
      { de: "Ach, warten Sie, ich habe doch noch Bargeld im Portemonnaie.",
        th: "อ้อ เดี๋ยวนะ ในกระเป๋าสตางค์ยังมีเงินสดอยู่", next: "wirt_end" },
    ],
  },
  // จุดตัดสินฉากจบตามคะแนนความเป็นมิตร
  wirt_pleite: {
    route: (v) => (v.nett >= 4 ? "end_anschreiben" : "end_abwasch"),
    targets: ["end_anschreiben", "end_abwasch"],
  },
  wirt_end: {
    route: (v) => (v.nett >= 7 ? "end_stammgast" : v.nett >= 2 ? "end_satt" : "end_touri"),
    targets: ["end_stammgast", "end_satt", "end_touri"],
  },
  end_stammgast: { scene: "gasthaus", ending: { id: "stammgast", emoji: "🍺", title: "ลูกค้าประจำคนใหม่ของ Zur Linde (ฉากจบที่ดีที่สุด)",
    text: "คุณบาวเออร์ประทับใจมาก พาคุณลงไปดูห้องหมักเบียร์ แล้วบอกว่าโต๊ะริมหน้าต่างเป็นของคุณทุกคืนวันศุกร์ เอริกาก็อยากเจอคุณด้วย คุณได้ร้านประจำและเพื่อนใหม่ในเบอร์ลินแล้ว!" } },
  end_satt: { scene: "gasthaus", ending: { id: "satt", emoji: "😋", title: "อิ่มท้อง อิ่มใจ",
    text: "อาหารอร่อย บรรยากาศอบอุ่น และได้คุยภาษาเยอรมันเพียบ คุณลุงโบกมือลาที่ประตูแล้วตะโกนว่า \"Bis bald!\" ครั้งหน้าลองชวนคุยมากขึ้น อาจได้เป็นลูกค้าประจำ" } },
  end_touri: { scene: "gasthaus", ending: { id: "touri", emoji: "🧾", title: "กินเสร็จแล้วก็กลับ",
    text: "อาหารดีมาก แต่บทสนทนาสั้นและห้วนไปหน่อย คุณลุงเลยดูแลคุณเหมือนนักท่องเที่ยวทั่วไป ครั้งหน้าลองสุภาพและคุยเล่นกับเจ้าของร้านดูนะ" } },
  end_mitnehmen: { scene: "gasthaus", ending: { id: "mitnehmen", emoji: "🥡", title: "ซุปกูลาชใส่โหลกลับบ้าน",
    text: "ร้านดั้งเดิมไม่มีกล่องใส่อาหาร คุณลุงเลยเทซุปใส่โหลแก้วให้ แล้วบอกว่า \"เอาโหลมาคืนด้วยนะ!\" อย่างน้อยคุณก็มีเหตุผลต้องกลับมาอีก" } },
  end_anschreiben: { scene: "gasthaus", ending: { id: "anschreiben", emoji: "📒", title: "ติดไว้ก่อน แบบคนกันเอง",
    text: "คุณลุงหัวเราะแล้วเขียนชื่อคุณลงในสมุดเล่มเก่า \"จ่ายครั้งหน้าก็ได้ คนดี ๆ ลุงดูออก\" ความไว้ใจแบบเบอร์ลินดั้งเดิมที่หาได้ยาก!" } },
  end_abwasch: { scene: "gasthaus", ending: { id: "abwasch", emoji: "🧽", title: "ล้างจานแลกค่าอาหาร",
    text: "เงินไม่พอ คุณลุงยื่นผ้ากันเปื้อนให้ด้วยรอยยิ้ม คุณล้างจานอยู่ครึ่งชั่วโมง แต่ได้เรียนศัพท์ในครัวภาษาเยอรมันเพียบ ครั้งหน้าพกเงินสดมาด้วยนะ!" } },
});

// =====================================================================
//  รายการสถานการณ์ (หน้าเลือกเรื่อง)
// =====================================================================
const SCENARIOS = [
  { id: "cafe", emoji: "☕", title: "Neu in Berlin", th: "คาเฟ่ & เพื่อนใหม่", start: "start",
    endings: ["tandem", "museum", "kreuzberg", "online", "spaeter", "allein", "wohnung", "solo", "strafe"] },
  { id: "arzt", emoji: "🩺", title: "Beim Arzt", th: "ไปหาหมอ", start: "arzt_start",
    endings: ["erholung", "tablette", "augen", "brille", "roentgen", "morgen", "geduld", "salbe"] },
  { id: "wohnung", emoji: "🏠", title: "Wohnungsbesichtigung", th: "ไปดูห้องเช่า", start: "wg_start",
    endings: ["vertrag", "katze", "warteliste", "weitersuchen"] },
  { id: "job", emoji: "💼", title: "Vorstellungsgespräch", th: "สัมภาษณ์งาน", start: "job_start",
    endings: ["zusage", "probetag", "absage"] },
  { id: "kollege", emoji: "🧑‍💻", title: "Small Talk im Büro", th: "คุยกับเพื่อนร่วมงาน", start: "kol_start",
    endings: ["afterwork", "teamwork", "profi", "kochen", "currywurst", "stress"] },
  { id: "papiere", emoji: "📄", title: "Papierkram mit Max", th: "ขอเพื่อนช่วยเรื่องเอกสาร", start: "doc_start",
    endings: ["formular", "buergeramt", "termin", "freundschaft", "telefon", "lastschrift", "wg_teilen", "bussgeld", "mahnung"] },
  { id: "opa", emoji: "🧓", title: "Nach dem Weg fragen", th: "ถามทางคุณลุงแถวบ้าน", start: "opa_start",
    endings: ["opa_freund", "kuchen", "flohmarkt", "tram", "spaeti", "kurz"] },
  { id: "gasthaus", emoji: "🍽️", title: "Im Gasthaus", th: "สั่งอาหารกับเจ้าของร้าน", start: "wirt_start",
    endings: ["stammgast", "satt", "anschreiben", "mitnehmen", "abwasch", "touri"] },
];
