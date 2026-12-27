import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync,spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspectClaims,inspectCanonical,inspectFoodPricing,LANGS,checkContentConsistency} from '../scripts/check-content-consistency.mjs';
import {patchFoodOnlyPricing,renderFoodOnlyKnowledge} from '../scripts/food-only-pricing.mjs';
import {WORKTREE_GATES} from '../scripts/menu-deploy.mjs';
import {CHECKS} from '../scripts/check-all.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>readFileSync(path.join(ROOT,f),'utf8');
// Isolated fixture: deliberately not a production price source.
const fixture=()=>({
 business:{halalCertificateRecordStatus:'previous_document_current_status_unverified',halalCertificateIssuerTh:'สำนักงานคณะกรรมการอิสลามประจำกรุงเทพมหานคร',halalCertificateIssuerEn:'Office of Islamic Committee of Bangkok',halalStandardsBodyTh:'คณะกรรมการกลางอิสลามแห่งประเทศไทย',halalStandardsBodyEn:'The Central Islamic Committee of Thailand'},
 services:{mealBox:{minimumOrder:10,standardMenuMinimum:10},snackBox:{minimumOrder:30},foodOnly:{pricingModel:'wholesaleByRawProteinKg',rates:{currency:'THB',weightBasis:'rawProteinKg',sameRateAllCustomers:true,cookingKeys:["friedGrilled","internationalFriedGrilled","nonCoconutCurrySoup","stirFried","thaiCoconutCurrySoup","internationalCurrySoup","biryani"],proteinKeys:["chicken","beef","dory","seaBass","shrimp","squid","featherbackFishBalls"],exampleKeys:["friedChicken","beefMeatballs","beefHamburger","friedSeaBass","blackPepperBeef","chickenGreenCurry","beefMassaman"],exampleQuantityKg:5,includes:["seasonings","vegetables","recipeIngredients"],excludes:["delivery","cateringEquipment","serviceStaff"],cooking:[200,260,290,350,400,650,800],protein:[100,250,200,400,400,350,140],examples:[[0,0],[1,1],[1,1],[0,3],[3,1],[4,0],[5,1]]}}},
 paymentTerms:{bookingDepositPercent:50}
});
const codes=issues=>issues.map(i=>i.code);
test('canonical facts are required; quotation-only Food Only model blocks release',()=>{
 const r=fixture();assert.deepEqual(inspectCanonical(r),[]);
 delete r.services.foodOnly.rates;delete r.business.halalCertificateIssuerEn;
 assert.deepEqual(codes(inspectCanonical(r)),['FOOD_CANONICAL','CERT_CANONICAL']);
});
test('malformed rate formula and inconsistent units cannot pass',()=>{
 const r=fixture();r.services.foodOnly.rates.examples[0]=[99,0];r.services.foodOnly.rates.weightBasis='cookedKg';
 assert.ok(codes(inspectCanonical(r)).includes('FOOD_SCHEMA'));
 assert.ok(codes(inspectCanonical(r)).includes('FOOD_CANONICAL'));
});
test('contradictory minimum detected even when correct value occurs elsewhere on same page',()=>{
 const r=fixture();
 assert.deepEqual(inspectClaims('corporate.html','<p>ขั้นต่ำ 10 กล่อง</p><p>minimum 10 boxes</p>',r),[]);
 assert.ok(codes(inspectClaims('corporate.html','<p>ขั้นต่ำ 10 กล่อง</p><meta content="minimum 20 boxes">',r)).includes('MINIMUM'));
 assert.ok(codes(inspectClaims('en/blog/corporate-meeting.html','<li>Thai min. 5 boxes/menu, Indian min. 10 boxes/menu</li>',r)).includes('MINIMUM'));
 assert.ok(codes(inspectClaims('corporate.html','<p>ขั้นต่ำ <strong>๒๐</strong> กล่อง</p>',r)).includes('MINIMUM'));
});
test('all five languages detect explicit conflicting minimums',()=>{
 const cases=[
 ['corporate.html','ขั้นต่ำ 20 กล่อง'],
 ['en/corporate.html','minimum 20 meal boxes'],
 ['ms/corporate.html','minimum tempahan 20 kotak'],
 ['id/corporate.html','minimal pesanan 20 kotak'],
 ['ar/corporate.html','الحد الأدنى للطلب ٢٠ وجبة']
 ];
 for(const [f,html] of cases)assert.ok(codes(inspectClaims(f,html,fixture())).includes('MINIMUM'),f);
});
test('snack minimum and genuine quantities are not conflated with meal box minimum',()=>{
 const r=fixture();
 assert.deepEqual(inspectClaims('snack-box.html','minimum 30 boxes',r),[]);
 assert.ok(codes(inspectClaims('snack-box.html','minimum 10 boxes',r)).includes('MINIMUM'));
 assert.deepEqual(inspectClaims('corporate.html','Example: 20 boxes for the first team. <p>Minimum 10 boxes</p>',r),[]);
});
test('old organization name and unverified certification claims are blocked; historical and supplier facts are distinct',()=>{
 const r=fixture();
 assert.ok(codes(inspectClaims('index.html','Central Islamic Council of Thailand',r)).includes('CERT_NAME'));
 assert.ok(codes(inspectClaims('en/index.html','<span>HALAL · CERTIFIED</span>',r)).includes('CERT_STATUS'));
 assert.ok(codes(inspectClaims('en/index.html','<meta content="EED HALAL is halal certified">',r)).includes('CERT_STATUS'));
 assert.deepEqual(inspectClaims('en/halal-cert.html','Previous certificate record; please check current documentation. Meat must come from halal-certified sources.',r),[]);
 r.business.halalCertificateRecordStatus='verified_current';
 assert.ok(codes(inspectCanonical(r)).includes('CERT_EVIDENCE'));
});
test('deposit mismatch is detected alongside valid terms',()=>{
 assert.deepEqual(inspectClaims('faq.html','มัดจำ 50% / deposit 50%',fixture()),[]);
 assert.ok(codes(inspectClaims('faq.html','Deposit 50%. Deposit 30%.',fixture())).includes('DEPOSIT'));
});
test('Food Only checks five language pages and catches a changed sum, unit, terms and missing block',()=>{
 const r=JSON.parse(read('data/business-rules.json'));
 for(const lang of LANGS){
  const f=(lang==='th'?'':lang+'/')+'food-only.html',html=read(f);
  assert.deepEqual(inspectFoodPricing(f,html,lang,r),[],f);
  assert.deepEqual(inspectFoodPricing(f,html.replaceAll('\r\n','\n').replaceAll('\n','\r\n'),lang,r),[],f+' CRLF');
  assert.ok(codes(inspectFoodPricing(f,html.replace('<bdi>265</bdi>','<bdi>270</bdi>'),lang,r)).includes('FOOD_PRICE'),f);
  assert.ok(codes(inspectFoodPricing(f,html.replace('<bdi>200</bdi> <small>','<bdi>200</bdi> <small>WRONG UNIT '),lang,r)).includes('FOOD_DRIFT'),f);
  assert.ok(codes(inspectFoodPricing(f,html.replace('FOOD-ONLY-PRICING:START','REMOVED'),lang,r)).includes('FOOD_BLOCK'),f);
 }
});
test('gate is wired into local, PR, Pages and menu worktree release checks',()=>{
 const gate='scripts/check-content-consistency.mjs';
 assert.ok(CHECKS.some(x=>x.script===gate));
 assert.ok(WORKTREE_GATES.some(x=>x.cmd===gate));
 for(const f of ['.github/workflows/pages.yml','.github/workflows/system-data-check.yml','DEPLOY.md'])assert.ok(read(f).includes('node '+gate),f);
});
test('real-site CLI fails closed if its inventory has findings and succeeds only when clean',async()=>{
 const result=await checkContentConsistency(ROOT);
 assert.ok(result.pages>=100);
 const child=spawnSync(process.execPath,['scripts/check-content-consistency.mjs'],{cwd:ROOT,encoding:'utf8'});
 assert.equal(child.status,result.issues.length?1:0,child.stderr);
 if(result.issues.length)assert.match(child.stderr,/RELEASE BLOCKED/);
});

test('one canonical price change recalculates all five pages and AI rates; old pages are rejected',()=>{
 const r=fixture();r.services.foodOnly.rates.cooking[0]=210;
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 for(const lang of LANGS){const file=(lang==='th'?'':lang+'/')+'food-only.html';const old=read(file);assert.ok(codes(inspectFoodPricing(file,old,lang,r)).includes('FOOD_PRICE'));const next=patchFoodOnlyPricing(old,lang,esc,r);assert.match(next,/<bdi>310<\/bdi>/);assert.match(next,/1[,.]550/);assert.deepEqual(inspectFoodPricing(file,next,lang,r),[]);}
 assert.match(renderFoodOnlyKnowledge({...r,urls:{foodOnly:'https://eedhalal.com/food-only.html'}}),/Fried chicken 310/);
});

test('legacy per-menu claims cannot hide behind alternate wording',()=>{
 const r=fixture();
 for(const claim of ['Thai menus have a 5-box minimum per menu','Thai menus at 5 boxes/menu','per-menu minimums: Thai from 5 boxes, Indian from 10 boxes per menu','minimum 5 boxes per Thai menu']){
   assert.ok(codes(inspectClaims('en/blog/halal-box.html',claim,r)).includes('MINIMUM'),claim);
 }
 assert.deepEqual(inspectClaims('en/blog/halal-box.html','Thai menus at a minimum of 10 boxes per menu and Indian menus at a minimum of 10 boxes per menu.',r),[]);
});

test('Food Only discovery copy and resale FAQ are consistent across all five languages',()=>{
 const rules=JSON.parse(read('data/business-rules.json'));
 for(const lang of LANGS){const file=(lang==='th'?'':lang+'/')+'food-only.html',html=read(file);
 const title=/<title>([^<]*)<\/title>/.exec(html)[1];const description=/<meta name="description" content="([^"]*)">/.exec(html)[1];
 assert.match(title,lang==='th'?/ขายส่ง/:lang==='en'?/Wholesale/:lang==='ms'?/Borong/:lang==='id'?/Grosir/:/بالجملة/);
 assert.ok(html.includes('<meta property="og:title" content="'+title+'">'));assert.ok(html.includes('<meta property="og:description" content="'+description+'">'));
 const faq=/<section id="food-only-faq"[\s\S]*?<\/section>/.exec(html)?.[0];assert.ok(faq,file);assert.equal((faq.match(/<h3>/g)||[]).length,5);
 const graph=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])['@graph']||[]);const page=graph.find(n=>n['@type']==='WebPage');assert.equal(page.name,title);assert.equal(page.description,description);
 assert.deepEqual(inspectFoodPricing(file,html,lang,rules),[],file);
 }
});

test('English catering and buffet pages distinguish purchase intent and match canonical facts',()=>{
 const r=JSON.parse(read('data/business-rules.json')),b=r.services.buffet;
 for(const file of ['en/catering.html','en/buffet.html']){
  const h=read(file),title=/<title>([^<]*)<\/title>/.exec(h)[1],desc=/<meta name="description" content="([^"]*)">/.exec(h)[1];
  assert.ok(h.includes('<meta property="og:title" content="'+title+'">'));
  assert.ok(h.includes('<meta property="og:description" content="'+desc+'">'));
  const g=[...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])['@graph']||[]);
  const page=g.find(n=>n['@type']==='WebPage');assert.equal(page.name,title);assert.equal(page.description,desc);
  assert.ok(!/We compare 6 services|Hub for 2 halal catering formats/.test(h));
  if(file.includes('buffet')){assert.ok(title.includes('Halal Buffet Catering in Bangkok'));assert.ok(title.includes('Custom Event Quotations'));assert.ok(desc.includes('Minimum '+b.minimumGuests+' guests'));assert.ok(!/href="\.\.\/(catering|halal-cert)\.html"/.test(h));}
  else {assert.ok(title.includes('Halal Catering Bangkok'));assert.equal(g.find(n=>n['@type']==='CollectionPage').mainEntity.itemListElement.length,r.positioning.servicePriority.length);assert.ok(!/<h1[^>]*>[^<]*30\+ Guests/.test(h));}
 }
});

test('buffet pages explain quote factors instead of unverified fixed estimates',()=>{
 const rules=JSON.parse(read('data/business-rules.json')),b=rules.services.buffet;
 assert.equal(b.pricingModel,'byQuotation');
 assert.equal(b.priceFrom,null);
 assert.deepEqual(b.priceTiers,[]);
 for(const file of ['buffet.html','en/buffet.html']){
  const h=read(file),en=file.startsWith('en/');
  const block=h.match(/<!-- BUSINESS-RULES:BUFFET-ESTIMATES -->([\s\S]*?)<!-- \/BUSINESS-RULES:BUFFET-ESTIMATES -->/)[1];
  assert.ok(block.includes(en?'Guest count':'จำนวนแขก'));
  assert.ok(block.includes(en?'Equipment':'อุปกรณ์'));
  assert.doesNotMatch(block,/\d+\s*(?:THB|บาท)/);
  assert.ok(h.includes('catering-brief.html?service=buffet'));
  assert.doesNotMatch(h,/buffet-menu-[a-z]+\.jpg|choose from 9 categories|เลือกได้ 9 หมวด/i);
 }
});

test('V2 registry mode displays verified rate tables and menu names without menu prices across languages',()=>{
 const r=JSON.parse(read('data/business-rules.json')), rates=r.services.foodOnly.rates;
 assert.equal(rates.source,'v2Registry');
 assert.deepEqual(rates.verifiedExamplePrices,[300,515,515,null,null,null,915]);
 for(const lang of LANGS){
  const f=(lang==='th'?'':lang+'/')+'food-only.html';
  const block=read(f).match(/<!-- FOOD-ONLY-PRICING:START -->([\s\S]*?)<!-- FOOD-ONLY-PRICING:END -->/)[1];
  assert.deepEqual([...block.matchAll(/<bdi>(\d+)<\/bdi>/g)].map(m=>Number(m[1])),[200,265,290,330,400,665,100,250,200,400,320,320,140]);
 for(const name of rates.menuNames[lang])assert.ok(block.includes(name.replaceAll('&','&amp;')),name);
 }
 const broken=structuredClone(r);broken.services.foodOnly.rates.verifiedExamplePrices[0]=null;
 assert.ok(codes(inspectCanonical(broken)).includes('FOOD_CONTRACT'));
});
