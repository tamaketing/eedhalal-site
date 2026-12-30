import { readFile, writeFile, readdir } from 'node:fs/promises';
import { renderFoodOnlyKnowledge } from './food-only-pricing.mjs';
import { renderCorporateSales } from './corporate-sales-content.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderTierCards, renderTierTable, setsFromPlanner, sideChoiceSummary, sideItemsFromPlanner, tierContext } from './mealbox-tiers.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(ROOT, file), 'utf8');
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const htmlFiles = async (dir = '') => {
  const entries = await readdir(path.join(ROOT, dir), { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const file = path.posix.join(dir, entry.name);
    if (entry.isDirectory() && ['en', 'blog'].includes(entry.name)) result.push(...await htmlFiles(file));
    else if (entry.isFile() && entry.name.endsWith('.html')) result.push(file);
  }
  return result;
};

// Meal-box starting prices are computed from the published catalogue (see
// scripts/mealbox-tiers.mjs), so this module never holds a price figure. A tier
// with no published set is described as a table link, not as a number.
function tierPriceLine(rules, floors, en) {
  const classic = floors.classic?.priceFrom;
  if (!classic) {
    return en
      ? 'Each tier has its own starting price — see the meal-box tier table'
      : 'แต่ละระดับมีราคาเริ่มต้นของตัวเอง ดูรายละเอียดที่ตารางระดับข้าวกล่อง';
  }
  const money = classic.toLocaleString('en-US');
  const launchNote = (id) => {
    const tier = (rules.services.mealBox.tiers || []).find((item) => item.id === id);
    return tier?.launchStatus === 'launching'
      ? (en ? 'launching soon, price not published yet' : 'กำลังเตรียมเปิดตัว ยังไม่ประกาศราคา')
      : '';
  };
  // A tier that is still launching is named here without a number, so the fact
  // "we have three tiers" stays true and the tier is never silently dropped.
  const tiers = Object.entries(floors)
    .filter(([id]) => id !== 'classic')
    .map(([id, floor]) => {
      const name = tierNames(rules, id, en);
      if (floor) return `${name} ${en ? 'from' : 'เริ่ม'} ${floor.priceFrom.toLocaleString('en-US')}${en ? ' THB' : ' บาท'}`;
      const note = launchNote(id);
      return note ? `${name} (${note})` : '';
    })
    .filter(Boolean)
    .join(en ? '; ' : ' · ');
  return en
    ? `Classic from ${money} THB/box${tiers ? `; ${tiers}` : ''}`
    : `เริ่ม ${money} บาท/กล่อง${tiers ? ` · ${tiers}` : ''}`;
}

// nameTh carries its English name for the first mention on a Thai page, so the
// llms.txt / llms-full.md print the English name once instead of twice.
function tierBothNames(tier) {
  const th = tier.nameTh.startsWith(tier.nameEn)
    ? tier.nameTh.slice(tier.nameEn.length).replace(/^[\s—–-]+/, '')
    : tier.nameTh;
  return { en: tier.nameEn, th };
}

function tierNames(rules, id, en) {
  const tier = (rules.services.mealBox.tiers || []).find((item) => item.id === id);
  return String((en ? tier?.nameEn : tier?.nameTh) || id);
}

export function serviceFacts(rules, id, en, floors = null) {
  const s = rules.services[id];
  if (id === 'foodOnly') return s[en ? 'descriptionEn' : 'descriptionTh'];
  if (id === 'snackBox') return en ? `From ${s.priceFrom} THB/box, minimum ${s.minimumOrder} boxes.` : `เริ่ม ${s.priceFrom} บาท/กล่อง ขั้นต่ำ ${s.minimumOrder} กล่อง`;
  if (id === 'buffet' && s.pricingModel === 'byQuotation') return en ? `Request a quote for your event. Minimum ${s.minimumGuests} guests; book at least ${s.leadTimeDays} days ahead.` : `เสนอราคาตามรายละเอียดงานจริง ขั้นต่ำ ${s.minimumGuests} คน จองล่วงหน้าอย่างน้อย ${s.leadTimeDays} วัน`;
  if (id === 'buffet') return en
    ? `Example for ${s.minimumGuests} guests: about ${s.priceFrom} THB/guest. Minimum ${s.minimumGuests} guests; capacity confirmed for each event. Book at least ${s.leadTimeDays} days ahead.`
    : `ตัวอย่าง ${s.minimumGuests} ท่าน ประมาณ ${s.priceFrom} บาท/ท่าน ขั้นต่ำ ${s.minimumGuests} คน จำนวนที่รองรับให้ทีมยืนยันตามงาน จองล่วงหน้าอย่างน้อย ${s.leadTimeDays} วัน`;
  if (id === 'mealBox') {
    const price = floors ? tierPriceLine(rules, floors, en) : (en ? 'See the meal-box tier table for each starting price.' : 'ดูราคาเริ่มต้นของแต่ละระดับได้ที่ตารางระดับข้าวกล่อง');
    return en
      ? `${price}. Minimum ${s.minimumOrder} boxes. Order at least ${s.leadTimeDays} business days ahead. Per-menu minimums: ${s.standardMenuMinimum} standard / ${s.specialMenuMinimum} special-preparation boxes.`
      : `${price} ขั้นต่ำ ${s.minimumOrder} กล่อง สั่งล่วงหน้าอย่างน้อย ${s.leadTimeDays} วันทำการ ขั้นต่ำต่อเมนูทั่วไป ${s.standardMenuMinimum} กล่อง / เมนูเตรียมพิเศษ ${s.specialMenuMinimum} กล่อง`;
  }
  if(s.pricingModel==='byQuotation')return en?`Request a quote based on menu, guest count and setup; minimum ${s.minimumGuests} guests. Book at least ${s.leadTimeDays} days ahead.`:`ขอใบเสนอราคาตามเมนู จำนวนแขก และการจัดวาง ขั้นต่ำ ${s.minimumGuests} คน จองล่วงหน้าอย่างน้อย ${s.leadTimeDays} วัน`;
  return en
    ? `From ${s.priceFrom} THB/guest; minimum ${s.minimumGuests} guests${s.maximumGuests ? `; maximum ${s.maximumGuests} guests` : '; capacity confirmed for each event'}. Book at least ${s.leadTimeDays} days ahead.`
    : `เริ่ม ${s.priceFrom} บาท/ท่าน ขั้นต่ำ ${s.minimumGuests} คน${s.maximumGuests ? ` สูงสุด ${s.maximumGuests} คน` : ' จำนวนที่รองรับให้ทีมยืนยันตามงาน'} จองล่วงหน้าอย่างน้อย ${s.leadTimeDays} วัน`;
}

function panel(r,en){
 if(r.services.buffet.pricingModel==="byQuotation")return `<!-- BUSINESS-RULES:BUFFET-ESTIMATES -->\n<div class="step-card" style="background:var(--white);margin-top:1.5rem"><h3>${en?"How we quote your buffet":"บุฟเฟต์คิดราคาอย่างไร"}</h3><ol>${(en?["Guest count and number of dishes","Menu and protein choices","Equipment, service team and service duration","Venue, delivery and any additional requirements"]:["จำนวนแขกและจำนวนรายการอาหาร","เมนูและชนิดเนื้อสัตว์","อุปกรณ์ ทีมบริการ และระยะเวลางาน","สถานที่ ค่าขนส่ง และเงื่อนไขเพิ่มเติม"]).map(x=>"<li>"+escape(x)+"</li>").join("")}</ol><p class="card-desc">${r.services.buffet[en?"pricingNoteEn":"pricingNoteTh"]}</p></div>\n<!-- /BUSINESS-RULES:BUFFET-ESTIMATES -->`;
 const a=r.services.buffet,labels=en?["Guests","Per guest","Total"]:["จำนวนแขก","ต่อท่าน","รวมทั้งงาน"],u=en?" THB":" บาท",g=en?" guests":" ท่าน";
 const body=a.priceTiers.map(({minGuests:n,pricePerGuest:p})=>`<tr><th scope="row">${n}${g}</th><td>${p.toLocaleString('en-US')}${u}</td><td>${(n*p).toLocaleString('en-US')}${u}</td></tr>`).join("");
 return `<!-- BUSINESS-RULES:BUFFET-ESTIMATES -->\n<div class="step-card" style="background:var(--white);margin-top:1.5rem;overflow-x:auto"><h3>${en?'Buffet package estimates':'ตารางราคาประเมินบุฟเฟ่ต์'}</h3><table style="width:100%;text-align:left"><thead><tr>${labels.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table><p class="card-desc">${a[en?'pricingNoteEn':'pricingNoteTh']}</p></div>\n<!-- /BUSINESS-RULES:BUFFET-ESTIMATES -->`;
}

export function renderCatalog(rules, en, detailId, floors = null, visual = false) {
  const ids = detailId ? [detailId] : rules.positioning.servicePriority;
  const names = en ? rules.positioning.serviceNamesEn : rules.positioning.serviceNamesTh;
  const url = (id) => new URL(rules.urls[id === 'mealBox' ? 'corporate' : id]).pathname.replace(/^\//, en ? '/en/' : '/');
  const cards = ids.map((id) => {
    const name = names[rules.positioning.servicePriority.indexOf(id)] || rules.services[id][en ? 'nameEn' : 'nameTh'];
    const images = {buffet:'buffet-guests-serving.webp',mealBox:'premium-set.jpg',foodOnly:'food-only-crispy-dory.webp',snackBox:'snackbox/set50-2-1.jpg'};
    const labels = {buffet: en?'Full-service buffet':'จัดไลน์พร้อมทีมบริการ',mealBox: en?'Meetings and corporate meals':'ประชุมและอาหารพนักงาน',foodOnly: en?'Hotels, tour groups and sports teams':'โรงแรม กรุ๊ปทัวร์ และทีมกีฬา',snackBox: en?'Meeting breaks':'พักเบรกประชุม'};
    const photo = visual && images[id] ? '<a class="service-card-image" href="'+url(id)+'"><img src="/img/'+images[id]+'" alt="'+escape(id==='buffet'?(en?'Guests serving themselves at the halal buffet':'แขกกำลังตักอาหารที่ไลน์บุฟเฟต์ฮาลาล'):name)+'" width="'+(id==='buffet'?1024:440)+'" height="'+(id==='buffet'?1536:260)+'" loading="lazy" decoding="async"></a>' : '';
    const label = visual && labels[id] ? '<span class="service-card-label">'+escape(labels[id])+'</span>' : '';
    const action = visual ? '<a class="service-card-link" href="'+url(id)+'">'+(en?'Explore service':'ดูรายละเอียดบริการ')+' <span aria-hidden="true">→</span></a>' : '';
    return `<article class="catering-fact-card" data-service="${id}">${photo}<div class="service-card-content">${label}<h3><a href="${url(id)}">${escape(name)}</a></h3><p>${escape(serviceFacts(rules, id, en, floors))}</p>${action}</div></article>`;
  }).join('\n');
  const summary = rules.positioning[en ? 'descriptionEn' : 'descriptionTh'];
  const policy = en
    ? `All listed services are halal. Final menus, equipment, staffing, capacity and transport costs are confirmed in your quotation. Locations outside Bangkok are quoted case by case. Deposit ${rules.paymentTerms.bookingDepositPercent}%; catering balance due ${rules.paymentTerms.cateringBalanceDaysBeforeEvent} days before the event, meal-box balance ${rules.paymentTerms.mealBoxBalanceDaysBeforeDelivery} day before delivery.`
    : `บริการทั้งหมดเป็นฮาลาล เมนู อุปกรณ์ ทีมบริการ จำนวนที่รองรับ และค่าขนส่งให้ทีมยืนยันในใบเสนอราคาของแต่ละงาน พื้นที่นอกกรุงเทพฯ สอบถามเป็นรายกรณี มัดจำ ${rules.paymentTerms.bookingDepositPercent}% งานจัดเลี้ยงชำระส่วนที่เหลือก่อนวันงาน ${rules.paymentTerms.cateringBalanceDaysBeforeEvent} วัน ข้าวกล่องก่อนส่ง ${rules.paymentTerms.mealBoxBalanceDaysBeforeDelivery} วัน`;
  return `<!-- BUSINESS-RULES:CATERING -->\n<section ${visual ? 'id="services" class="section catering-facts service-catalog-v2"' : 'class="section catering-facts"'} aria-label="${en ? 'Halal catering services' : 'บริการจัดเลี้ยงฮาลาล'}"><div class="container"><h2>${detailId ? (en ? 'Service details and booking' : 'รายละเอียดบริการและการจอง') : escape(summary)}</h2><div class="catering-facts-grid">${cards}</div><p>${escape(policy)}</p>${detailId === 'buffet' || detailId === 'liveCooking' ? `<p><a href="${en ? '/en' : ''}/snack-box.html">${en ? 'Snack Box &amp; Coffee Break' : 'Snack Box &amp; Coffee Break ฮาลาล'}</a> — ${escape(serviceFacts(rules, 'snackBox', en, floors))}</p>` : ''}<p>${en ? 'Live Cooking Station is available as an option for events: ' : 'ซุ้มอาหารปรุงสดเป็นตัวเลือกเสริมสำหรับงานจัดเลี้ยง: '}<a href="${en ? '/en' : ''}/live-cooking-station.html">${en ? 'Live Cooking Station' : 'ดู Live Station'}</a>.</p><a class="btn btn-primary" href="${en ? '/en' : ''}/catering-brief.html${detailId === 'buffet' ? '?service=buffet' : ''}">${en ? (detailId === 'buffet' ? 'Check availability and request a buffet quote' : 'Request an event quotation') : (detailId === 'buffet' ? 'เช็กคิวและขอราคาบุฟเฟ่ต์' : 'ขอใบเสนอราคาจัดเลี้ยง')}</a> <a class="btn btn-outline" href="${en ? '/en' : ''}/popular-menu.html">${en ? 'Browse meal-box menus' : 'ดูรายการข้าวกล่อง'}</a></div></section>\n<!-- /BUSINESS-RULES:CATERING -->`;
}

export async function syncCateringContent({ write = false } = {}) {
  const rules = JSON.parse(await read('data/business-rules.json'));
  // Tier prices come from the published catalogue; this module never stores one.
  const planner = JSON.parse(await read('data/planner-overrides.json'));
  const sets = setsFromPlanner(planner);
  const sideItems = sideItemsFromPlanner(planner);
  const { floors } = tierContext(rules, sets, sideItems);
  // Structured data may only quote a meal-box price range the catalogue backs.
  const prices = sets.map((set) => set.price).filter((price) => Number.isFinite(price) && price > 0);
  const boxRange = prices.length
    ? { min: Math.min(...prices), max: Math.max(...prices), count: prices.length }
    : null;
  const changes = [];
  // Compare and write with the file's own line endings, so a Windows checkout
  // and a CI checkout produce the same generated bytes.
  const plan = async (file, next) => {
    const old = await read(file).catch(() => '');
    const crlf = old.includes('\r\n');
    const lf = next.replaceAll('\r\n', '\n');
    const wanted = crlf ? lf.replaceAll('\n', '\r\n') : lf;
    if (old !== wanted) changes.push({ file, next: wanted });
  };
  const urls = rules.positioning.servicePriority.map(id => rules.urls[id === 'mealBox' ? 'corporate' : id]);
  const names = (en) => rules.positioning[en ? 'serviceNamesEn' : 'serviceNamesTh'];
  const details = { 'buffet.html': 'buffet', 'food-only.html': 'foodOnly', 'live-cooking-station.html': 'liveCooking' };
  const overviewPages = ['index.html', 'catering.html', 'about.html', 'faq.html'];
  const tierTablePages = ['popular-menu.html'];
  const tierCardPages = ['index.html'];
  for (const file of await htmlFiles()) {
    // Work in LF and let plan() restore the file's own convention on write.
    let html = (await read(file)).replaceAll('\r\n', '\n');
    if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) continue;
    const en = file.startsWith('en/');
    const base = en ? file.slice(3) : file;
    // The interactive builder owns its localized layout and metadata through mealbox-builder-page.mjs.
    if (base === 'mealbox-builder.html') continue;
    if (en) html = patchEnglishCateringDiscovery(html,base,rules);
    if (base === 'corporate.html') {
      const previous = /<!-- CORPORATE-SALES:START -->[\s\S]*?<!-- CORPORATE-SALES:END -->|<!-- Page Header -->[\s\S]*?(?=<!-- Key Features -->)/;
      if (!previous.test(html)) throw new Error('Missing corporate sales block: ' + file);
      html = html.replace(previous, (old) => renderCorporateSales(rules, floors, en) + (old.startsWith('<!-- Page Header -->') ? '\n\n    ' : ''));
    }
    const summary = rules.positioning[en ? 'descriptionEn' : 'descriptionTh'];
    const links = urls.map((url, i) => `<a href="${new URL(url).pathname.replace(/^\//, en ? '/en/' : '/')}">${escape(names(en)[i])}</a>`).join(' · ');
    const nav = `<!-- BUSINESS-RULES:SERVICE-LINKS -->\n<nav class="service-discovery container" aria-label="${en ? 'Explore halal services' : 'เลือกบริการฮาลาล'}"><p>${escape(summary)}</p>${links}</nav>\n<!-- /BUSINESS-RULES:SERVICE-LINKS -->`;
    if (html.includes('<!-- BUSINESS-RULES:SERVICE-LINKS -->')) html = html.replace(/<!-- BUSINESS-RULES:SERVICE-LINKS -->[\s\S]*?<!-- \/BUSINESS-RULES:SERVICE-LINKS -->/, nav);
    else html = html.replace(/(<div id="footer"[^>]*>)/, `${nav}\n$1`);
    if (!html.includes('<!-- BUSINESS-RULES:SERVICE-LINKS -->')) throw new Error(`${file}: missing footer insertion point`);
    if (overviewPages.includes(base) || details[base]) {
      const block = renderCatalog(rules, en, details[base], floors, ['index.html', 'catering.html'].includes(base));
      if (html.includes('<!-- BUSINESS-RULES:CATERING -->')) html = html.replace(/<!-- BUSINESS-RULES:CATERING -->[\s\S]*?<!-- \/BUSINESS-RULES:CATERING -->/, block);
      else {
        const h1 = html.indexOf('</h1>');
        const end = html.indexOf('</section>', h1) + '</section>'.length;
        if (h1 < 0 || end < '</section>'.length) throw new Error(`${file}: missing hero section`);
        html = html.slice(0, end) + '\n' + block + html.slice(end);
      }
    }
    if (base === 'buffet.html') {
      const estimates = /<!-- BUSINESS-RULES:BUFFET-ESTIMATES -->[\s\S]*?<!-- \/BUSINESS-RULES:BUFFET-ESTIMATES -->/;
      if (!estimates.test(html)) throw new Error('Missing buffet estimates: ' + file);
      html = html.replace(estimates, () => panel(rules, en));
    }
    if (tierTablePages.includes(base)) {
      const block = renderTierTable({ rules, sets, overrides: planner, en });
      const re = /<!-- BUSINESS-RULES:MEALBOX-TIERS:(?:TH|EN) -->[\s\S]*?<!-- \/BUSINESS-RULES:MEALBOX-TIERS:(?:TH|EN) -->/;
      if (html.includes('<!-- BUSINESS-RULES:MEALBOX-TIERS:')) html = html.replace(re, block);
      else throw new Error(`${file}: place <!-- BUSINESS-RULES:MEALBOX-TIERS:${en ? 'EN' : 'TH'} --> where the tier table belongs (before the menu list)`);
    }
    if (tierCardPages.includes(base)) {
      const block = renderTierCards({ rules, sets, overrides: planner, en });
      const re = /<!-- BUSINESS-RULES:MEALBOX-TIER-CARDS:(?:TH|EN) -->[\s\S]*?<!-- \/BUSINESS-RULES:MEALBOX-TIER-CARDS:(?:TH|EN) -->/;
      if (html.includes('<!-- BUSINESS-RULES:MEALBOX-TIER-CARDS:')) html = html.replace(re, block);
      else throw new Error(`${file}: place <!-- BUSINESS-RULES:MEALBOX-TIER-CARDS:${en ? 'EN' : 'TH'} --> where the tier cards belong`);
    }
    // These service pages previously had no structured data. Keep their graph
    // generated from the same facts as the visible service details, in both languages.
    if (base === 'food-only.html') {
      const url = `${new URL(rules.urls[details[base]]).origin}/${file}`;
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
      const description = /<meta\b[^>]*name="description"[^>]*content="([^"]*)"/.exec(html)?.[1];
      const serviceName = names(en)[rules.positioning.servicePriority.indexOf(details[base])];
      const provider = { '@id': 'https://eedhalal.com/#organization' };
      const graph = {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', ...provider, name: rules.business.name, url: 'https://eedhalal.com/', description: summary },
          { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: en ? 'en' : 'th', mainEntity: { '@id': `${url}#service` } },
          { '@type': 'Service', '@id': `${url}#service`, url, name: serviceName, description: serviceFacts(rules, details[base], en, floors), provider },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'หน้าแรก', item: en ? 'https://eedhalal.com/en/index.html' : 'https://eedhalal.com/' },
            { '@type': 'ListItem', position: 2, name: serviceName, item: url },
          ] },
        ],
      };
      const block = `<!-- BUSINESS-RULES:SERVICE-SCHEMA -->\n<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>\n<!-- /BUSINESS-RULES:SERVICE-SCHEMA -->`;
      const marker = /<!-- BUSINESS-RULES:SERVICE-SCHEMA -->[\s\S]*?<!-- \/BUSINESS-RULES:SERVICE-SCHEMA -->/;
      html = marker.test(html) ? html.replace(marker, block) : html.replace('</head>', `${block}\n</head>`);
    }
    // Provider identity belongs to the business; retain page-specific Service and article descriptions.
    html = html.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, body, close) => {
      let graph;
      try { graph = JSON.parse(body); } catch { return all; }
      let changed = false;
      const catalog = { '@type': 'OfferCatalog', name: en ? 'Halal catering services' : 'บริการจัดเลี้ยงฮาลาล', itemListElement: rules.positioning.servicePriority.map((id, i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: names(en)[i], url: new URL(urls[i]).origin + new URL(urls[i]).pathname.replace(/^\//, en ? '/en/' : '/'), description: serviceFacts(rules, id, en, floors) } })) };
      const visit = (node) => {
        if (!node || typeof node !== 'object') return;
        if ([node['@type']].flat().some(type => ['Organization', 'FoodEstablishment', 'LocalBusiness', 'Restaurant'].includes(type)) && /EED HALAL/i.test(node.name || '')) {
          if (node.description !== summary) { node.description = summary; changed = true; }
          if (overviewPages.includes(base)) {
            if (JSON.stringify(node.hasOfferCatalog) !== JSON.stringify(catalog)) { node.hasOfferCatalog = catalog; changed = true; }
          }
          // A meal-box price range is only published while sets exist; without
          // them the range is dropped rather than repeating an old figure.
          if (typeof node.priceRange === 'string' && /(บาท\/กล่อง|per box)/.test(node.priceRange)) {
            if (boxRange) {
              const nextRange = en ? `THB ${boxRange.min}-${boxRange.max} per box` : `${boxRange.min}-${boxRange.max} บาท/กล่อง`;
              if (node.priceRange !== nextRange) { node.priceRange = nextRange; changed = true; }
            } else if (delete node.priceRange) changed = true;
          }
        }
        // Meal-box AggregateOffer: min/max/count come from the published sets.
        if (node['@type'] === 'Product' && boxRange && /meal box|ข้าวกล่อง/i.test(`${node.name || ''} ${node.description || ''}`)) {
          const offer = node.offers && node.offers['@type'] === 'AggregateOffer' ? node.offers : null;
          if (offer) {
            const nextOffer = { ...offer, lowPrice: String(boxRange.min), highPrice: String(boxRange.max), offerCount: String(boxRange.count) };
            if (JSON.stringify(offer) !== JSON.stringify(nextOffer)) { node.offers = nextOffer; changed = true; }
          }
        }
        if (node['@type'] === 'Service' && ['index.html', 'catering.html'].includes(base) && node['@id']) {
          const next = { name: en ? 'Halal Catering Bangkok | EED HALAL' : 'รับจัดเลี้ยงฮาลาล กรุงเทพ | EED HALAL', description: summary, offers: catalog.itemListElement };
          for (const [key, value] of Object.entries(next)) if (JSON.stringify(node[key]) !== JSON.stringify(value)) { node[key] = value; changed = true; }
        }
        if (en && base === 'catering.html' && node['@type'] === 'CollectionPage') {
          const next={name:'Halal Catering Bangkok | EED HALAL',description:'Compare four halal catering services in Bangkok: buffet, meal boxes, Food Only and snack boxes.',mainEntity:{'@type':'ItemList',name:'Halal Catering Services',itemListElement:catalog.itemListElement.map((offer,i)=>({'@type':'ListItem',position:i+1,item:offer.itemOffered}))}};
          for(const [key,value] of Object.entries(next))if(JSON.stringify(node[key])!==JSON.stringify(value)){node[key]=value;changed=true;}
        }
        if (en && base === 'catering.html' && node['@type'] === 'HowTo') {
          const next={description:'Choose the halal catering service that fits your event, then confirm your quotation.',step:[
            {'@type':'HowToStep',position:1,name:'Share your event details',text:'Tell us the event type, guest count, date, time, venue and budget.'},
            {'@type':'HowToStep',position:2,name:'Get a quotation',text:'Choose buffet, meal boxes, Food Only or snack boxes. Confirm the menu, quantity, delivery and service scope with our team.'},
            {'@type':'HowToStep',position:3,name:'Confirm your booking',text:'Confirm the agreed menu, quantity and quotation before the event.'}]};
          for(const [key,value] of Object.entries(next))if(JSON.stringify(node[key])!==JSON.stringify(value)){node[key]=value;changed=true;}
          if(node.totalTime){delete node.totalTime;changed=true;}
        }
        if (node['@type'] === 'WebPage') {
          const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
          const description = /<meta\b[^>]*name="description"[^>]*content="([^"]*)"/.exec(html)?.[1];
          if (title && node.name !== title) { node.name = title; changed = true; }
          if (description && node.description !== description) { node.description = description; changed = true; }
        }
        Object.values(node).forEach(visit);
      };
      visit(graph);
      return changed ? `${open}\n${JSON.stringify(graph, null, 2)}\n${close}` : all;
    });
    if (base === 'catering-brief.html') {
      const options = '<option value="">' + (en ? 'Select a service' : 'เลือกบริการ') + '</option>' + rules.positioning.servicePriority.map((id, i) => '<option value="'+id+'">'+escape(names(en)[i])+'</option>').join('');
      html = html.replace(/(<select name="service" required>)[\s\S]*?(<\/select>)/, '$1'+options+'$2');
    }
    if (!html.includes('href="/llms.txt"')) html = html.replace('</head>', '<link rel="llms.txt" href="/llms.txt">\n</head>');
    await plan(file, html);
  }

  const tierKnowledge = (rules.services.mealBox.tiers || []).map((tier) => {
    const { en, th } = tierBothNames(tier);
    const floor = floors[tier.id];
    const launching = !floor && tier.launchStatus === 'launching';
    const price = floor
      ? `from ${floor.priceFrom} THB/box (cheapest set: ${floor.sourceName}, ID ${floor.sourceId})`
      : launching
        ? 'launching soon — not orderable yet, so never quote a price; invite the customer to ask on LINE to be told when it opens'
        : 'no set open for sale — ask the team for a quotation, never guess a price';
    const lines = [`- ${en}${th ? ` (${th})` : ''}: ${price}. Best for: ${tier.bestForEn}.`];
    if (launching && tier.launchNoteEn) lines.push(`  ${tier.launchNoteEn}`);
    if (tier.boxFormatEn) lines.push(`  Box: ${tier.boxFormatEn}.`);
    const sides = sideChoiceSummary(tier, sideItems, true);
    if (sides) lines.push(`  ${sides}`);
    if (tier.sideChoiceNoteEn) lines.push(`  ${tier.sideChoiceNoteEn}`);
    return lines.join('\n');
  }).join('\n');
  const knowledge = `## Service priority and canonical facts\n${rules.positioning.descriptionEn}\n${rules.positioning.descriptionTh}\n\n${rules.positioning.servicePriority.map((id, i) => `${i + 1}. ${names(false)[i]} / ${names(true)[i]} — ${serviceFacts(rules, id, true, floors)} ${urls[i]}`).join('\n')}\n\nAll four primary service groups are halal. Live Cooking Station is a buffet/event option: ${serviceFacts(rules,"liveCooking",true,floors)} ${rules.urls.liveCooking}\n\n${renderFoodOnlyKnowledge(rules)}\n\n## Halal documentation\nPrevious certificate record: no. ${rules.business.halalCertificate}, issued by the ${rules.business.halalCertificateIssuerEn} (${rules.business.halalCertificateIssuerTh}). National standards body: ${rules.business.halalStandardsBodyEn} (${rules.business.halalStandardsBodyTh}). Current certification has not been verified; ask for current documentation.\n\n## Meal-box tiers\n${tierKnowledge}\nTier starting prices are computed from the sets open for sale, never typed by hand.\nBusiness data source: \`data/business-rules.json\`. Match the customer's specific service request; this priority is for general business introductions.\n`;
  for (const file of ['llms.txt', 'llms-full.md']) {
    let s = await read(file);
    const block = `<!-- BUSINESS-RULES:AI -->\n${knowledge}<!-- /BUSINESS-RULES:AI -->`;
    s = s.includes('<!-- BUSINESS-RULES:AI -->') ? s.replace(/<!-- BUSINESS-RULES:AI -->[\s\S]*?<!-- \/BUSINESS-RULES:AI -->/, block) : s.replace(/^(#[^\n]*\n)/, `$1\n${block}\n`);
    await plan(file, s);
  }
  if (!write && changes.length) throw new Error(`Catering content is out of sync: ${changes.map(c => c.file).join(', ')}. Run node scripts/sync-catering-content.mjs --write`);
  if (write) for (const { file, next } of changes) await writeFile(path.join(ROOT, file), next, 'utf8');
  console.log(`Catering content ${write ? 'updated' : 'verified'}: ${changes.length} changed file(s).`);
  return changes.map(c => c.file);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 3 || !['--check', '--write'].includes(process.argv[2])) throw new Error('Use --check or --write');
  await syncCateringContent({ write: process.argv[2] === '--write' });
}

// English landing pages target different purchase intents; pricing always comes from the business rules.
export function patchEnglishCateringDiscovery(html,base,rules){
  const b=rules.services.buffet;
  const buffet=base==='buffet.html';
  if(!buffet&&base!=='catering.html')return html;
  const total = (b.minimumGuests * b.priceFrom).toLocaleString('en-US');
  const title=buffet?'Halal Buffet Catering in Bangkok | Custom Event Quotations | EED HALAL':'Halal Catering Bangkok | Corporate Events & Buffets | EED HALAL';
  const description=buffet?'Halal buffet catering in Bangkok with menu choices, setup and staff. Minimum '+b.minimumGuests+' guests; request a tailored quote based on your event.':'Plan your Bangkok event with halal buffet catering, office meal boxes, prepared food or snack boxes. Request a quote based on guest count, menu and service scope.';
  const replace=(re,v)=>{if(!re.test(html))throw Error('Missing English catering discovery element: '+base+' '+re);html=html.replace(re,v);};
  replace(/<title>[^<]*<\/title>/,()=>'<title>'+escape(title)+'</title>');
  for(const [key,value] of [['name="description"',description],['property="og:title"',title],['property="og:description"',description],['name="twitter:title"',title],['name="twitter:description"',description]])replace(new RegExp('(<meta '+key+' content=")[^"]*(">)'),(_,a,z)=>a+escape(value)+z);
  const heading=buffet?'Halal Buffet Catering in Bangkok<br>Chicken-based packages with an on-site team':'Halal Catering in Bangkok<br>For corporate events, meetings and private functions';
  const intro=buffet?'Our chicken buffet includes setup and an on-site team. Tell us your guest count, menu preferences and venue for a tailored quotation. For current <a href="halal-cert.html">halal documentation</a>, contact the team before booking.':'Plan a corporate meeting, company dinner or private event in Bangkok with EED HALAL. Choose a full-service <a href="buffet.html">halal buffet</a>, office meal boxes, prepared food or snack boxes. We quote each buffet according to guest count and event needs. Ask our team about current <a href="halal-cert.html">halal documentation</a> before booking.';
  replace(/(<h1\b[^>]*>)[\s\S]*?(<\/h1>\s*<p\b[^>]*>)[\s\S]*?(<\/p>)/,(_,a,c,z)=>a+heading+c+intro+z);
  if(buffet){
    html=html.replace(/href="\.\.\/(index|catering|halal-cert)\.html"/g,'href="$1.html"');
    html=html.replace(/Pick from all \d+ categories yourself/g,'Pick from all '+b.serviceCategories+' categories yourself');
  }else{
    html=html.replace(/Catering for Events of \d+\+ Guests<br>Buffet, Meal Boxes, Food Only and Snack Boxes: Pick What Fits Your Event/,'Choose the Right Halal Catering Service<br>Buffet, Meal Boxes, Food Only and Snack Boxes');
    html=html.replace(/<div><strong>\d+\+ guests<\/strong><span>For events of many sizes<\/span><\/div>/,'<div><strong>'+b.minimumGuests+'+ guests</strong><span>Full-service buffet</span></div>');
    html=html.replace('Bulk serving (1 pot serves 30–40 people)','Buffet service with menu choices');
    html=html.replace('Events from 30+ guests, with buffet or buffet depending on your company\'s setup','Full-service buffet for company dinners; meal boxes or Food Only for other setups');
  }
  return html;
}
