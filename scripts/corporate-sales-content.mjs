// Corporate landing copy: commercial facts come from the canonical rules/catalogue.
export function renderCorporateSales(rules, floors, en) {
  const meal = rules.services.mealBox;
  const money = (id) => floors[id]?.priceFrom?.toLocaleString('en-US');
  const price = (id) => money(id) ? (en ? `From THB ${money(id)}/box` : `เริ่ม ${money(id)} บาท/กล่อง`) : (en ? 'Request a price' : 'สอบถามราคา');
  const days = meal.leadTimeDays;
  const choices = en ? [
    ['classic', 'Classic', 'Team lunches and meetings', 'A satisfying meal in a standard box, with Thai and Indian menus.'],
    ['signature', 'Signature', 'Welcoming clients and guests', 'Rice, two dishes and vegetables in a four-compartment box.'],
    ['executive', 'Executive Premium', 'Executives and VIP guests', 'Premium ingredients and packaging for important occasions.']
  ] : [
    ['classic', 'Classic', 'มื้อพนักงานและงานประชุม', 'อิ่มอร่อย คุมงบง่าย มีทั้งเมนูไทยและอินเดีย'],
    ['signature', 'Signature', 'งานรับรองลูกค้าและแขก', 'ข้าวพร้อมกับข้าว 2 อย่างและผัก ในกล่อง 4 ช่อง'],
    ['executive', 'Executive Premium', 'รับรองผู้บริหารและแขก VIP', 'วัตถุดิบและบรรจุภัณฑ์พรีเมียม เหมาะกับมื้อสำคัญ']
  ];
  const cards = choices.map(([id, name, use, desc]) => `<article class="catering-fact-card" data-corporate-tier="${id}">
          <div class="section-label">${name}</div>
          <h3>${use}</h3>
          <p><strong>${price(id)}</strong></p>
          <p>${desc}</p>
          <a href="popular-menu.html#${en ? 'tier-' : 'pm-tier-group-'}${id}" class="btn btn-outline">${en ? 'Explore this tier' : 'ดูเมนูระดับนี้'}</a>
        </article>`).join('\n        ');
  return `<!-- CORPORATE-SALES:START -->
    <section class="page-header v2-service-hero" data-corporate-sales-hero>
      <div class="page-header-inner">
        <div class="breadcrumb"><a href="index.html">${en ? 'Home' : 'หน้าแรก'}</a><span>/</span><span>${en ? 'Corporate Meal Boxes' : 'ข้าวกล่องส่งออฟฟิศ'}</span></div>
        <div class="v2-service-hero-grid">
          <div>
            <div class="section-label">${en ? 'Halal meal box delivery in Bangkok' : 'ข้าวกล่องฮาลาลส่งออฟฟิศในกรุงเทพฯ'}</div>
            <h1>${en ? 'Halal meal boxes for your team, within budget.' : 'ข้าวกล่องฮาลาลส่งออฟฟิศ อร่อยได้ในงบที่คุณเลือก'}</h1>
            <p style="margin-top:1rem;color:var(--primary);font-size:1.15rem"><strong>${price('classic')}</strong> · ${en ? `Minimum ${meal.minimumOrder} boxes` : `ขั้นต่ำ ${meal.minimumOrder} กล่อง`}</p>
            <div class="v2-actions">
              <a class="btn btn-primary" href="popular-menu.html">${en ? 'View menus &amp; prices' : 'ดูเมนูข้าวกล่องและราคา'}</a>
              <a class="btn btn-outline" href="catering-brief.html?service=mealBox">${en ? 'Get a quote for your event' : 'ขอใบเสนอราคาสำหรับงานของคุณ'}</a>
            </div>
            <p class="v2-lead">${en ? 'Planning a team lunch, meeting, or client event? Choose from Thai and Indian halal menus, or tell us your headcount and budget. We’ll help you choose the right meals and arrange delivery to your venue.' : 'กำลังหาอาหารเลี้ยงทีม จัดประชุม หรือรับรองแขกอยู่ใช่ไหมครับ? เรามีทั้งเมนูไทยและอินเดียให้เลือก บอกจำนวนคน งบ และสถานที่มาได้เลย เราช่วยจัดเมนูให้เหมาะกับงาน พร้อมส่งถึงหน้างาน'}</p>
            <p class="v2-small">${en ? `Order at least ${days} business ${days === 1 ? 'day' : 'days'} ahead. Delivery fee depends on distance and quantity. Quotations and regular receipts available.` : `สั่งล่วงหน้าอย่างน้อย ${days} วันทำการ ค่าส่งขึ้นอยู่กับระยะทางกับจำนวนที่สั่ง ออกใบเสนอราคาและใบเสร็จรับเงินทั่วไปได้`}</p>
            <p class="v2-small"><a href="https://line.me/R/ti/p/%40eedhalal">${en ? 'Chat on LINE' : 'ทัก LINE'}</a> · <a href="tel:+66988715179" data-track-event="lead_phone_click" data-track-section="corporate" data-track-source="corporate_phone_cta">${en ? 'Call 098-871-5179' : 'โทร 098-871-5179'}</a> · <a href="mailto:eedh23113@gmail.com">${en ? 'Email us' : 'อีเมล'}</a></p>
            <p class="v2-small"><a href="reviews.html">${en ? 'Read customer reviews' : 'อ่านรีวิวจากลูกค้า'}</a> · <a href="halal-cert.html">${en ? 'Halal documentation' : 'ข้อมูลเอกสารฮาลาล'}</a></p>
          </div>
          <figure class="v2-food-photo"><img src="${en ? '../' : ''}img/489993133_1254282319750167_8536899620574475862_n.jpg" alt="${en ? 'EED HALAL meal boxes for corporate orders in Bangkok' : 'ข้าวกล่องฮาลาล EED HALAL สำหรับลูกค้าองค์กรในกรุงเทพฯ'}" width="1200" height="500" loading="eager" style="height:auto"></figure>
        </div>
      </div>
    </section>
    <section class="section" aria-label="${en ? 'Choose the right meal box for your occasion' : 'เลือกข้าวกล่องให้เหมาะกับงาน'}">
      <div class="container">
        <h2 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:800">${en ? 'Three meal box tiers. Choose what suits your occasion.' : 'เลือกข้าวกล่องให้เหมาะกับงานและงบของคุณ'}</h2>
        <div class="catering-facts-grid">
        ${cards}
        </div>
        <p class="v2-small">${en ? 'Final pricing depends on your menu and quantity. We confirm your total in the quotation.' : 'ราคาขึ้นอยู่กับเมนูและจำนวน เราสรุปยอดให้ในใบเสนอราคาก่อนยืนยันออเดอร์ครับ'}</p>
      </div>
    </section>
<!-- CORPORATE-SALES:END -->`;
}
