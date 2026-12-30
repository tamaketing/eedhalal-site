/* =====================================================================
   EED HALAL — Generated compatibility data
   ---------------------------------------------------------------------
   ห้ามแก้กฎธุรกิจที่ไฟล์นี้: แก้ data/business-rules.json แล้วรัน
   node scripts/check-system.mjs --write เพื่อสร้างไฟล์นี้ใหม่
   ใช้คู่กับ attribute data-eed="key" ใน HTML เช่น:
     <span data-eed="minOrder">10</span> กล่อง
   ราคาเริ่มต้นไม่อยู่ในไฟล์นี้: คำนวณจาก data/planner-overrides.json ตอนรัน (ดู loadTiers)
   ค่าที่เขียนใน HTML คือค่า fallback (ตอน JavaScript ไม่ทำงาน)
   ===================================================================== */
var EED = {
  /* ── ข้อมูลธุรกิจ ── */
  businessName: 'EED HALAL',
  phoneDisplay: '098-871-5179',
  phoneHref: 'tel:+66988715179',
  contactEmail: 'eedh23113@gmail.com',
  lineId: '@eedhalal',
  lineUrl: 'https://line.me/R/ti/p/%40eedhalal',
  halalCertificate: '926/2568',
  operatingHoursTh: 'จันทร์-เสาร์',
  operatingHoursEn: 'Monday–Saturday',

  /* ── ราคาเริ่มต้นของข้าวกล่อง ── */
  /* ไม่มีตัวเลขตายตัว: คำนวณจาก data/planner-overrides.json ตอนรัน (ดู loadTiers)
     ระดับที่ยังไม่มีชุดเปิดขายจะได้ null และหน้าเว็บจะไม่แสดงราคา */
  startingPrice: null,        /* บาท/กล่อง ระดับ classic (คำนวณอัตโนมัติ) */
  tiers: null,                /* [{ id, priceFrom, sourceName }] หลังโหลดเสร็จ */

  /* ── ขั้นต่ำและเงื่อนไข ── */
  minOrder: '10',               /* ขั้นต่ำออเดอร์องค์กร (กล่อง) */
  snackMinOrder: '30',          /* ขั้นต่ำ Snack Box (กล่อง) */
  thaiMinPerMenu: '10',          /* ขั้นต่ำต่อเมนูอาหารไทย (กล่อง) */
  indianMinPerMenu: '10',       /* ขั้นต่ำต่อเมนูอาหารอินเดีย (กล่อง) */
  onTimeRate: '98',             /* % ส่งตรงเวลา */
  menuCount: '12',              /* มีมากกว่า 30 เมนู */

  /* ── ค่าจัดส่ง (นโยบายถามแอดมิน — ไม่มีเรท/โซน/ยอดส่งฟรี) ── */
  /*    ข้อความมาจาก data/business-rules.json → delivery.messageTh/messageEn */
  /*    ห้ามใส่ตัวเลขค่าส่ง 0 บาท หรือคำว่าส่งฟรีแทนค่าที่ยังไม่ทราบ */
  shippingPolicyTh: 'กรุณาสอบถามค่าจัดส่งกับแอดมิน โดยแจ้งสถานที่จัดส่งและจำนวนที่ต้องการ ค่าจัดส่งขึ้นอยู่กับระยะทางและจำนวนที่สั่ง',
  shippingPolicyEn: 'Please contact our team for a delivery quote with your delivery location and order quantity. Delivery fee depends on distance and order quantity.',
  shippingPendingTh: 'รอแอดมินยืนยัน',

  /* ── ข้อความมาตรฐาน (ใช้คำเดียวกับแบบนี้ทุกหน้า) ── */
  quoteTimeTh: 'ภายใน 15 นาทีหลังทัก LINE',
  quoteTimeEn: 'within 15 minutes after messaging us on LINE',
  deliveryAreaTh: 'ทั่วกรุงเทพฯ',
  deliveryAreaEn: 'Bangkok',
  confirmDeadlineTh: '15:00 น. ของวันทำการก่อนส่ง',
  leadSmallTh: 'อย่างน้อย 2 วันทำการ',      /* 10–50 กล่อง */
  leadMediumTh: 'อย่างน้อย 2 วันทำการ',     /* 51–100 กล่อง */
  leadLargeTh: 'อย่างน้อย 2 วันทำการ',        /* 101+ กล่อง */
  vatTh: 'ราคาสุทธิ ไม่มีภาษีมูลค่าเพิ่ม (ยังไม่ได้จดทะเบียน VAT จึงไม่สามารถออกใบกำกับภาษีได้ ออกได้เพียงใบเสร็จรับเงินทั่วไป)',
  vatEn: 'Net price, no VAT charged (we are not VAT-registered and cannot issue tax invoices; only regular receipts available)',
  docTh: 'ออกใบเสนอราคา (Quotation) และใบเสร็จรับเงินแบบธรรมดา',
  docEn: 'We issue Quotations and regular Receipts (not VAT tax invoices)',

  /* ── อัปเดตค่าลง HTML ทุกจุดที่ใช้ data-eed ── */
  apply: function () {
    var els = document.querySelectorAll('[data-eed]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var key = el.getAttribute('data-eed');
      if (key && EED.hasOwnProperty(key) && EED[key] !== undefined && EED[key] !== null && EED[key] !== '') {
        el.textContent = EED[key];
      }
    }
    var metas = document.querySelectorAll('meta[data-eed]');
    for (var j = 0; j < metas.length; j++) {
      var m = metas[j];
      var k = m.getAttribute('data-eed');
      if (k && EED.hasOwnProperty(k)) {
        m.setAttribute('content', EED[k]);
      }
    }
  },

  /* ราคาเริ่มต้นของแต่ละระดับ = ราคาต่ำสุดของชุดในระดับนั้นที่เปิดขายและ
     แสดงบนเว็บ คำนวณตอนรันจาก data/planner-overrides.json (แหล่งเดียวกับ
     scripts/mealbox-tiers.mjs) ไม่มีตัวเลขสำรอง: ระดับไหนไม่มีชุดจริง
     จะได้ null และหน้าเว็บจะขอใบเสนอราคาแทนการเดาราคา */
  loadTiers: function () {
    var isFile = window.location.protocol === 'file:';
    var urls = isFile
      ? ['data/planner-overrides.json', '../data/planner-overrides.json', '../../data/planner-overrides.json']
      : ['/data/planner-overrides.json', '../data/planner-overrides.json', '../../data/planner-overrides.json'];
    var attempt = function (index) {
      if (index >= urls.length) return Promise.resolve(null);
      return fetch(urls[index] + '?t=' + Date.now(), { cache: 'no-store' })
        .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
        .catch(function () { return attempt(index + 1); });
    };
    return attempt(0).then(function (data) {
      if (!data) return EED.tiers;
      var deleted = data.deleted || [];
      var quoteOnly = data.quoteOnly || [];
      var tiers = data.tiers || {};
      var prices = data.prices || {};
      var names = data.names || {};
      var floors = {};
      Object.keys(prices).forEach(function (id) {
        if (deleted.indexOf(Number(id)) !== -1 || quoteOnly.indexOf(Number(id)) !== -1) return;
        if (typeof prices[id] !== 'number' || !(prices[id] > 0)) return;
        var tier = tiers[id] === 'signature' || tiers[id] === 'executive' ? tiers[id] : 'classic';
        var best = floors[tier];
        if (!best || prices[id] < best.priceFrom) {
          floors[tier] = { priceFrom: prices[id], sourceName: names[id] || '' };
        }
      });
      EED.tiers = floors;
      EED.startingPrice = floors.classic ? String(floors.classic.priceFrom) : null;
      return floors;
    });
  }
};

// Environments without fetch (build-time sandboxes) get no price at all.
EED.tiersReady = typeof fetch === 'function' ? EED.loadTiers() : Promise.resolve(null);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () { EED.apply(); });
} else {
  EED.apply();
}
