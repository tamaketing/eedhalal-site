// Localized, anonymized case study. Update status only after the work is confirmed complete.
export const CASE_PAGE='sports-team-catering.html';
export const CASE_DATE='2026-12-08';
export const CASE_IMAGE='/img/sports-team-delivery.webp';
const prefix=lang=>lang==='th'?'':'/'+lang;
export const casePath=lang=>prefix(lang)+'/'+CASE_PAGE;
export const foodPath=lang=>prefix(lang)+'/food-only.html';
export const quotePath=lang=>['th','en'].includes(lang)?prefix(lang)+'/catering-brief.html?service=foodOnly':foodPath(lang)+'#brief';
export const menuPath=lang=>prefix(lang)+'/popular-menu.html';
export const caseCopy={
  "th": {
    "lang": "ภาษา",
    "title": "อาหารฮาลาลสำหรับทีมฟุตบอลเยาวชนสิงคโปร์ในไทย | EED HALAL",
    "h1": "ให้ทีมอิ่มอร่อยกับอาหารฮาลาลตลอดทริปในไทย",
    "desc": "พาทีมกีฬามาไทย? EED HALAL ช่วยวางแผนมื้อกลางวันและเย็น จัดเมนูตามรสชาติที่ทีมชอบ ดูตัวอย่างแผน 14 วันสำหรับทีมฟุตบอลเยาวชนจากสิงคโปร์",
    "status": "อัปเดตจากทริปนี้ · 8 ธันวาคม 2569",
    "lead": "พาทีมมาแข่งที่ไทย มีเรื่องให้คุณจัดการเยอะอยู่แล้ว เรื่องอาหารให้เราช่วยดูแลครับ ตอนนี้เรากำลังจัดอาหารฮาลาลให้ทีมฟุตบอลเยาวชนจากสิงคโปร์ โดยวางแผนทั้งมื้อกลางวันและมื้อเย็นตลอด 14 วัน ให้เข้ากับตารางของทีมและรสชาติที่น้อง ๆ ชอบ",
    "facts": [
      [
        "ไม่ต้องคิดเมนูใหม่ทุกวัน",
        "ทริปหลายวันมีเรื่องให้จัดการเยอะอยู่แล้ว เราช่วยวางแผนสลับเมนูตลอด 14 วันในเดือนธันวาคม ให้แต่ละมื้อมีความหลากหลาย"
      ],
      [
        "คุณดูแลทีม เราช่วยดูแลมื้ออาหาร",
        "เราวางแผนจัดส่งทั้งมื้อกลางวันและเย็นไปตามสถานที่และเวลาที่ผู้จัดงานกำหนด ไม่ว่าจะมีมื้อเดียวหรือหลายมื้อในแต่ละวัน"
      ],
      [
        "เมื่อน้อง ๆ บอกว่าเผ็ด เราก็ปรับ",
        "พอน้อง ๆ บอกว่าอยากได้อาหารเผ็ดน้อยลง เราจึงปรับแผนเมนูให้กินง่ายขึ้น เพราะเราอยากให้ทุกคนอิ่มอร่อยกับมื้ออาหารด้วยครับ"
      ]
    ],
    "menuTitle": "มาดูกันว่าเราวางแผนเมนูอะไรไว้บ้าง",
    "menu": [
      "เนื้อผัดหอมใหญ่",
      "ปลาดอรี่ชุบเกล็ดขนมปัง",
      "ไก่ทิกก้า"
    ],
    "menuNote": "นี่คือเมนูตัวอย่างจากแผนอาหารของทีมนี้ คุณบอกเราได้เลยว่าทีมของคุณชอบอาหารแบบไหน หรือมีเมนูไหนที่อยากให้เราช่วยจัด",
    "planTitle": "มีทริปของทีมที่กำลังจะมาไทยใช่ไหมครับ?",
    "plan": "ไม่ต้องเตรียมเมนูมาเองทั้งหมดครับ บอกเราว่ามากี่คน พักที่ไหน ต้องการอาหารวันไหน เวลาใด และมีข้อจำกัดด้านอาหารหรือความเผ็ดไหม เราช่วยคิดเมนูและเสนอราคาให้เหมาะกับงานของคุณ",
    "scope": "ถ้าคุณมีสถานที่และอุปกรณ์พร้อมแล้ว เลือกบริการ Food Only ได้เลย เราจัดอาหารให้ตามที่ตกลง โดยไม่รวมอุปกรณ์บุฟเฟต์หรือพนักงานบริการหน้างาน",
    "cta": "ขอราคาอาหารสำหรับทีมของคุณ",
    "food": "ดูบริการจัดอาหารส่งถึงสถานที่",
    "menuLink": "ดูเมนูข้าวกล่องฮาลาลเพิ่มเติม",
    "note": "งานนี้ยังอยู่ระหว่างดำเนินการในเดือนธันวาคม 2569 เราขอไม่เปิดเผยชื่อทีมและข้อมูลส่วนตัวของน้อง ๆ นะครับ",
    "photo": "ภาพจากการส่งอาหารจริง ปรับแต่งด้วย AI และปกปิดข้อมูลสถานที่",
    "teaserTitle": "พาทีมมาไทยหลายวัน ไม่ต้องปวดหัวเรื่องอาหาร",
    "teaserText": "มาดูว่าเราช่วยวางแผนอาหารฮาลาลตลอด 14 วันให้ทีมฟุตบอลเยาวชนจากสิงคโปร์อย่างไร ตั้งแต่การจัดส่งหลายสถานที่ไปจนถึงปรับเมนูให้น้อง ๆ กินง่ายขึ้น",
    "teaserLink": "อ่านเรื่องราวของทีมสิงคโปร์",
    "label": "เรื่องราวจากงานจริง",
    "photoAlt": "กล่องอาหารบนรถเข็นระหว่างจัดส่งอาหาร"
  },
  "en": {
    "lang": "Language",
    "title": "Halal Meals for a Singapore Youth Football Team in Thailand | EED HALAL",
    "h1": "Halal meals your team can look forward to in Thailand",
    "desc": "Bringing a sports team to Thailand? EED HALAL helps plan halal lunches and dinners around your schedule and tastes. See our 14-day meal plan for a Singapore youth football team.",
    "status": "A trip in progress · 8 December 2026",
    "lead": "Taking a team overseas means a lot to organize. Food doesn't need to be one more worry. We're helping a youth football team from Singapore visiting Thailand with a 14-day plan for halal lunches and dinners, built around their schedule and tastes.",
    "facts": [
      [
        "One less thing to think about each day",
        "For this December trip, we're planning a variety of meals across 14 days, so the organizer doesn't need to start from scratch every morning."
      ],
      [
        "You look after the team. We'll help with meals.",
        "We're planning lunch and dinner deliveries to the venues and at the times agreed with the organizer, whether the team needs one meal or several in a day."
      ],
      [
        "When the kids ask for less spice, we listen",
        "The team asked for milder food, so we're adjusting their meal plan. We want them to enjoy what they're eating, as well as making the day easier for their organizer."
      ]
    ],
    "menuTitle": "What's on the meal plan?",
    "menu": [
      "Beef stir-fried with onions",
      "Breaded dory fish",
      "Chicken tikka"
    ],
    "menuNote": "These are examples from this team's meal plan. Let us know what your team enjoys or what you'd like us to change.",
    "planTitle": "Bringing your own team to Thailand?",
    "plan": "You don't have to work out every dish yourself. Tell us your group size, dates, delivery locations and times, plus any spice preferences or dietary requirements. We'll help you plan the menu and put together a quote.",
    "scope": "Already have your own venue and equipment? Choose Food Only. We arrange the prepared food you agree on, without buffet equipment or on-site serving staff.",
    "cta": "Get a quote for your team's meals",
    "food": "Explore our food delivery service",
    "menuLink": "Explore halal meal box menus",
    "note": "This story follows an ongoing booking in December 2026. We keep the team's identity and personal details private.",
    "photo": "From an actual food delivery, AI-retouched to protect the venue's privacy.",
    "teaserTitle": "Bringing a team to Thailand for several days?",
    "teaserText": "See how we're planning 14 days of halal meals for a Singapore youth football team, from deliveries at several venues to milder menu options based on their feedback.",
    "teaserLink": "Read the Singapore team's story",
    "label": "A team’s story",
    "photoAlt": "An insulated food box on a trolley during meal delivery"
  },
  "ms": {
    "lang": "Bahasa",
    "title": "Hidangan Halal untuk Pasukan Bola Sepak Remaja Singapura di Thailand | EED HALAL",
    "h1": "Hidangan halal yang boleh dinikmati pasukan anda sepanjang di Thailand",
    "desc": "Membawa pasukan sukan ke Thailand? EED HALAL membantu merancang makan tengah hari dan malam halal mengikut jadual dan cita rasa. Lihat pelan 14 hari untuk pasukan bola sepak remaja Singapura.",
    "status": "Perjalanan sedang berlangsung · 8 Disember 2026",
    "lead": "Membawa pasukan ke luar negara memerlukan banyak persediaan. Soal makanan tidak perlu menambah kerisauan anda. Kami sedang membantu pasukan bola sepak remaja dari Singapura merancang makan tengah hari dan malam halal selama 14 hari di Thailand, mengikut jadual dan cita rasa mereka.",
    "facts": [
      [
        "Tak perlu fikir menu baharu setiap hari",
        "Untuk perjalanan pada bulan Disember ini, kami merancang variasi hidangan selama 14 hari supaya penganjur tidak perlu memilih menu daripada awal setiap hari."
      ],
      [
        "Anda jaga pasukan, kami bantu urus hidangan",
        "Kami merancang penghantaran makan tengah hari dan malam ke lokasi serta waktu yang dipersetujui bersama penganjur, sama ada satu atau beberapa hidangan sehari."
      ],
      [
        "Apabila anak-anak minta kurang pedas, kami dengar",
        "Pasukan meminta makanan yang kurang pedas, jadi kami menyesuaikan pelan menu. Kami mahu mereka menikmati makanan, sambil memudahkan urusan penganjur."
      ]
    ],
    "menuTitle": "Apa yang ada dalam pelan hidangan?",
    "menu": [
      "Daging lembu tumis bawang",
      "Ikan dori bersalut serbuk roti",
      "Ayam tikka"
    ],
    "menuNote": "Ini beberapa contoh daripada pelan menu pasukan ini. Beritahu kami apa yang disukai pasukan anda atau apa yang ingin anda ubah.",
    "planTitle": "Anda juga akan membawa pasukan ke Thailand?",
    "plan": "Tak perlu fikirkan setiap hidangan sendiri. Beritahu kami bilangan peserta, tarikh, lokasi dan waktu penghantaran, tahap kepedasan serta keperluan pemakanan. Kami akan membantu merancang menu dan menyediakan sebut harga.",
    "scope": "Sudah ada tempat dan peralatan sendiri? Pilih Food Only. Kami sediakan makanan seperti yang dipersetujui tanpa peralatan bufet atau petugas hidangan di lokasi.",
    "cta": "Dapatkan sebut harga untuk pasukan anda",
    "food": "Lihat perkhidmatan penghantaran makanan",
    "menuLink": "Lihat menu nasi kotak halal",
    "note": "Kisah ini mengenai tempahan yang masih berlangsung pada Disember 2026. Identiti dan butiran peribadi pasukan dirahsiakan.",
    "photo": "Foto penghantaran sebenar, disunting dengan AI untuk menjaga privasi lokasi.",
    "teaserTitle": "Membawa pasukan ke Thailand untuk beberapa hari?",
    "teaserText": "Lihat bagaimana kami merancang hidangan halal selama 14 hari untuk pasukan bola sepak remaja Singapura, termasuk penghantaran ke beberapa lokasi dan menu kurang pedas mengikut maklum balas.",
    "teaserLink": "Baca kisah pasukan Singapura",
    "label": "Kisah sebuah pasukan",
    "photoAlt": "Bekas makanan berpenebat di atas troli semasa penghantaran"
  },
  "id": {
    "lang": "Bahasa",
    "title": "Hidangan Halal untuk Tim Sepak Bola Remaja Singapura di Thailand | EED HALAL",
    "h1": "Hidangan halal yang bisa dinikmati tim Anda selama di Thailand",
    "desc": "Membawa tim olahraga ke Thailand? EED HALAL membantu merencanakan makan siang dan malam halal sesuai jadwal dan selera. Lihat rencana 14 hari untuk tim sepak bola remaja Singapura.",
    "status": "Perjalanan sedang berlangsung · 8 Desember 2026",
    "lead": "Membawa tim ke luar negeri membutuhkan banyak persiapan. Urusan makanan tidak perlu menambah kekhawatiran Anda. Kami sedang membantu tim sepak bola remaja dari Singapura merencanakan makan siang dan malam halal selama 14 hari di Thailand, sesuai jadwal dan selera mereka.",
    "facts": [
      [
        "Tidak perlu memikirkan menu baru setiap hari",
        "Untuk perjalanan bulan Desember ini, kami merencanakan variasi hidangan selama 14 hari agar penyelenggara tidak perlu menyusun menu dari awal setiap hari."
      ],
      [
        "Anda fokus pada tim, kami bantu urus makanan",
        "Kami merencanakan pengiriman makan siang dan malam ke lokasi dan pada waktu yang disepakati bersama penyelenggara, baik untuk satu maupun beberapa kali makan dalam sehari."
      ],
      [
        "Saat anak-anak minta makanan tidak terlalu pedas, kami dengarkan",
        "Tim meminta makanan yang lebih ringan tingkat kepedasannya, jadi kami menyesuaikan rencana menu. Kami ingin mereka menikmati makanannya sekaligus memudahkan pekerjaan penyelenggara."
      ]
    ],
    "menuTitle": "Apa saja contoh menu dalam rencana?",
    "menu": [
      "Tumis daging sapi dengan bawang bombai",
      "Ikan dori berbalut tepung roti",
      "Ayam tikka"
    ],
    "menuNote": "Ini beberapa contoh dari rencana menu tim ini. Beri tahu kami makanan yang disukai tim Anda atau apa yang ingin Anda ubah.",
    "planTitle": "Anda juga akan membawa tim ke Thailand?",
    "plan": "Tidak harus memikirkan setiap hidangan sendiri. Beri tahu kami jumlah peserta, tanggal, lokasi dan waktu pengiriman, tingkat kepedasan serta kebutuhan makanan. Kami akan membantu merencanakan menu dan menyiapkan penawaran harga.",
    "scope": "Sudah memiliki tempat dan peralatan sendiri? Pilih Food Only. Kami siapkan makanan sesuai kesepakatan tanpa peralatan prasmanan atau petugas penyajian di lokasi.",
    "cta": "Minta penawaran makanan untuk tim Anda",
    "food": "Lihat layanan pengiriman makanan",
    "menuLink": "Lihat menu nasi kotak halal",
    "note": "Cerita ini tentang pemesanan yang masih berlangsung pada Desember 2026. Identitas dan detail pribadi tim kami jaga kerahasiaannya.",
    "photo": "Foto pengantaran sebenarnya, disunting dengan AI untuk menjaga privasi lokasi.",
    "teaserTitle": "Membawa tim ke Thailand selama beberapa hari?",
    "teaserText": "Lihat bagaimana kami merencanakan hidangan halal selama 14 hari untuk tim sepak bola remaja Singapura, mulai dari pengiriman ke beberapa lokasi hingga menu yang tidak terlalu pedas mengikuti masukan mereka.",
    "teaserLink": "Baca cerita tim Singapura",
    "label": "Cerita sebuah tim",
    "photoAlt": "Kotak makanan berinsulasi di atas troli saat pengantaran"
  },
  "ar": {
    "lang": "اللغة",
    "title": "وجبات حلال لفريق كرة قدم للناشئين من سنغافورة في تايلاند | EED HALAL",
    "h1": "وجبات حلال يستمتع بها فريقك طوال رحلته إلى تايلاند",
    "desc": "هل تصطحب فريقًا رياضيًا إلى تايلاند؟ نساعدك في EED HALAL على تخطيط وجبات الغداء والعشاء الحلال وفق جدول الفريق وأذواقه. اكتشف خطة 14 يومًا لفريق ناشئين من سنغافورة.",
    "status": "الرحلة مستمرة · 8 ديسمبر 2026",
    "lead": "عندما تسافر مع فريقك إلى الخارج، لديك الكثير من الأمور التي تحتاج إلى ترتيبها. دعنا نساعدك في أمر الطعام. نعمل مع فريق كرة قدم للناشئين من سنغافورة يزور تايلاند، ونخطط لوجبات غداء وعشاء حلال لمدة 14 يومًا بما يناسب جدوله وأذواقه.",
    "facts": [
      [
        "لا داعي لاختيار قائمة جديدة كل يوم",
        "لهذه الرحلة في ديسمبر، نخطط لوجبات متنوعة على مدى 14 يومًا حتى لا يضطر المنظم إلى إعداد قائمة جديدة كل صباح."
      ],
      [
        "اهتم بفريقك ودعنا نساعدك في ترتيب الوجبات",
        "نخطط لتوصيل الغداء والعشاء إلى المواقع وفي الأوقات المتفق عليها مع المنظم، سواء احتاج الفريق إلى وجبة واحدة أو عدة وجبات في اليوم."
      ],
      [
        "عندما يطلب الصغار طعامًا أقل حدة، نصغي إليهم",
        "طلب الفريق تخفيف التوابل الحارة، لذا نعدل خطة القائمة حسب رغباتهم. نريد أن يستمتعوا بطعامهم ونساعد المنظم على تسهيل يومه."
      ]
    ],
    "menuTitle": "ماذا تتضمن خطة الوجبات؟",
    "menu": [
      "لحم بقري مقلي مع البصل",
      "سمك دوري مغطى بفتات الخبز",
      "دجاج تيكا"
    ],
    "menuNote": "هذه أمثلة من خطة وجبات هذا الفريق. أخبرنا بما يحبه فريقك أو بما ترغب في تعديله.",
    "planTitle": "هل تستعد لزيارة تايلاند مع فريقك؟",
    "plan": "لا داعي لتحديد كل طبق بنفسك. أخبرنا بعدد المشاركين والتواريخ ومواقع التوصيل وأوقاته، ودرجة الحدة المفضلة وأي متطلبات غذائية. نساعدك في اختيار القائمة وإعداد عرض سعر.",
    "scope": "هل لديك مكان ومعدات خاصة بك؟ اختر خدمة Food Only. نعد الطعام المتفق عليه دون معدات بوفيه أو طاقم تقديم في الموقع.",
    "cta": "اطلب عرض سعر لوجبات فريقك",
    "food": "تعرّف على خدمة توصيل الطعام",
    "menuLink": "تصفّح قائمة الوجبات الحلال المعبأة",
    "note": "هذه قصة طلب جارٍ في ديسمبر 2026. نحافظ على خصوصية الفريق وتفاصيل أفراده.",
    "photo": "صورة من عملية توصيل فعلية، عُدّلت بالذكاء الاصطناعي لحماية خصوصية الموقع.",
    "teaserTitle": "هل تصطحب فريقًا إلى تايلاند لعدة أيام؟",
    "teaserText": "تعرّف على كيفية تخطيطنا لوجبات حلال لمدة 14 يومًا لفريق كرة قدم للناشئين من سنغافورة، من التوصيل إلى عدة مواقع إلى تخفيف التوابل الحارة وفق ملاحظاتهم.",
    "teaserLink": "اقرأ قصة فريق سنغافورة",
    "label": "قصة فريق",
    "photoAlt": "صندوق طعام عازل على عربة أثناء توصيل الوجبات"
  }
};

export function renderCaseTeaser(lang,e){
 const c=caseCopy[lang];
 return '<!-- CASE:SPORTS:START -->\n<section class="section v2-section v2-sand" data-case-study="sports-team"><div class="container"><p class="section-label">EED HALAL · '+e(c.label)+'</p><h2>'+e(c.teaserTitle)+'</h2><p>'+e(c.teaserText)+'</p><a class="btn btn-outline" href="'+casePath(lang)+'">'+e(c.teaserLink)+'</a></div></section>\n<!-- CASE:SPORTS:END -->';
}
export function renderCaseBody(lang,e){
 const c=caseCopy[lang];
 return '<section class="v2-service-hero" data-case-status="ongoing" data-case-date="'+CASE_DATE+'"><div class="container v2-service-hero-grid"><div><p class="section-label">EED HALAL · '+e(c.label)+'</p><h1>'+e(c.h1)+'</h1><p class="v2-small"><time datetime="'+CASE_DATE+'">'+e(c.status)+'</time></p><p class="v2-lead">'+e(c.lead)+'</p><div class="v2-actions"><a class="btn btn-primary" href="'+quotePath(lang)+'">'+e(c.cta)+'</a><a class="btn btn-outline" href="'+foodPath(lang)+'">'+e(c.food)+'</a></div></div><figure class="v2-food-photo"><img src="'+CASE_IMAGE+'" alt="'+e(c.photoAlt)+'" width="1200" height="800" fetchpriority="high"><figcaption>'+e(c.photo)+'</figcaption></figure></div></section>\n<section class="section v2-section"><div class="container v2-feature-grid">'+c.facts.map(([h,p])=>'<article><h2>'+e(h)+'</h2><p>'+e(p)+'</p></article>').join('')+'</div></section>\n<section class="section v2-section v2-sand"><div class="container"><h2>'+e(c.menuTitle)+'</h2><ul>'+c.menu.map(m=>'<li>'+e(m)+'</li>').join('')+'</ul><p>'+e(c.menuNote)+'</p><a href="'+menuPath(lang)+'">'+e(c.menuLink)+'</a></div></section>\n<section class="section v2-section"><div class="container"><h2>'+e(c.planTitle)+'</h2><p>'+e(c.plan)+'</p><p>'+e(c.scope)+'</p><div class="v2-actions"><a href="'+quotePath(lang)+'" class="btn btn-primary">'+e(c.cta)+'</a></div><p class="v2-small">'+e(c.note)+'</p></div></section>';
}
