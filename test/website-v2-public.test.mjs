import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
for(const prefix of ['', 'en/']) {
  test(prefix+'home retains both customer journeys and four provided services',()=>{
    const html=read(prefix+'index.html');
    assert.equal((html.match(/class="hm-audience-card"/g)||[]).length,2);
    assert.deepEqual([...html.matchAll(/class="catering-fact-card" data-service="([^"]+)"/g)].map(m=>m[1]),['buffet','mealBox','foodOnly','snackBox']);
    for(const dest of ['popular-menu.html','corporate.html','food-only.html','catering-brief.html'])assert.ok(html.includes('href="/'+prefix+dest+'"'),dest);
    assert.doesNotMatch(html,/href="[^"]*(?:table-service|set-menu)\.html"/);
  });
  test(prefix+'quote channels are available and form offers four active services',()=>{
    const html=read(prefix+'catering-brief.html');
    assert.deepEqual([...html.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]),['buffet','mealBox','foodOnly','snackBox']);
    assert.match(html,/type="submit" value="line"/);assert.match(html,/type="submit" value="email"/);
  });
}
for(const channel of ['line','email']){
  test('quote '+channel+' prepares a draft without putting customer details into analytics',()=>{
    const handlers={};
    const service={options:[{value:''},{value:'mealBox'}],value:'',selectedOptions:[{textContent:'Halal Meal Boxes'}]};
    const form={dataset:{locale:'en'},elements:{service,date:{}},addEventListener:(event,cb)=>handlers[event]=cb,checkValidity:()=>true};
    const values={quantity:'25',date:'2027-01-10',location:'Test Hotel',name:'Private Customer',note:'Test note'};
    const window={location:{search:'?service=mealBox',href:''},dataLayer:[]};
    const scope={document:{getElementById:()=>form},window,URLSearchParams,FormData:class {get(k){return values[k]}},setTimeout:fn=>fn(),encodeURIComponent};
    vm.runInNewContext(read('js/catering-brief.js'),scope);
    assert.equal(service.value,'mealBox');
    handlers.submit({preventDefault(){},submitter:{value:channel}});
    assert.ok(window.location.href.startsWith(channel==='email'?'mailto:eedh23113@gmail.com?':'https://line.me/R/oaMessage/'));
    assert.ok(decodeURIComponent(window.location.href).includes('Private Customer'));
    const event=JSON.parse(JSON.stringify(window.dataLayer[0]));
    assert.deepEqual(event,{event:'quote_form_submit_intent',service_group:'mealBox',language:'en',form_id:'catering_brief',contact_channel:channel});
  });
}

const foodOnlyLocales={th:'/food-only.html',en:'/en/food-only.html',ms:'/ms/food-only.html',id:'/id/food-only.html',ar:'/ar/food-only.html'};
for(const [locale,url] of Object.entries(foodOnlyLocales)){
  test(locale+' Food Only page links all five languages and genuine customer reviews',()=>{
    const html=read(url.slice(1));
    for(const [lang,dest] of Object.entries(foodOnlyLocales)){
      assert.ok(html.includes('hreflang="'+lang+'" href="https://eedhalal.com'+dest+'"'),lang);
      assert.ok(html.includes('href="'+dest+'" lang="'+lang+'"'),dest);
    }
    assert.match(html,/href="\/(?:en\/)?reviews\.html"/);
    if(!['th','en'].includes(locale)){
      assert.match(html,new RegExp('<html lang="'+locale+'" dir="'+(locale==='ar'?'rtl':'ltr')+'"'));
      assert.match(html,new RegExp('data-locale="'+locale+'"'));
      assert.deepEqual([...html.matchAll(/<option value="([^"]+)"(?: selected)?>/g)].map(m=>m[1]),['buffet','mealBox','foodOnly','snackBox']);
      assert.match(html,/<option value="foodOnly" selected>/);
      assert.match(html,/type="submit" value="line"/);
      assert.match(html,/type="submit" value="email"/);
    }
  });
}
for(const locale of ['ms','id','ar'])for(const channel of ['line','email']){
  test(locale+' '+channel+' quotation prepares an English draft and records locale only',()=>{
    const handlers={};
    const service={options:[{value:''},{value:'foodOnly'}],value:'foodOnly',selectedOptions:[{textContent:'Localized service label'}]};
    const form={dataset:{locale},elements:{service,date:{}},addEventListener:(event,cb)=>handlers[event]=cb,checkValidity:()=>true};
    const values={quantity:'45',date:'2027-01-10',location:'Test Hotel',name:'Private Contact'};
    const window={location:{search:'',href:''},dataLayer:[]};
    const scope={document:{getElementById:()=>form},window,URLSearchParams,FormData:class {get(k){return values[k]}},setTimeout:fn=>fn(),encodeURIComponent};
    vm.runInNewContext(read('js/catering-brief.js'),scope);
    handlers.submit({preventDefault(){},submitter:{value:channel}});
    assert.ok(window.location.href.startsWith(channel==='email'?'mailto:':'https://line.me/R/oaMessage/'));
    assert.ok(decodeURIComponent(window.location.href).includes('Service: Halal Food Only'));
    assert.ok(decodeURIComponent(window.location.href).includes('Private Contact'));
    assert.deepEqual(JSON.parse(JSON.stringify(window.dataLayer[0])),{event:'quote_form_submit_intent',service_group:'foodOnly',language:locale,form_id:'catering_brief',contact_channel:channel});
  });
}

for(const locale of ['ms','id','ar']){
  test(locale+' international header matches the shared site header and provides all language choices',()=>{
    const html=read(locale+'/food-only.html');
    const header=html.match(/<header class="site-header" data-international-header>[\s\S]*?<\/header>/)[0];
    for(const cls of ['header-inner','logo-link','logo-img','logo-text','logo-title','cicot-badge','nav-desktop','nav-actions','v2-language-switch','btn btn-gold v2-quote-button','mobile-toggle','mobile-menu']){
      assert.ok(header.includes('class="'+cls+'"')||header.includes('class="'+cls+' '),cls);
    }
    assert.match(header,/<nav class="mobile-menu" id="mobileMenu"[^>]* hidden>/);
    const navs=[...header.matchAll(/<nav class="(?:nav-desktop|mobile-menu)"[^>]*>([\s\S]*?)<\/nav>/g)].map(m=>m[1]);
    assert.equal(navs.length,2);
    for(const nav of navs){
      const hrefs=[...nav.matchAll(/<a class="(?:nav|mobile)-(?:link|dropdown-item)" href="([^"]+)"/g)].map(m=>m[1]);
      assert.deepEqual(hrefs,['/'+locale+'/index.html','/en/about.html','/en/story.html','/en/reviews.html','/en/buffet.html','/en/corporate.html','/'+locale+'/food-only.html','/en/snack-box.html','/'+locale+'/popular-menu.html','/'+locale+'/mealbox-builder.html','/'+locale+'/portfolio.html','/'+locale+'/blog/index.html','/'+locale+'/contact.html']);
      assert.equal((nav.match(/class="(?:nav|mobile)-dropdown-item"/g)||[]).length,9);
      assert.ok(nav.includes('href="/'+locale+'/food-only.html" aria-current="page"'));
    }
    assert.equal((header.match(/href="#brief" class="btn btn-gold v2-quote-button"/g)||[]).length,2);
    for(const [lang,dest] of Object.entries(foodOnlyLocales)){
      assert.ok(header.includes('href="'+dest+'" lang="'+lang+'" hreflang="'+lang+'"'),lang);
    }
    assert.match(html,/class="urgency-banner banner-default"/);
    assert.match(html,/class="urgency-close"/);
    assert.match(html,/<script src="\/js\/main.js" defer><\/script>/);
  });
}

for (const page of ['popular-menu.html','contact.html']) for (const lang of ['th','en','ms','id','ar']) {
  test(lang+' '+page+' has reciprocal locale links',()=>{
    const prefix=lang==='th'?'':lang+'/';
    const html=read(prefix+page);
    for(const peer of ['th','en','ms','id','ar']){
      const dst='/'+(peer==='th'?'':peer+'/')+page;
      assert.ok(html.includes('hreflang="'+peer+'" href="https://eedhalal.com'+dst+'"'),peer);
      assert.ok(html.includes('href="'+dst+'" lang="'+peer+'"'),dst);
    }
    if(['ms','id','ar'].includes(lang)){
      assert.match(html,new RegExp('<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"'));
      const header=html.match(/<header class="site-header" data-international-header>[\s\S]*?<\/header>/)[0];
      for(const dest of ['food-only.html','popular-menu.html','contact.html']) assert.ok(header.includes('href="/'+lang+'/'+dest+'"'),dest);
      if(page==='contact.html'){
        assert.ok(html.includes('data-locale="'+lang+'"'));
        assert.match(html,/type="submit" value="email"/);
        assert.match(html,/type="submit" value="line"/);
      }
    }
  });
}
test('international meal box pages use the canonical catalogue IDs and prices',async()=>{
  const {loadCatalogue}=await import('../scripts/popular-menu-page.mjs');
  const catalogue=await loadCatalogue();
  for(const lang of ['ms','id','ar']){
    const html=read(lang+'/popular-menu.html');
    const actual=[...html.matchAll(/data-menu-id="([^"]+)" data-price="([^"]*)"/g)].map(m=>[m[1],m[2]]).sort();
    const expected=catalogue.items.map(item=>[String(item.id),String(item.price??'')]).sort();
    assert.deepEqual(actual,expected,lang);
    assert.ok(html.includes('href="/'+lang+'/contact.html?service=mealBox&amp;dish='));
  }
});
test('menu quote link preselects meal boxes and preserves the local dish and ID',()=>{
  const service={options:[{value:''},{value:'mealBox'}],value:''};
  const note={value:''};
  const form={dataset:{locale:'ms'},elements:{service,date:{},note},addEventListener(){}};
  const window={location:{search:'?service=mealBox&dish=Nasi+ayam&menu=135'},dataLayer:[]};
  vm.runInNewContext(read('js/catering-brief.js'),{document:{getElementById:()=>form},window,URLSearchParams});
  assert.equal(service.value,'mealBox');
  assert.equal(note.value,'Nasi ayam [#135]');
});

test('Thai menu uses the shared compact tier layout without losing catalogue entries',async()=>{
  const {loadCatalogue}=await import('../scripts/popular-menu-page.mjs');
  const catalogue=await loadCatalogue();
  const html=read('popular-menu.html');
  assert.match(html,/<main id="main-content" class="pm-easy">/);
  assert.match(html,/class="v2-service-hero pm-easy-hero"/);
  assert.ok(html.indexOf('MENU:TIER-NAV:START')<html.indexOf('MENU:GRID:START'));
  assert.ok(html.indexOf('MENU:GRID:END')<html.indexOf('MENU:HEADCOUNT:START'));
  const actual=[...html.matchAll(/data-menu-id="([^"]+)" data-tier="([^"]+)"/g)].map(m=>[m[1],m[2]]).sort();
  assert.deepEqual(actual,catalogue.items.map(i=>[String(i.id),i.tier]).sort());
  for(const tier of ['classic','signature','executive']){
    const photoItems=catalogue.items.filter(i=>i.tier===tier && i.image && !/logo\.(png|jpg|jpeg|webp)$/i.test(i.image));
    if(photoItems.length){
      assert.ok(html.includes('id="pm-tier-group-'+tier+'" data-menu-tier-group="'+tier+'"'));
      assert.ok(html.includes('href="#pm-tier-group-'+tier+'" data-menu-tier-jump="'+tier+'"'));
    }
  }
  assert.match(html,/class="pm-card-details"/);
});
test('Thai contact retains all original LINE fields in the compact shared form',()=>{
  const html=read('contact.html');
  assert.match(html,/<main id="main-content" class="v2-contact-easy">/);
  assert.match(html,/class="container v2-brief-layout"/);
  const form=html.match(/<form id="brief"[\s\S]*?<\/form>/)[0];
  assert.match(form,/data-line-contact-form/);
  for(const name of ['name','phone','event_date','quantity','location','budget','message'])assert.ok(form.includes('name="'+name+'"'),name);
  assert.match(form,/type="submit"/);
  assert.match(html,/mailto:eedh23113@gmail.com/);
  assert.match(html,/href="\/popular-menu.html"/);
});

test('ongoing anonymized sports catering case is discoverable and accurate in five locales',async()=>{
 const {CASE_DATE,CASE_IMAGE,caseCopy,casePath,foodPath,quotePath}=await import('../scripts/sports-case-study-content.mjs');
 for(const lang of Object.keys(caseCopy)){
  const html=read(casePath(lang).slice(1));
  assert.match(html,/data-case-status="ongoing" data-case-date="2026-12-08"/);
  assert.ok(html.includes(caseCopy[lang].status));
  assert.ok(html.includes('href="'+quotePath(lang)+'"'));
  assert.ok(read(foodPath(lang).slice(1)).includes('href="'+casePath(lang)+'"'));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const article=graph.find(n=>n['@type']==='Article');
  assert.equal(article.inLanguage,lang);
  assert.equal(article.datePublished,CASE_DATE);
  assert.equal(article.dateModified,CASE_DATE);
  assert.equal(article.image,'https://eedhalal.com'+CASE_IMAGE);
  assert.ok(html.includes('src="'+CASE_IMAGE+'"'));
  assert.ok(html.includes('property="og:image" content="https://eedhalal.com'+CASE_IMAGE+'"'));
  assert.ok(html.includes(caseCopy[lang].photoAlt));
  assert.doesNotMatch(html, /<figcaption\b/i, 'no visible case photo caption');
  const image=readFileSync(new URL(CASE_IMAGE.slice(1),root));
  assert.equal(image.subarray(0,4).toString(),'RIFF');
  assert.equal(image.subarray(8,12).toString(),'WEBP');
  assert.ok(image.length<250000,'optimized delivery photo');
  assert.ok(!html.includes('aggregateRating'));
  for(const peer of Object.keys(caseCopy))assert.ok(html.includes('hreflang="'+peer+'" href="https://eedhalal.com'+casePath(peer)+'"'));
  for(const file of ['sitemap.xml','llms.txt','llms-full.md'])assert.ok(read(file).includes('https://eedhalal.com'+casePath(lang)));
 }
});

for(const prefix of ['', 'en/']){
  test(prefix+'growth pages connect high-intent visitors to real work and quote paths',()=>{
    for(const page of ['index.html','catering.html']) assert.ok(read(prefix+page).includes('href="/'+prefix+'sports-team-catering.html"'));
    const blog=read(prefix+'blog/cicot-explained.html');
    const cta=blog.match(/<aside class="v2-section v2-sand"[\s\S]*?<\/aside>/)[0];
    assert.ok(cta.includes('href="/'+prefix+'popular-menu.html"'));
    assert.ok(cta.includes('href="/'+prefix+'catering-brief.html?service=mealBox"'));
    assert.ok(blog.indexOf(cta)<blog.indexOf('<h2>2.'));
  });
}
test('analytics sanitizes URL payloads and enables tracking for international headers',()=>{
  const src=read('js/main.js');
  const code=src.slice(src.indexOf('  function safePageLocation()'),src.indexOf('  function getTextContent'));
  const scope={URL,window:{location:{origin:'https://eedhalal.com',pathname:'/en/catering-brief.html',href:'https://eedhalal.com/en/catering-brief.html?name=Private'}},document:{referrer:'https://example.com/private?email=secret@example.com'}};
  vm.runInNewContext(code,scope);
  assert.equal(scope.safePageLocation(),'https://eedhalal.com/en/catering-brief.html');
  assert.equal(scope.safePageReferrer(),'https://example.com');
  assert.equal(scope.safeTrackingDestination('https://line.me/R/oaMessage/?private%20name'),'line');
  assert.equal(scope.safeTrackingDestination('mailto:office@example.com?body=private'),'email');
  assert.equal(scope.safeTrackingDestination('tel:+66999999999'),'phone');
  assert.equal(scope.safeTrackingDestination('https://eedhalal.com/en/catering-brief.html?name=Private'),'/en/catering-brief.html');
  assert.doesNotMatch(src,/link_url: target\.href|cta_destination: target\.href|page_location: window\.location\.href/);
  assert.match(src,/initInternationalHeader\(\);\s*initTracking\(\);/);
  assert.match(src,/emitTrackingEvent\('quote_form_open'/);
});
test('GA4 blocks collection until consent and removes direct personal metadata',()=>{
  const src=read('js/main.js');
  const code=src.slice(src.indexOf('  function emitTrackingEvent('),src.indexOf('  function initMetaPixel('))+
    src.slice(src.indexOf('  function initGoogleTag()'),src.indexOf('  function initTracking()'));
  const calls=[],loaded=[],layers=[],stored=new Map();
  const window={location:{protocol:'https:',hostname:'eedhalal.com',href:'https://eedhalal.com/ar/food-only.html'},localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},gtag:(...args)=>calls.push(args)};
  const scope={URL,window,document:{documentElement:{lang:'ar'},cookie:'',referrer:''},TRACKING_CONFIG:{ga4MeasurementId:'G-MDKMDGSRZ8'},TRACKING_STATE:{analyticsAllowed:false,ga4Started:false,pageViewSent:false},
    buildTrackingParams:x=>({...x,page_location:'https://eedhalal.com/ar/food-only.html'}),safePageLocation:()=> 'https://eedhalal.com/ar/food-only.html',
    safePageReferrer:()=> 'https://example.com',loadScriptOnce:(...args)=>loaded.push(args), pushDataLayer:(...args)=>layers.push(args)};
  vm.runInNewContext(code,scope);
  scope.initGoogleTag();
  scope.trackQuoteEvent('quote_form_start','mealBox','ar','line');
  assert.equal(loaded.length,0); assert.equal(calls.length,0);
  scope.setAnalyticsChoice('denied',true);
  assert.equal(window['ga-disable-G-MDKMDGSRZ8'],true);
  assert.equal(loaded.length,0); assert.equal(calls.length,0);
  scope.setAnalyticsChoice('granted',true);
  assert.equal(window['ga-disable-G-MDKMDGSRZ8'],false);
  assert.equal(loaded.length,1); assert.match(loaded[0][0],/gtag\/js\?id=G-MDKMDGSRZ8$/);
  assert.equal(calls[0][0],'consent'); assert.equal(calls[0][1],'default'); assert.equal(calls[0][2].analytics_storage,'denied');
  assert.equal(calls[1][2].analytics_storage,'granted'); assert.equal(calls[1][2].ad_storage,'denied');
  assert.equal(calls.find(x=>x[0]==='config')[2].send_page_view,true);
  scope.trackQuoteEvent('quote_form_submit_intent','private customer','private name','private channel');
  const q=calls.find(x=>x[1]==='quote_form_submit_intent')[2];
  assert.equal(q.service_group,'unspecified');assert.equal(q.contact_channel,'unspecified');assert.equal(q.site_language,'ar');
  scope.emitTrackingEvent('lead_line_click',{link_text:'private message',cta_text:'private name',link_url:'line'});
  const lead=calls.find(x=>x[1]==='lead_line_click')[2];
  assert.equal(lead.link_text,undefined);assert.equal(lead.cta_text,undefined);assert.equal(lead.send_to,'G-MDKMDGSRZ8');
  scope.setAnalyticsChoice('denied',true);
  const count=calls.length;scope.trackQuoteEvent('quote_form_submit_intent','mealBox','ar','line');
  assert.equal(calls.length,count);
  scope.setAnalyticsChoice('granted',true);
  assert.equal(loaded.length,1);
  assert.equal(calls.filter(x=>x[1]==='page_view').length,0, 'Google config sends the page view once');
  assert.equal(layers.length,0, 'Do not duplicate gtag events via dataLayer event objects');
  assert.equal(calls.find(x=>x[0]==='set')[1].page_location,'https://eedhalal.com/ar/food-only.html');
  assert.equal(stored.get('eedhalal_analytics_consent_v1'),'granted');
  assert.doesNotMatch(JSON.stringify(calls),/private name|private customer|private channel|private message/);
  window.location.href='https://eedhalal.com/ar/food-only.html?name=private';
  assert.equal(scope.analyticsUrlSafe(),false);
  window.location.href='https://eedhalal.com/ar/food-only.html?service=mealBox';
  assert.equal(scope.analyticsUrlSafe(),true);
  window.location.href='https://eedhalal.com/ar/food-only.html?service=mealBox&dish=private';
  assert.equal(scope.analyticsUrlSafe(),false);
  window.location.href='https://eedhalal.com/ar/food-only.html';
  scope.document.referrer='https://eedhalal.com/ar/food-only.html?name=private';
  assert.equal(scope.analyticsUrlSafe(),false);
});
test('GA4 config and privacy notice are present, including localized consent copy',()=>{
  assert.match(read('js/tracking-config.js'),/ga4MeasurementId: 'G-MDKMDGSRZ8'/);
  for(const locale of ['th','en','ms','id','ar']) assert.match(read('js/main.js'),new RegExp('    '+locale+': \\{ message:'));
  for(const p of ['privacy.html','en/privacy.html']) {
    assert.match(read(p),/id="analytics"/);
    assert.match(read(p),/https:\/\/policies.google.com\/technologies\/partner-sites/);
  }
});

test('standard Thai and English headers render all five language choices with real destinations', () => {
  const source = read('js/main.js');
  const helpers = source.slice(source.indexOf('  var NAV_LANGUAGES'), source.indexOf('  function getNavHTML()'));
  assert.ok(helpers.includes('function desktopLanguageHTML()'));
  const languages = ['th','en','ms','id','ar'];
  for (const prefix of ['', 'en/']) {
    for (const page of ['index.html','food-only.html','popular-menu.html','contact.html','corporate.html','catering-brief.html','blog/cicot-explained.html']) {
      const html = read(prefix + page);
      const links = [...html.matchAll(/<link\b[^>]*>/g)].map(x=>x[0]);
      const document = {querySelector(selector) {
        const attrs = [...selector.matchAll(/\[([^=]+)="([^"]+)"\]/g)];
        const link = links.find(l=>attrs.every(a=>l.includes(a[1]+'="'+a[2]+'"')));
        return link ? {href:link.match(/href="([^"]+)"/)[1]} : null;
      }};
      const ctx = {document, URL, IS_FILE:false, isEN:!!prefix};
      vm.runInNewContext(helpers, ctx);
      for (const name of ['desktopLanguageHTML','mobileLanguageHTML']) {
        const markup = ctx[name]();
        const entries = [...markup.matchAll(/<a[^>]*href="([^"]+)"[^>]*hreflang="([^"]+)"[^>]*>/g)];
        assert.deepEqual(entries.map(x=>x[2]),languages, prefix+page+' '+name);
        assert.equal(entries.filter(x=>x[0].includes('aria-current="page"')).length,1);
        for(const entry of entries) {
          const path = entry[1].split('#')[0];
          assert.ok(read(path==='/'?'index.html':path.slice(1)).length>0, entry[1]);
          const alt = document.querySelector('link[rel="alternate"][hreflang="'+entry[2]+'"]');
          if (alt) assert.equal(entry[1],new URL(alt.href).pathname);
          if (entry[1].endsWith('#brief')) assert.ok(read(path.slice(1)).includes('id="brief"'));
        }
      }
    }
  }
  assert.equal((source.match(/' \+ desktopLanguageHTML\(\) \+ '/g)||[]).length,2);
  assert.equal((source.match(/' \+ mobileLanguageHTML\(\) \+ '/g)||[]).length,2);
});

test('all five homepages link reciprocal localized homepages, and international homes show four service groups',()=>{
 const locales={th:'/',en:'/en/index.html',ms:'/ms/index.html',id:'/id/index.html',ar:'/ar/index.html'};
 for(const [lang,url] of Object.entries(locales)){
  const html=read(url==='/'?'index.html':url.slice(1));
  for(const [peer,href] of Object.entries(locales)) assert.ok(html.includes('hreflang="'+peer+'" href="https://eedhalal.com'+href+'"'),lang+' '+peer);
  if(['ms','id','ar'].includes(lang)){
   assert.match(html,new RegExp('<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"'));
   assert.deepEqual([...html.matchAll(/<article data-service="([^"]+)"/g)].map(x=>x[1]),['buffet','mealBox','foodOnly','snackBox']);
   assert.ok(html.includes('href="/'+lang+'/index.html" class="logo-link"'));
   assert.equal((html.match(/<div class="eed-flow-quote"><a class="btn btn-primary" href="#brief">/g)||[]).length,1,'one quote action for the four services');
   for(const service of ['buffet','mealBox','foodOnly','snackBox']) assert.ok(!html.includes('/'+lang+'/contact.html?service='+service+'#brief'),'no duplicate per-card quote action');
   assert.ok(html.includes('data-locale="'+lang+'"'));
   assert.ok(html.includes('href="/'+lang+'/sports-team-catering.html"'));
   assert.ok(!html.includes('<option value="foodOnly" selected>'));
   assert.ok(read('sitemap.xml').includes('<loc>https://eedhalal.com'+url+'</loc>'));
  }
 }
});

test('customer-facing copy avoids system language and obsolete service sales on sitemap pages',()=>{
 const urls=[...read('sitemap.xml').matchAll(/<loc>(https:\/\/eedhalal\.com\/[^<]*)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
 assert.ok(urls.length>=107);
 const forbidden=/ราคาแสดงบนเว็บ|รายการที่ active|ชุดที่ราคาถูกที่สุดในระดับ|ยังไม่มีรายการที่เปิดขาย|ข้อมูลถูกดึงจากฐานข้อมูล|คำถามที่พบบ่อย about|เมนูที่เปิดขายอยู่|Covering Every Corner|halal certificate you can look up|อาหารชุด \(Set Menu\)|รับรองด้วยสอบถาม|previous previous document/i;
 for(const p of urls){
  const html=read(p==='/'?'index.html':p.slice(1));
  const text=html.replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
  assert.doesNotMatch(text,forbidden,p);
  if(p.startsWith('/ar/'))assert.doesNotMatch(text,/وجبات (?:فردية )?معلبة|الوجبات الحلال المعلبة/,p);
 }
 for(const lang of ['', 'en/'])for(const area of ['donmueang','huaykwang','ladprao','latkrabang','rama3','sukhumvit','sathorn','silom']){
  const html=read(lang+area+'.html');
  const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  assert.ok(h1&&h1.length<=95,lang+area+' readable headline');
 }
 assert.ok(read('js/main.js').includes('อาหารฮาลาลพร้อมส่ง</a>'));
});

test('both article indexes render the shared navigation and language menu',()=>{for(const f of ['blog/index.html','en/blog/index.html']){const h=read(f);assert.match(h,/<div id="nav"><\/div>/);assert.doesNotMatch(h,/<div id="header"><\/div>/);}});

test('Food Only uses the owner-provided crispy dory image in all five service pages and shared service cards',()=>{
 const img='/img/food-only-crispy-dory.webp';
 const binary=readFileSync(new URL(img.slice(1),root));
 assert.equal(binary.slice(0,4).toString(),'RIFF');
 assert.equal(binary.slice(8,12).toString(),'WEBP');
 assert.equal(binary.length,225432);
 for(const lang of ['', 'en/', 'ms/', 'id/', 'ar/']){
   const html=read(lang+'food-only.html');
   const fig=html.match(/<figure class="v2-food-photo">[\s\S]*?<\/figure>/)?.[0];
   assert.ok(fig?.includes('src="'+img+'"'),lang);
   assert.match(fig,/width="1254" height="1254"/);
   assert.match(fig,/alt="[^"]+"/);
   assert.ok(html.includes('property="og:image" content="https://eedhalal.com'+img+'"'),lang);
   assert.ok(html.includes('property="og:image:alt"'),lang);
 }
 for(const lang of ['', 'en/'])for(const page of ['index.html','catering.html']){
   const card=read(lang+page).match(/<article class="catering-fact-card" data-service="foodOnly">[\s\S]*?<\/article>/)?.[0];
   assert.ok(card?.includes('src="'+img+'"'),lang+page);
 }
 for(const lang of ['ms/','id/','ar/']){
   const card=read(lang+'index.html').match(/<article data-service="foodOnly">[\s\S]*?<\/article>/)?.[0];
   assert.ok(card?.includes('src="'+img+'"'),lang+' localized home Food Only card');
   for(const page of ['popular-menu.html','contact.html'])assert.ok(!read(lang+page).includes(img),lang+page+' keep unrelated image');
 }
});

test('Buffet service uses the original guest-serving photo and preserves the people in its crop',()=>{
 const img='/img/buffet-guests-serving.webp';
 const binary=readFileSync(new URL(img.slice(1),root));
 assert.equal(binary.slice(0,4).toString(),'RIFF');
 assert.equal(binary.slice(8,12).toString(),'WEBP');
 assert.equal(binary.length,171418);
 for(const lang of ['', 'en/']){
  const page=read(lang+'buffet.html');
  const hero=page.match(/<div class="catering-hero-image buffet-guests-hero">[\s\S]*?<\/div>/)?.[0];
  assert.ok(hero?.includes('img/buffet-guests-serving.webp'),lang);
  assert.match(hero,/width="1024" height="1536"/);
  assert.ok(page.includes('property="og:image" content="https://eedhalal.com'+img+'"'),lang);
  for(const f of ['index.html','catering.html']){
   const html=read(lang+f);
   const card=html.match(/<article class="catering-fact-card" data-service="buffet">[\s\S]*?<\/article>/)?.[0];
   assert.ok(card?.includes('src="'+img+'"'),lang+f);
   assert.match(card,/width="1024" height="1536"/);
   assert.ok(html.includes('/img/food-only-crispy-dory.webp'),lang+f);
  }
 }
 assert.ok(read('css/style.css').includes('.catering-fact-card[data-service="buffet"] .service-card-image img,.buffet-guests-hero img{object-position:center 20%;}'));
});
