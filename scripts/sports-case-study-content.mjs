// Localized, anonymized case study. Update status only after the work is confirmed complete.
export const CASE_PAGE='sports-team-catering.html';
export const CASE_DATE='2026-12-08';
const prefix=lang=>lang==='th'?'':'/'+lang;
export const casePath=lang=>prefix(lang)+'/'+CASE_PAGE;
export const foodPath=lang=>prefix(lang)+'/food-only.html';
export const quotePath=lang=>['th','en'].includes(lang)?prefix(lang)+'/catering-brief.html?service=foodOnly':foodPath(lang)+'#brief';
export const menuPath=lang=>prefix(lang)+'/popular-menu.html';
export const caseCopy={
  "th": {
    "lang": "ภาษา",
    "title": "จัดอาหารฮาลาลให้ทีมฟุตบอลเยาวชนจากสิงคโปร์ | EED HALAL",
    "h1": "อาหารฮาลาลสำหรับทีมฟุตบอลเยาวชนจากสิงคโปร์",
    "desc": "กรณีศึกษาจริงของ EED HALAL: วางแผนจัดอาหารฮาลาล 14 วันสำหรับทีมฟุตบอลเยาวชนจากสิงคโปร์ในไทย พร้อมปรับเมนูตามฟีดแบ็ก",
    "status": "ข้อมูล ณ 8 ธันวาคม 2569 · งานอยู่ระหว่างดำเนินการ",
    "lead": "เมื่อทีมกีฬาเยาวชนจากสิงคโปร์เดินทางมาไทย EED HALAL วางแผนอาหารฮาลาลมื้อกลางวันและมื้อเย็นให้สอดคล้องกับตารางของทีม พร้อมรับฟังความคิดเห็นเรื่องรสชาติ",
    "facts": [
      [
        "แผน 14 วัน",
        "วางแผนอาหารต่อเนื่องตลอดช่วงการเดินทางในเดือนธันวาคม 2569"
      ],
      [
        "หลายสถานที่",
        "วางแผนจัดส่งมื้อกลางวันและเย็นตามกำหนดของผู้จัดงาน"
      ],
      [
        "ปรับรสชาติตามฟีดแบ็ก",
        "เมื่อได้รับความคิดเห็นว่าอยากได้อาหารเผ็ดน้อยลง จึงวางแผนปรับเมนูให้เหมาะกับผู้รับประทาน"
      ]
    ],
    "menuTitle": "ตัวอย่างเมนูจากแผน",
    "menu": [
      "เนื้อผัดหอมใหญ่",
      "ปลาดอรี่ชุบเกล็ดขนมปัง",
      "ไก่ทิกก้า"
    ],
    "menuNote": "เมนูเป็นตัวอย่างจากแผนงาน ไม่ใช่รายการยืนยันว่าเสิร์ฟครบแล้ว",
    "planTitle": "กำลังวางแผนอาหารให้ทีมของคุณ?",
    "plan": "แจ้งจำนวนผู้รับประทาน วันและเวลาจัดส่ง สถานที่ ความเผ็ดที่ต้องการ และข้อจำกัดด้านอาหาร เราจะช่วยวางแผนเมนูและเสนอราคาตามรายละเอียดงาน",
    "scope": "บริการ Food Only คือบริการจัดอาหารโดยไม่รวมอุปกรณ์บุฟเฟต์หรือพนักงานบริการหน้างาน",
    "cta": "ขอใบเสนอราคาสำหรับทีม",
    "food": "ดูบริการจัดอาหาร Food Only",
    "menuLink": "ดูเมนูข้าวกล่องฮาลาล",
    "note": "กรณีศึกษานี้ไม่เปิดเผยชื่อทีม ผู้เล่น หรือสถานที่พัก และยังไม่สรุปผลลัพธ์จนกว่างานจะจบ",
    "photo": "ภาพตัวอย่างอาหารของร้าน ไม่ใช่ภาพถ่ายจากงานนี้",
    "teaserTitle": "กรณีศึกษา: ทีมฟุตบอลเยาวชนจากสิงคโปร์",
    "teaserText": "แผนอาหารฮาลาล 14 วัน หลายสถานที่ และการปรับความเผ็ดตามฟีดแบ็กจริง · ข้อมูล ณ 8 ธ.ค. 2569",
    "teaserLink": "อ่านกรณีศึกษา"
  },
  "en": {
    "lang": "Language",
    "title": "Halal Catering for a Singapore Youth Football Team | EED HALAL",
    "h1": "Halal catering for a Singapore youth football team",
    "desc": "An ongoing EED HALAL case study in Thailand: a 14-day halal meal plan for a Singapore youth football team, with menu adjustments based on feedback.",
    "status": "8 December 2026 · Work in progress",
    "lead": "For a visiting youth football team from Singapore, EED HALAL is planning halal lunches and dinners around the group's schedule in Thailand, with attention to taste preferences and feedback.",
    "facts": [
      [
        "14-day meal plan",
        "A continuous meal plan for the team's December 2026 trip."
      ],
      [
        "Multiple venues",
        "Lunch and dinner deliveries planned around the organizer's schedule."
      ],
      [
        "Responsive menu planning",
        "After feedback requesting less spicy meals, the menu is being adjusted to suit the diners."
      ]
    ],
    "menuTitle": "Examples from the meal plan",
    "menu": [
      "Beef stir-fried with onions",
      "Breaded dory fish",
      "Chicken tikka"
    ],
    "menuNote": "These are planned menu examples, not confirmation that every dish has already been served.",
    "planTitle": "Planning halal meals for your team?",
    "plan": "Tell us your group size, dates, delivery times and locations, preferred spice level and dietary requirements. We can discuss a suitable menu and prepare a quotation for your event.",
    "scope": "Food Only provides prepared food without buffet equipment or on-site serving staff.",
    "cta": "Request a team catering quote",
    "food": "Explore Food Only catering",
    "menuLink": "View halal meal box menu",
    "note": "The team, players and accommodation are not identified. This case remains ongoing; no final outcome is claimed.",
    "photo": "Example of EED HALAL food, not a photograph from this case.",
    "teaserTitle": "Case study: Singapore youth football team",
    "teaserText": "A 14-day halal meal plan, multiple venues and adjustments based on feedback · As of 8 December 2026",
    "teaserLink": "Read the case study"
  },
  "ms": {
    "lang": "Bahasa",
    "title": "Katering Halal untuk Pasukan Bola Sepak Remaja Singapura | EED HALAL",
    "h1": "Katering halal untuk pasukan bola sepak remaja dari Singapura",
    "desc": "Kajian kes EED HALAL di Thailand: pelan hidangan halal selama 14 hari untuk pasukan bola sepak remaja Singapura, dengan pelarasan menu mengikut maklum balas.",
    "status": "8 Disember 2026 · Sedang berlangsung",
    "lead": "EED HALAL merancang makan tengah hari dan makan malam halal untuk pasukan bola sepak remaja dari Singapura yang berkunjung ke Thailand, mengikut jadual dan maklum balas mereka.",
    "facts": [
      [
        "Pelan hidangan 14 hari",
        "Pelan makanan sepanjang perjalanan pada Disember 2026."
      ],
      [
        "Beberapa lokasi",
        "Penghantaran makan tengah hari dan malam dirancang mengikut jadual penganjur."
      ],
      [
        "Menu mengikut maklum balas",
        "Selepas menerima permintaan supaya makanan kurang pedas, pelan menu disesuaikan mengikut cita rasa peserta."
      ]
    ],
    "menuTitle": "Contoh menu dalam pelan",
    "menu": [
      "Daging lembu tumis bawang",
      "Ikan dori bersalut serbuk roti",
      "Ayam tikka"
    ],
    "menuNote": "Ini contoh menu yang dirancang, bukan pengesahan bahawa semua hidangan telah disajikan.",
    "planTitle": "Merancang hidangan halal untuk pasukan anda?",
    "plan": "Beritahu kami bilangan peserta, tarikh, masa dan lokasi penghantaran, tahap kepedasan serta keperluan pemakanan. Kami boleh membantu merancang menu dan menyediakan sebut harga.",
    "scope": "Food Only menyediakan makanan tanpa peralatan bufet atau petugas hidangan di lokasi.",
    "cta": "Minta sebut harga pasukan",
    "food": "Lihat katering Food Only",
    "menuLink": "Lihat menu nasi kotak halal",
    "note": "Identiti pasukan, pemain dan tempat penginapan tidak didedahkan. Kerja masih berlangsung; tiada keputusan akhir dinyatakan.",
    "photo": "Contoh makanan EED HALAL, bukan gambar daripada kes ini.",
    "teaserTitle": "Kajian kes: pasukan bola sepak remaja Singapura",
    "teaserText": "Pelan makanan halal 14 hari, beberapa lokasi dan pelarasan berdasarkan maklum balas · Setakat 8 Disember 2026",
    "teaserLink": "Baca kajian kes"
  },
  "id": {
    "lang": "Bahasa",
    "title": "Katering Halal untuk Tim Sepak Bola Remaja Singapura | EED HALAL",
    "h1": "Katering halal untuk tim sepak bola remaja dari Singapura",
    "desc": "Studi kasus EED HALAL di Thailand: rencana makanan halal selama 14 hari untuk tim sepak bola remaja Singapura, disesuaikan dengan masukan peserta.",
    "status": "8 Desember 2026 · Sedang berlangsung",
    "lead": "EED HALAL merencanakan makan siang dan makan malam halal untuk tim sepak bola remaja dari Singapura yang berkunjung ke Thailand, sesuai jadwal dan masukan mereka.",
    "facts": [
      [
        "Rencana makanan 14 hari",
        "Rencana makanan selama perjalanan pada Desember 2026."
      ],
      [
        "Beberapa lokasi",
        "Pengiriman makan siang dan malam direncanakan sesuai jadwal penyelenggara."
      ],
      [
        "Menu mengikuti masukan",
        "Setelah menerima permintaan agar makanan tidak terlalu pedas, rencana menu disesuaikan dengan selera peserta."
      ]
    ],
    "menuTitle": "Contoh menu dalam rencana",
    "menu": [
      "Tumis daging sapi dengan bawang bombai",
      "Ikan dori berbalut tepung roti",
      "Ayam tikka"
    ],
    "menuNote": "Ini contoh menu yang direncanakan, bukan konfirmasi bahwa semua hidangan sudah disajikan.",
    "planTitle": "Merencanakan makanan halal untuk tim Anda?",
    "plan": "Beri tahu kami jumlah peserta, tanggal, waktu dan lokasi pengiriman, tingkat kepedasan serta kebutuhan diet. Kami dapat membantu merencanakan menu dan menyiapkan penawaran harga.",
    "scope": "Food Only menyediakan makanan tanpa peralatan prasmanan atau petugas penyajian di lokasi.",
    "cta": "Minta penawaran katering tim",
    "food": "Lihat katering Food Only",
    "menuLink": "Lihat menu nasi kotak halal",
    "note": "Identitas tim, pemain dan tempat menginap tidak diungkapkan. Kegiatan masih berlangsung; hasil akhir belum dinyatakan.",
    "photo": "Contoh makanan EED HALAL, bukan foto dari kasus ini.",
    "teaserTitle": "Studi kasus: tim sepak bola remaja Singapura",
    "teaserText": "Rencana makanan halal 14 hari, beberapa lokasi dan penyesuaian berdasarkan masukan · Per 8 Desember 2026",
    "teaserLink": "Baca studi kasus"
  },
  "ar": {
    "lang": "اللغة",
    "title": "تموين حلال لفريق كرة قدم للناشئين من سنغافورة | EED HALAL",
    "h1": "وجبات حلال لفريق كرة قدم للناشئين من سنغافورة",
    "desc": "دراسة حالة من EED HALAL في تايلاند: خطة وجبات حلال لمدة 14 يومًا لفريق ناشئين من سنغافورة، مع تعديل القائمة وفقًا للملاحظات.",
    "status": "8 ديسمبر 2026 · العمل جارٍ",
    "lead": "تخطط EED HALAL لتقديم وجبات غداء وعشاء حلال لفريق كرة قدم للناشئين من سنغافورة يزور تايلاند، وفق جدول الفريق وملاحظاته حول الطعام.",
    "facts": [
      [
        "خطة وجبات لمدة 14 يومًا",
        "خطة طعام طوال رحلة الفريق في ديسمبر 2026."
      ],
      [
        "عدة مواقع",
        "تخطيط توصيل الغداء والعشاء وفق جدول المنظم."
      ],
      [
        "تعديل القائمة وفق الملاحظات",
        "بعد طلب أطعمة أقل حرارة، يجري تعديل خطة القائمة بما يناسب أذواق المشاركين."
      ]
    ],
    "menuTitle": "أمثلة من قائمة الطعام المخططة",
    "menu": [
      "لحم بقري مقلي مع البصل",
      "سمك دوري مغطى بفتات الخبز",
      "دجاج تيكا"
    ],
    "menuNote": "هذه أمثلة من الخطة وليست تأكيدًا على تقديم جميع الأطباق بالفعل.",
    "planTitle": "هل تخطط لوجبات حلال لفريقك؟",
    "plan": "أخبرنا بعدد المشاركين والتواريخ وأوقات التوصيل ومواقعه ودرجة التوابل المفضلة والمتطلبات الغذائية. يمكننا المساعدة في إعداد القائمة وعرض سعر مناسب.",
    "scope": "تقدم خدمة Food Only الطعام فقط دون معدات البوفيه أو طاقم تقديم الطعام في الموقع.",
    "cta": "اطلب عرض سعر لوجبات الفريق",
    "food": "اطّلع على خدمة Food Only",
    "menuLink": "اطّلع على قائمة الوجبات الحلال المعبأة",
    "note": "لم تُكشف هوية الفريق أو اللاعبين أو مكان الإقامة. العمل جارٍ ولم تُعلن نتائج نهائية.",
    "photo": "صورة توضيحية لطعام EED HALAL وليست صورة من هذه الحالة.",
    "teaserTitle": "دراسة حالة: فريق كرة قدم للناشئين من سنغافورة",
    "teaserText": "خطة وجبات حلال لمدة 14 يومًا وعدة مواقع وتعديلات وفق الملاحظات · حتى 8 ديسمبر 2026",
    "teaserLink": "اقرأ دراسة الحالة"
  }
};

export function renderCaseTeaser(lang,e){
 const c=caseCopy[lang];
 return '<!-- CASE:SPORTS:START -->\n<section class="section v2-section v2-sand" data-case-study="sports-team"><div class="container"><p class="section-label">EED HALAL · CASE STUDY</p><h2>'+e(c.teaserTitle)+'</h2><p>'+e(c.teaserText)+'</p><a class="btn btn-outline" href="'+casePath(lang)+'">'+e(c.teaserLink)+'</a></div></section>\n<!-- CASE:SPORTS:END -->';
}
export function renderCaseBody(lang,e){
 const c=caseCopy[lang];
 return '<section class="v2-service-hero" data-case-status="ongoing" data-case-date="'+CASE_DATE+'"><div class="container v2-service-hero-grid"><div><p class="section-label" dir="ltr">EED HALAL · THAILAND · CASE STUDY</p><h1>'+e(c.h1)+'</h1><p class="v2-small"><time datetime="'+CASE_DATE+'">'+e(c.status)+'</time></p><p class="v2-lead">'+e(c.lead)+'</p><div class="v2-actions"><a class="btn btn-primary" href="'+quotePath(lang)+'">'+e(c.cta)+'</a><a class="btn btn-outline" href="'+foodPath(lang)+'">'+e(c.food)+'</a></div></div><figure class="v2-food-photo"><img src="/img/buffet-menu-pad.jpg" alt="'+e(c.photo)+'" width="640" height="420" fetchpriority="high"><figcaption>'+e(c.photo)+'</figcaption></figure></div></section>\n<section class="section v2-section"><div class="container v2-feature-grid">'+c.facts.map(([h,p])=>'<article><h2>'+e(h)+'</h2><p>'+e(p)+'</p></article>').join('')+'</div></section>\n<section class="section v2-section v2-sand"><div class="container"><h2>'+e(c.menuTitle)+'</h2><ul>'+c.menu.map(m=>'<li>'+e(m)+'</li>').join('')+'</ul><p>'+e(c.menuNote)+'</p><a href="'+menuPath(lang)+'">'+e(c.menuLink)+'</a></div></section>\n<section class="section v2-section"><div class="container"><h2>'+e(c.planTitle)+'</h2><p>'+e(c.plan)+'</p><p>'+e(c.scope)+'</p><div class="v2-actions"><a href="'+quotePath(lang)+'" class="btn btn-primary">'+e(c.cta)+'</a></div><p class="v2-small">'+e(c.note)+'</p></div></section>';
}
