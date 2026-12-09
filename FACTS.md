# EED HALAL — แผนที่ข้อมูลและจุดซิงก์

หน้าที่ของไฟล์นี้คือบอกว่า “ข้อมูลอยู่ที่ไหน และต้องซิงก์อะไร” ไม่เก็บสำเนาตัวเลขธุรกิจหรือชุดคำสั่งเผยแพร่

## อ่านไฟล์ไหนสำหรับงานอะไร

| งาน | เอกสารหลัก |
|---|---|
| กฎการแก้โปรเจกต์ การเขียนข้อความ และการรักษาเนื้อหา/SEO | [AGENTS.md](AGENTS.md) |
| เตรียมไฟล์ สร้างเนื้อหา ตรวจ และขึ้นเว็บ | [DEPLOY.md](DEPLOY.md) |
| เปิดเครื่องมือแอดมิน สำรอง กู้คืน และย้ายเครื่อง | [คู่มือแอดมิน](tools/admin/README.md) |
| ข้อมูลสาธารณะสำหรับ AI อ้างอิงเว็บไซต์ | [llms.txt](llms.txt) และ [llms-full.md](llms-full.md) |
| โครงสร้างองค์กร AI ตำแหน่ง สิทธิ์ และแผนการทำงาน | [agent-org-v2-plan.md](docs/agent-org-v2-plan.md) |
| รูปแบบมอบงานระหว่างตำแหน่ง และรูปแบบผลลัพธ์มาตรฐาน | [agent-handoff.md](docs/agent-handoff.md) |
| KPI รายตำแหน่งและเกณฑ์คะแนน lead | [agent-kpi.md](docs/agent-kpi.md) |

## ต้นทางข้อมูล

| ข้อมูล | ต้นทางที่ต้องแก้ |
|---|---|
| Food Only: selling-rate model, cooking/protein charges, example formulas, pricing basis and inclusions | `data/business-rules.json` → `services.foodOnly.rates`; localized labels in `scripts/food-only-pricing.mjs` |
| Halal document identity, issuer, standards body and status | `data/business-rules.json` → `business.halalCertificate*`, `business.halalStandardsBody*` |
| ตัวตน ที่อยู่ ติดต่อ เวลาทำการ และเลขรับรองฮาลาล | [data/business-rules.json](data/business-rules.json) → `business`, `urls` |
| กฎบริการ ขั้นต่ำ เอกสาร VAT ระยะเวลาสั่ง การชำระเงิน และเวลาปิดรับ | `data/business-rules.json` → `services`, `documents`, `leadTimes`, `paymentTerms`, `cutoff` |
| นโยบายค่าส่งและพื้นที่บริการ | `data/business-rules.json` → `delivery` |
| ชื่อระดับ จุดขาย รูปแบบกล่อง ตัวเลือกอาหารเมนูที่ 2 และสถานะระดับ | `data/business-rules.json` → `services.mealBox.tiers[]` |
| ชื่อเมนู รูป ระดับ ราคาขาย ขั้นต่ำรายเมนู ลำดับ และสถานะ | `menu-central.json` ในโฟลเดอร์ข้อมูลแอดมิน แก้ผ่านหน้า “จัดการเมนู” |
| ชื่อและรายละเอียดอาหารเมนูที่ 2 | ฐานเมนูกลาง → `sideItems[]`; ระดับสินค้าอ้างด้วย ID ใน `sideChoices` |
| ราคาเริ่มต้นของระดับข้าวกล่อง | คำนวณจากแคตตาล็อกที่เผยแพร่แล้วด้วย [scripts/mealbox-tiers.mjs](scripts/mealbox-tiers.mjs); ไม่มีชุดที่ขายได้ให้ขอใบเสนอราคา ไม่ใส่ราคาสำรอง |

ฐานเมนูกลางอยู่ใน `EED_ADMIN_DATA_DIR` (ค่าเริ่มต้น `demo/owner-set-builder/`) เป็นข้อมูลในเครื่องและไม่เข้า Git ผลลัพธ์ที่เผยแพร่คือ [data/planner-overrides.json](data/planner-overrides.json) และ [js/menu-data.js](js/menu-data.js) ห้ามแก้สองไฟล์นี้ด้วยมือ

ชื่อเมนูภาษาไทยอยู่ในแคตตาล็อกกลาง ส่วนชื่อภาษาอังกฤษอยู่ที่ [data/menu-copy-en.json](data/menu-copy-en.json) และถูกสร้างเป็น [js/menu-data-en.js](js/menu-data-en.js) เพื่อให้หน้าอังกฤษแสดงชื่ออังกฤษหลัง JavaScript ทำงาน ห้ามแก้ทั้งสองไฟล์นี้ด้วยมือ เมนูที่ยังขายอยู่แต่ไม่มีชื่ออังกฤษจะทำให้การสร้างไฟล์ล้มเหลว

## จุดที่ต้องซิงก์

อ่าน [data/sync-manifest.json](data/sync-manifest.json) ก่อนแก้ข้อเท็จจริง แต่ละรายการระบุต้นทาง รูปแบบข้อความที่ตรวจ และไฟล์ที่ต้องมีข้อมูลนั้น ไม่คัดลอกรายชื่อหรือจำนวนจุดตรวจมาไว้ในเอกสารนี้

ค้นหาค่าหรือข้อความที่เกี่ยวข้องทั่ว repository เพิ่มเติม รวมคำแปล สูตรคำนวณ และช่องทางอื่น เพราะ manifest ครอบคลุมเฉพาะข้อเท็จจริงและไฟล์ที่ลงทะเบียนไว้

| รูปแบบข้อมูล | เครื่องมือหรือวิธีดูแล |
|---|---|
| บล็อก `BUSINESS-RULES:*` ตาราง/การ์ดบริการและระดับ | `scripts/sync-catering-content.mjs` |
| รายการเมนูและ `ItemList` ไทย–อังกฤษ รวมชื่อเมนูภาษาอังกฤษสำหรับหน้าเว็บ | `scripts/popular-menu-page.mjs` |
| ข้อมูลธุรกิจ เมนู และ Snack Box ที่หน้าเว็บใช้ | `scripts/check-system.mjs` |
| ข้อความนอกบล็อกอัตโนมัติ เช่น FAQ บทความ และบางส่วนของ llms | แก้ด้วยมือจากต้นทาง ตามกฎการเขียนใน AGENTS |
| LINE OA rich menu และ keyword replies | ตรวจ [data/rich-menu.json](data/rich-menu.json) และข้อความในช่องทางที่เกี่ยวข้องพร้อมกัน |
| ข้อความกระจายข้อมูลรายสัปดาห์ (LINE OA broadcast) | สร้างจาก `data/business-rules.json` และเมนูกลางโดย `tools/line/broadcast-drafts.mjs` — เจ้าของตรวจและอนุมัติที่ Owner Console ก่อนส่งทุกครั้ง ไม่มีสำเนาข้อเท็จจริงเก็บไว้ที่อื่น |

ลำดับคำสั่งอยู่ที่ [DEPLOY.md](DEPLOY.md) ตัวตรวจซิงก์ตรวจตาม manifest และรูปแบบข้อความต้องห้าม จึงไม่ทดแทนการอ่านทวนความหมายทุกประโยค

## จุดตรวจเฉพาะระดับและอาหารเมนูที่ 2

- `sideChoices` ต้องอ้าง ID ที่มีอยู่และใช้งานได้ เปลี่ยนชื่ออาหารที่ฐานเมนูกลาง ไม่คัดลอกชื่อไปเก็บอีกชุด
- ตรวจราคาเริ่มต้นกับชื่อชุดและ ID ในหน้าตัวอย่าง รวมผลเมื่อซ่อนชุดหรือยังไม่มีชุดในระดับนั้น
- ตรวจ `kind`, `priceStatus`, `public` และความปลอดภัยของไฟล์เผยแพร่ที่ [scripts/menu-central.mjs](scripts/menu-central.mjs); ข้อมูลภายใน เช่น `cost` ต้องไม่ออกไปกับไฟล์สาธารณะ
- ข้อจำกัดชนิดอาหารและบรรจุภัณฑ์อธิบายไว้ที่ `SIDE_ITEM_KINDS` และส่วนอาหารเมนูที่ 2 ในโค้ดข้างต้น ตรวจให้ตรงก่อนเปลี่ยนตัวเลือกของระดับ
- ตรวจการแสดงชื่อและข้อความไทย–อังกฤษที่ [scripts/mealbox-tiers.mjs](scripts/mealbox-tiers.mjs) แล้วใช้ขั้นตอนเผยแพร่กลาง
