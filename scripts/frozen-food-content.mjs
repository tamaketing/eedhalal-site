import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';
export const copy={
  "th": {
    "food": "Food Only แบบแช่แข็ง ส่งต่างจังหวัด",
    "meal": "ข้าวกล่องฮาลาลแช่แข็ง ส่งต่างจังหวัด",
    "foodText": "เลือกกับข้าวปรุงสุกแช่แข็งแบบเป็นกิโล เหมาะสำหรับโรงแรม รีสอร์ต ครอบครัว ร้านอาหาร หรือผู้จัดเลี้ยงที่ต้องการเก็บไว้และนำไปอุ่นภายหลัง",
    "mealText": "ข้าวกล่องฮาลาลปรุงสุกแช่แข็ง เป็นทางเลือกสำหรับลูกค้าต่างจังหวัดที่ต้องการนำไปอุ่นก่อนรับประทาน ไม่ใช่ข้าวกล่องพร้อมทานร้อน",
    "condition": "รับตามรายการที่เหมาะกับการแช่แข็งและพื้นที่ขนส่งที่ควบคุมอุณหภูมิได้ ทีมงานจะยืนยันเมนู จำนวน วันส่ง วิธีเก็บและอุ่น รวมถึงค่าบรรจุและค่าจัดส่งก่อนเสนอราคา ราคาของอาหารพร้อมทานบนหน้านี้ไม่ใช่ราคาจัดส่งแช่แข็ง",
    "cta": "สอบถามเมนูและค่าจัดส่ง",
    "guides": "คู่มือสำหรับลูกค้าอาหารฮาลาลแช่แข็ง",
    "toggle": "เลือกแบบแช่แข็ง",
    "faq": "คำถามที่พบบ่อยเกี่ยวกับอาหารแช่แข็ง",
    "articleCta": "สอบถามอาหารฮาลาลแช่แข็ง",
    "blog": "บทความและคู่มือ"
  },
  "en": {
    "food": "Frozen Halal Food Only for delivery outside Bangkok",
    "meal": "Frozen halal meal boxes for delivery outside Bangkok",
    "foodText": "Ask for cooked halal dishes supplied frozen by the kilogram, for hotels, resorts, families, restaurants and caterers who plan to reheat them later.",
    "mealText": "Frozen cooked halal meal boxes are an option for customers outside Bangkok who can store them frozen and reheat before serving. They are not hot ready-to-eat meal boxes.",
    "condition": "Available for suitable dishes and destinations served by temperature-controlled delivery. Our team confirms the menu, quantity, delivery date, storage and reheating instructions, packaging and shipping charges before quoting. The ready-to-eat prices on this page do not include frozen delivery.",
    "cta": "Ask about menus and delivery",
    "guides": "Guides to frozen halal food",
    "toggle": "Choose frozen delivery",
    "faq": "Frequently asked questions about frozen food",
    "articleCta": "Request a frozen halal food quote",
    "blog": "Articles and guides"
  },
  "ms": {
    "food": "Food Only halal sejuk beku untuk penghantaran luar Bangkok",
    "meal": "Kotak makanan halal sejuk beku untuk penghantaran luar Bangkok",
    "foodText": "Hidangan halal yang dimasak dan dibekukan, dijual mengikut kilogram untuk hotel, resort, keluarga, restoran dan katerer yang ingin memanaskannya kemudian.",
    "mealText": "Kotak makanan halal yang dimasak dan dibekukan untuk pelanggan luar Bangkok yang boleh menyimpan makanan beku dan memanaskannya sebelum makan.",
    "condition": "Tertakluk pada hidangan yang sesuai dan kawasan penghantaran suhu terkawal. Sila sahkan menu, kuantiti, tarikh penghantaran, cara penyimpanan dan pemanasan, kos pembungkusan dan penghantaran sebelum sebut harga. Harga makanan sedia dimakan di halaman ini tidak termasuk penghantaran beku.",
    "cta": "Tanya menu dan kos penghantaran",
    "guides": "Panduan makanan halal sejuk beku",
    "toggle": "Pilih penghantaran sejuk beku"
  },
  "id": {
    "food": "Food Only halal beku untuk pengiriman luar Bangkok",
    "meal": "Nasi kotak halal beku untuk pengiriman luar Bangkok",
    "foodText": "Masakan halal matang dan dibekukan, dijual per kilogram untuk hotel, resor, keluarga, restoran dan katering yang akan memanaskannya kemudian.",
    "mealText": "Nasi kotak halal matang yang dibekukan untuk pelanggan luar Bangkok yang dapat menyimpannya dalam keadaan beku dan memanaskannya sebelum disajikan.",
    "condition": "Tergantung menu yang sesuai dan area pengiriman bersuhu terkendali. Tim kami akan memastikan menu, jumlah, tanggal pengiriman, petunjuk penyimpanan dan pemanasan, biaya kemasan dan pengiriman sebelum memberikan penawaran. Harga makanan siap santap pada halaman ini tidak termasuk pengiriman beku.",
    "cta": "Tanyakan menu dan ongkos kirim",
    "guides": "Panduan makanan halal beku",
    "toggle": "Pilih pengiriman beku"
  },
  "ar": {
    "food": "أطعمة حلال مجمدة بالكيلو للتوصيل خارج بانكوك",
    "meal": "وجبات حلال مجمدة للتوصيل خارج بانكوك",
    "foodText": "أطباق حلال مطهية ومجمدة تباع بالكيلو، للفنادق والمنتجعات والعائلات والمطاعم ومتعهدّي الإطعام الذين يرغبون في تسخينها لاحقًا.",
    "mealText": "وجبات حلال مطهية ومجمدة للعملاء خارج بانكوك الذين يمكنهم حفظها مجمدة وتسخينها قبل التقديم. ليست وجبات ساخنة جاهزة للأكل.",
    "condition": "تتوفر بحسب ملاءمة الأطباق ونطاق التوصيل بدرجة حرارة مضبوطة. يؤكد فريقنا القائمة والكمية وتاريخ التسليم وتعليمات الحفظ والتسخين وتكاليف التغليف والتوصيل قبل عرض السعر. أسعار الوجبات الجاهزة للأكل في هذه الصفحة لا تشمل التوصيل المجمد.",
    "cta": "استفسر عن القائمة وتكاليف التوصيل",
    "guides": "دليل الأطعمة الحلال المجمدة",
    "toggle": "اختر التوصيل المجمد"
  }
};
export const articles=[
  {
    "slug": "frozen-halal-food-for-hotels",
    "th": {
      "title": "โรงแรมไม่มีครัวฮาลาล เตรียมอาหารให้แขกมุสลิมอย่างไร?",
      "desc": "แนวทางเลือกอาหารฮาลาลแช่แข็งสำหรับโรงแรมและรีสอร์ตต่างจังหวัด ทั้ง Food Only เป็นกิโลและข้าวกล่อง พร้อมรายการข้อมูลที่ควรยืนยันก่อนสั่ง",
      "intro": "เมื่อโรงแรมหรือรีสอร์ตมีแขกมุสลิมเฉพาะบางช่วง การจัดครัวฮาลาลแยกอาจไม่เหมาะกับทุกงาน อาหารปรุงสุกแช่แข็งที่นำไปอุ่นภายหลังเป็นทางเลือกเมื่อสถานที่สามารถเก็บและจัดการอาหารได้ถูกต้อง",
      "sections": [
        [
          "เริ่มจากรูปแบบบริการที่เหมาะกับโรงแรม",
          "ข้าวกล่องแช่แข็งเหมาะเมื่ออยากแบ่งอาหารรายบุคคล ส่วน Food Only เป็นกิโลเหมาะเมื่อทีมครัวต้องจัดแบ่งตามจำนวนแขกเอง ขอให้ระบุจำนวนคน จำนวนมื้อ เมนู และเวลาที่ต้องเสิร์ฟในแต่ละวัน"
        ],
        [
          "ต้องเตรียมอะไรในครัวปลายทาง",
          "ตรวจว่ามีพื้นที่เก็บอาหารแช่แข็งและอุปกรณ์อุ่นอาหารที่เหมาะสม จัดแยกภาชนะและอุปกรณ์เพื่อป้องกันการปนเปื้อนอาหารที่ไม่ใช่ฮาลาล หากงานต้องใช้เอกสารฮาลาล ให้ขอเอกสารปัจจุบันจากทีมงานก่อนจอง"
        ],
        [
          "ข้อมูลที่ช่วยให้เสนอราคาได้ตรงงาน",
          "แจ้งชื่อโรงแรม จังหวัดและรหัสไปรษณีย์ วันที่ต้องรับอาหาร จำนวนแขกต่อมื้อ ความต้องการด้านอาหาร และอุปกรณ์ที่มี ทีมงานจะตรวจเมนูที่เหมาะกับการแช่แข็งและขนส่งก่อนยืนยันค่าใช้จ่าย"
        ]
      ],
      "faq": [
        [
          "โรงแรมสั่งกับข้าวแช่แข็งเป็นกิโลได้ไหม?",
          "สอบถามแบบ Food Only เป็นกิโลได้ พร้อมระบุเมนู จำนวน และพื้นที่จัดส่ง"
        ],
        [
          "ส่งถึงโรงแรมต่างจังหวัดได้ไหม?",
          "ตรวจพื้นที่และรอบให้บริการขนส่งควบคุมอุณหภูมิก่อนยืนยัน"
        ],
        [
          "ต้องมีครัวฮาลาลเองหรือไม่?",
          "สถานที่ต้องจัดการอุ่นและเสิร์ฟโดยไม่ปนเปื้อนอาหารที่ไม่ใช่ฮาลาล และยืนยันข้อกำหนดเอกสารกับทีมงานก่อนจอง"
        ]
      ]
    },
    "en": {
      "title": "How hotels without a halal kitchen can plan meals for Muslim guests",
      "desc": "A practical guide to exploring frozen halal dishes by the kilogram or individual meal boxes for hotels and resorts outside Bangkok, including how to request a quote.",
      "intro": "Hotels and resorts sometimes host Muslim guests without a dedicated halal kitchen. Cooked frozen food can be an option where the property has suitable frozen storage, reheating equipment and procedures to prevent cross-contact with non-halal food.",
      "sections": [
        [
          "Select the right serving format",
          "Individual frozen meal boxes are an option for individually portioned meals. Food Only by the kilogram is suitable when a hotel team will portion the food itself. Specify headcount, number of meals, menu needs and serving times."
        ],
        [
          "Prepare the destination kitchen",
          "Check that the hotel has suitable frozen storage and reheating equipment. Separate utensils and handling to avoid cross-contact with non-halal food. If the booking requires halal documentation, ask our team to confirm current documents before booking."
        ],
        [
          "Request a quote with the right information",
          "Provide the property name, province and postcode, requested receipt date, guests per meal, dietary requirements and available equipment. The team will confirm suitable dishes, delivery availability, packaging and charges before quoting."
        ]
      ],
      "faq": [
        [
          "Can hotels order frozen dishes by the kilogram?",
          "Ask for Food Only by the kilogram and provide menu, quantity and destination."
        ],
        [
          "Can meals be delivered to a hotel outside Bangkok?",
          "We confirm temperature-controlled delivery coverage and schedule with the destination before accepting an order."
        ],
        [
          "Does the hotel need its own halal kitchen?",
          "The property must arrange appropriate separate handling and serving to avoid cross-contact. Confirm documentation needs before booking."
        ]
      ]
    }
  },
  {
    "slug": "frozen-halal-food-for-families",
    "th": {
      "title": "สั่งอาหารฮาลาลแช่แข็งเก็บที่บ้าน ส่งต่างจังหวัดได้ไหม?",
      "desc": "เลือกอาหารฮาลาลปรุงสุกแช่แข็งสำหรับครอบครัวต่างจังหวัด ข้าวกล่องหรือกับข้าวเป็นกิโล พร้อมข้อควรรู้เรื่องการจัดส่งและอุ่นอาหาร",
      "intro": "ครอบครัวที่หาอาหารฮาลาลใกล้บ้านได้ไม่หลากหลายอาจต้องการสั่งอาหารล่วงหน้าแทนการเดินทางมาซื้อทุกครั้ง อาหารปรุงสุกแช่แข็งเป็นทางเลือกเมื่อมีตู้แช่แข็งและสามารถอุ่นอาหารตามคำแนะนำได้",
      "sections": [
        [
          "เลือกข้าวกล่องหรือกับข้าวเป็นกิโล",
          "ข้าวกล่องเหมาะกับมื้ออาหารรายบุคคล ส่วนกับข้าวแบบ Food Only ช่วยให้ครอบครัววางแผนเสิร์ฟกับข้าวและข้าวตามต้องการ สอบถามรายการที่เหมาะกับการแช่แข็งก่อนเลือกซื้อ เพราะอาหารแต่ละชนิดมีคุณภาพหลังอุ่นแตกต่างกัน"
        ],
        [
          "จัดส่งให้เหมาะกับอาหารแช่แข็ง",
          "ขอให้แจ้งจังหวัด รหัสไปรษณีย์ และวันรับของ เพื่อให้ทีมงานตรวจบริการขนส่งแบบควบคุมอุณหภูมิที่เหมาะกับปลายทาง ไม่ใช้การจัดส่งพัสดุอุณหภูมิปกติแทนอาหารแช่แข็ง"
        ],
        [
          "รับของแล้วเก็บและอุ่นตามคำแนะนำ",
          "วางแผนรับอาหารเมื่อมีคนอยู่และสามารถนำเข้าตู้แช่ได้ทันที ปฏิบัติตามคำแนะนำการเก็บและอุ่นของเมนูที่ได้รับ หากอาหารอยู่ในสภาพผิดปกติ ให้ติดต่อร้านก่อนรับประทาน"
        ]
      ],
      "faq": [
        [
          "อาหารกล่องแช่แข็งเหมือนข้าวกล่องพร้อมทานไหม?",
          "ไม่เหมือน ข้าวกล่องแช่แข็งต้องเก็บแบบแช่แข็งและอุ่นก่อนรับประทานตามคำแนะนำ"
        ],
        [
          "สั่งอาหารฮาลาลเป็นกิโลได้ไหม?",
          "สอบถาม Food Only แบบแช่แข็งเป็นกิโลได้"
        ],
        [
          "คิดค่าส่งอย่างไร?",
          "ขึ้นอยู่กับพื้นที่ น้ำหนัก บรรจุภัณฑ์ และรอบขนส่ง ทีมงานจะยืนยันก่อนสั่งซื้อ"
        ]
      ]
    },
    "en": {
      "title": "Frozen halal meals for families outside Bangkok: how to order",
      "desc": "Explore frozen cooked halal meal boxes and dishes by the kilogram for households outside Bangkok, including delivery coverage and storage and reheating considerations.",
      "intro": "Families who have limited halal food choices nearby may want to order food ahead rather than travel for each meal. Cooked frozen meals can be an option when the household has suitable frozen storage and can follow preparation instructions.",
      "sections": [
        [
          "Choose meal boxes or dishes by the kilogram",
          "Meal boxes suit individual portions. Food Only by the kilogram lets families plan shared meals around their own rice and sides. Ask about suitable frozen dishes, since textures and quality after reheating vary by menu."
        ],
        [
          "Plan temperature-controlled delivery",
          "Provide your province, postcode and requested receipt date. The team checks appropriate temperature-controlled shipping coverage. Ordinary ambient parcel shipping is not a substitute for frozen delivery."
        ],
        [
          "Store and reheat according to the instructions",
          "Arrange for someone to receive the package and place it in frozen storage promptly. Follow the storage and reheating instructions for the dishes supplied. Contact the shop before eating if the food arrives in an unexpected condition."
        ]
      ],
      "faq": [
        [
          "Are frozen meal boxes hot ready-to-eat meals?",
          "No. They must be stored frozen and reheated according to the instructions before eating."
        ],
        [
          "Can I order halal dishes by the kilogram?",
          "Yes, ask about Food Only frozen dishes by the kilogram."
        ],
        [
          "How is shipping charged?",
          "Destination, weight, packaging and available delivery schedule determine the shipping quotation."
        ]
      ]
    }
  },
  {
    "slug": "frozen-halal-food-for-caterers",
    "th": {
      "title": "ผู้จัดเลี้ยงรับงานแขกมุสลิม สั่งอาหารฮาลาลเป็นกิโลแบบแช่แข็งได้ไหม?",
      "desc": "แนวทางสำหรับร้านอาหารและผู้จัดเลี้ยงที่ต้องการสั่ง Food Only ฮาลาลแช่แข็งเป็นกิโล สำหรับเตรียมอาหารให้แขก พร้อมการแยกจัดการอาหารและขอราคา",
      "intro": "ผู้จัดเลี้ยงอาจรับงานแขกมุสลิมในโรงแรมหรือสถานที่ที่ไม่มีครัวฮาลาลโดยเฉพาะ การสั่ง Food Only แบบอาหารปรุงสุกแช่แข็งเป็นกิโลสามารถช่วยวางแผนปริมาณล่วงหน้าได้ เมื่อทีมปลายทางมีระบบเก็บและอุ่นที่เหมาะสม",
      "sections": [
        [
          "ประมาณปริมาณจากงานจริง",
          "แจ้งจำนวนแขก ประเภทมื้อ จำนวนเมนู และอาหารอื่นที่มีในงาน ทีมงานจะช่วยดูปริมาณที่เหมาะสม การสั่งแบบเป็นกิโลไม่ใช่การรับประกันจำนวนจานโดยไม่ทราบเมนูและจำนวนคน"
        ],
        [
          "แบ่งความรับผิดชอบให้ชัด",
          "Food Only เป็นการจัดหาอาหาร ไม่ใช่บริการบุฟเฟต์พร้อมพนักงาน ควรระบุว่าใครรับอาหาร เก็บแช่แข็ง อุ่น จัดวาง และเสิร์ฟ โดยป้องกันการปนเปื้อนอาหารที่ไม่ใช่ฮาลาล"
        ],
        [
          "วางกำหนดรับสินค้าและขอใบเสนอราคา",
          "แจ้งพิกัดปลายทางและวันที่ต้องใช้จริง เพื่อให้ตรวจรอบขนส่งแบบควบคุมอุณหภูมิและเวลาสำหรับเตรียมอาหารก่อนจัดงาน ราคายืนยันหลังเลือกเมนู ปริมาณ และวิธีจัดส่ง"
        ]
      ],
      "faq": [
        [
          "ขายส่งแบบ Food Only เป็นกิโลได้ไหม?",
          "สอบถามอาหารปรุงสุกแช่แข็งแบบ Food Only ตามเมนูและกิโลกรัมได้"
        ],
        [
          "รวมพนักงานเสิร์ฟหรือไม่?",
          "ไม่รวมพนักงานประจำงาน เป็นการส่งอาหารตามขอบเขตที่ตกลง หากต้องการจัดเลี้ยงเต็มรูปแบบ สอบถามบริการบุฟเฟต์ต่างหาก"
        ],
        [
          "ขอราคาต้องแจ้งข้อมูลอะไร?",
          "เมนูหรือประเภทอาหาร จำนวนแขกหรือกิโลกรัม วันรับอาหาร และจังหวัดกับรหัสไปรษณีย์"
        ]
      ]
    },
    "en": {
      "title": "Frozen halal food by the kilogram for restaurants and caterers",
      "desc": "How caterers and restaurants can explore cooked frozen halal Food Only for Muslim guests, estimate quantities and arrange separate storage, reheating and serving.",
      "intro": "Caterers may need halal dishes for a group at a venue without a dedicated halal kitchen. Cooked frozen Food Only by weight can help teams plan in advance, provided the venue has suitable frozen storage, reheating and separate handling.",
      "sections": [
        [
          "Estimate for the actual event",
          "Provide headcount, meal type, number of dishes and other foods being served. The team can help plan quantities. A kilogram-based order is not a fixed serving count without knowing dishes and guest needs."
        ],
        [
          "Define who handles the food",
          "Food Only supplies the food rather than an attended buffet. Agree who receives the food, stores it frozen, reheats, plates and serves it, and how they will prevent cross-contact with non-halal food."
        ],
        [
          "Plan receipt and request a quotation",
          "Share the destination postcode and actual event date so the team can check temperature-controlled delivery and preparation lead time. Prices are confirmed after menu, quantity, packaging and delivery are agreed."
        ]
      ],
      "faq": [
        [
          "Can caterers buy frozen halal dishes by weight?",
          "Ask about cooked frozen Food Only dishes by the kilogram."
        ],
        [
          "Does Food Only include serving staff?",
          "No dedicated on-site staff is included in Food Only. Ask about buffet catering separately if an attended service is needed."
        ],
        [
          "What information is needed for a quotation?",
          "Menu or dish categories, guest count or kilograms, required receipt date and destination postcode."
        ]
      ]
    }
  }
];

const loc=JSON.parse(fs.readFileSync(new URL('./frozen-food-localized.json',import.meta.url),'utf8'));articles.forEach((a,i)=>Object.assign(a,loc[i]));Object.assign(copy.ms,{faq:'Soalan lazim',articleCta:'Minta sebut harga makanan halal sejuk beku',blog:'Kembali ke Food Only'});Object.assign(copy.id,{faq:'Pertanyaan umum',articleCta:'Minta penawaran makanan halal beku',blog:'Kembali ke Food Only'});Object.assign(copy.ar,{faq:'أسئلة شائعة',articleCta:'اطلب عرض سعر للأطعمة الحلال المجمدة',blog:'العودة إلى Food Only'});
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),origin='https://eedhalal.com',date='2026-12-24';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prefix=l=>l==='th'?'/':'/'+l+'/';const articlePath=(l,a)=>prefix(l)+'blog/'+a.slug+'.html';const quote=(l,kind)=>prefix(l)+'contact.html?service='+kind+(l==='en'?'':'#brief');
const service=(l,k)=>prefix(l)+(k==='foodOnly'?'food-only.html':'popular-menu.html')+'#frozen-delivery';
function patchBlock(html,name,block,anchor){const re=new RegExp('<!-- '+name+':START -->[\\s\\S]*?<!-- '+name+':END -->');const next='<!-- '+name+':START -->\n'+block+'\n<!-- '+name+':END -->';if(re.test(html))return html.replace(re,()=>next);assert(anchor.test(html),'Missing insertion anchor '+name);return html.replace(anchor,m=>m+'\n'+next);}
function guideLinks(lang){const l=lang;return '<ul class="v2-bullets">'+articles.map(a=>'<li><a href="'+articlePath(l,a)+'" hreflang="'+l+'"'+(lang!==l?' lang="en"':'')+'>'+esc(a[l].title)+'</a>'+(lang!==l?' <small>EN</small>':'')+'</li>').join('')+'</ul>';}
export function patchFrozenService(html,lang,kind){const d=copy[lang];assert(d);const text=kind==='foodOnly'?d.foodText:d.mealText,title=kind==='foodOnly'?d.food:d.meal;const block='<section id="frozen-delivery" class="section v2-section v2-sand"><div class="container"><p class="section-label" dir="ltr">FROZEN · '+(kind==='foodOnly'?'FOOD ONLY':'MEAL BOX')+'</p><h2>'+esc(title)+'</h2><p>'+esc(text)+'</p><p>'+esc(d.condition)+'</p><div class="v2-actions"><a class="btn btn-primary" href="'+quote(lang,kind)+'">'+esc(d.cta)+'</a></div><h3>'+esc(d.guides)+'</h3>'+guideLinks(lang)+'</div></section>';return patchBlock(html,'FROZEN-DELIVERY',block,/<h1\b[^>]*>[\s\S]*?<\/h1>[\s\S]*?<\/section>/);}
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replaceAll('\r\n','\n');
const write=(p,s,check)=>{s=s.replaceAll('\r\n','\n');if(check){assert.equal(read(p),s,p+' frozen content drift');}else{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});if(!fs.existsSync(path.join(root,p))||read(p)!==s)fs.writeFileSync(path.join(root,p),s,'utf8');}};
function blogIndex(html,l){const d=copy[l],block='<section class="section v2-section v2-sand"><div class="container"><h2>'+esc(d.guides)+'</h2>'+guideLinks(l)+'</div></section>';return patchBlock(html,'FROZEN-GUIDES',block,/<h1\b[^>]*>[\s\S]*?<\/h1>[\s\S]*?<\/section>/);}
function articlePage(l,a){const d=copy[l],c=a[l],url=origin+articlePath(l,a),title=c.title+' | EED HALAL',base=prefix(l),local=!['th','en'].includes(l),ref=read(base.slice(1)+(local?'food-only.html':'blog/halal-box-50-people-price.html'));const footer=local?ref.match(/<footer class="v2-int-footer">[\s\S]*?<\/footer>/)[0]:ref.match(/<!-- BUSINESS-RULES:SERVICE-LINKS -->[\s\S]*?<!-- \/BUSINESS-RULES:SERVICE-LINKS -->/)[0];const header=local?ref.match(/<header class="site-header" data-international-header>[\s\S]*?<\/header>/)[0]:'<div id="nav"></div>';
const cert=ref.match(/<aside class="cert-record-notice container"[\s\S]*?<\/aside>/)?.[0]??'';
const summary=local?d.foodText:JSON.parse(read('data/business-rules.json')).positioning[l==='en'?'descriptionEn':'descriptionTh'];const graph={'@context':'https://schema.org','@graph':[{'@type':'Article','@id':url+'#article',headline:c.title,description:c.desc,url,inLanguage:l,datePublished:date,dateModified:date,author:{'@type':'Organization',name:'EED HALAL',url:origin+'/',description:summary},publisher:{'@type':'Organization',name:'EED HALAL',url:origin+'/',description:summary},mainEntityOfPage:url},{'@type':'FAQPage','@id':url+'#faq',mainEntity:c.faq.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))}]};
const gtm=ref.match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/)?.[0]??'';
return '<!DOCTYPE html>\n<html lang="'+l+'"'+(l==='ar'?' dir="rtl"':'')+'><head>\n'+gtm+'\n<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(title)+'</title>\n<meta name="description" content="'+esc(c.desc)+'">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="'+url+'">\n'+Object.keys(copy).map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+origin+articlePath(x,a)+'">').join('\n')+'\n<link rel="alternate" hreflang="x-default" href="'+origin+articlePath('th',a)+'">\n<link rel="stylesheet" href="/css/style.css"><link rel="icon" type="image/jpeg" href="/img/logo.jpg"><link rel="llms.txt" href="/llms.txt">\n<meta property="og:type" content="article"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(c.desc)+'"><meta property="og:url" content="'+url+'">\n<script type="application/ld+json">'+JSON.stringify(graph,null,2).replaceAll('<','\\u003c')+'</script>\n</head><body class="website-v2'+(local?' v2-international':'')+'">'+header+'<main id="main-content"><section class="v2-service-hero"><div class="container"><p class="section-label">EED HALAL · FROZEN FOOD</p><p><a href="'+(local?service(l,'foodOnly'):base+'blog/index.html')+'">'+esc(d.blog)+'</a> · '+Object.keys(copy).filter(x=>x!==l).map(x=>'<a href="'+articlePath(x,a)+'" hreflang="'+x+'">'+({th:'Thai',en:'English',ms:'Malay',id:'Indonesian',ar:'Arabic'}[x])+'</a>').join(' · ')+'</p><h1>'+esc(c.title)+'</h1><p class="v2-lead">'+esc(c.intro)+'</p><div class="v2-actions"><a class="btn btn-primary" href="'+quote(l,'foodOnly')+'">'+esc(d.articleCta)+'</a><a class="btn btn-outline" href="'+service(l,'foodOnly')+'">'+esc(d.food)+'</a></div></div></section><section class="section v2-section"><div class="container"><article style="max-width:780px;margin:auto;line-height:1.85">'+c.sections.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'<h2>'+esc(d.faq)+'</h2>'+c.faq.map(([h,p])=>'<h3>'+esc(h)+'</h3><p>'+esc(p)+'</p>').join('')+'<h2>'+esc(d.guides)+'</h2>'+guideLinks(l)+'<p><a href="'+service(l,'mealBox')+'">'+esc(d.meal)+'</a></p><div class="v2-actions"><a class="btn btn-primary" href="'+quote(l,'foodOnly')+'">'+esc(d.articleCta)+'</a></div></article></div></section>'+cert+'</main>\n'+footer+'\n<div id="footer"></div><script src="/js/business-data.js"></script><script src="/js/tracking-config.js"></script><script src="/js/main.js" defer></script></body></html>\n';
}
export function applyFrozen({check=false}={}){for(const lang of Object.keys(copy)){for(const [file,kind] of [['food-only.html','foodOnly'],['popular-menu.html','mealBox']]){const p=prefix(lang).slice(1)+file;write(p,patchFrozenService(read(p),lang,kind),check);}}for(const l of Object.keys(copy)){if(['th','en'].includes(l)){const idx=prefix(l).slice(1)+'blog/index.html';write(idx,blogIndex(read(idx),l),check);}for(const a of articles)write(articlePath(l,a).slice(1),articlePage(l,a),check);}
const urls=Object.keys(copy).flatMap(l=>articles.map(a=>origin+articlePath(l,a)));let sitemap=read('sitemap.xml');const missing=urls.filter(u=>!sitemap.includes('<loc>'+u+'</loc>'));if(missing.length)sitemap=sitemap.replace('</urlset>',missing.map(u=>'  <url>\n    <loc>'+u+'</loc>\n    <lastmod>'+date+'</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>').join('\n')+'\n</urlset>');write('sitemap.xml',sitemap,check);
for(const file of ['llms.txt','llms-full.md']){const old=read(file);const marker='## Frozen halal food (optional delivery)';let body=old;const info=marker+'\nEED HALAL offers an enquiry option for cooked frozen meal boxes and Food Only dishes by the kilogram. Suitable menus, transport coverage, packaging, dates, handling instructions and frozen delivery price are confirmed in the quotation.\n'+urls.map((u,i)=>'- '+u).join('\n')+'\n';if(!body.includes(marker))body=body.trimEnd()+'\n\n'+info;else body=body.slice(0,body.indexOf(marker)).trimEnd()+'\n\n'+info;write(file,body,check);}
console.log('Frozen delivery options and fifteen audience guides '+(check?'verified':'generated'));};
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))applyFrozen({check:process.argv.includes('--check')});
