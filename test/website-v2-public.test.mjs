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
  test(locale+' international header includes complete responsive navigation and truthful language links',()=>{
    const header=read(locale+'/food-only.html').match(/<header class="v2-international-header">[\s\S]*?<\/header>/)[0];
    assert.match(header,/<details class="v2-int-nav-mobile"><summary>/);
    assert.match(header,/<div class="v2-int-nav-desktop">/);
    const navs=[...header.matchAll(/<nav class="v2-int-primary-nav"[^>]*>([\s\S]*?)<\/nav>/g)].map(m=>m[1]);
    assert.equal(navs.length,2);
    assert.equal(navs[0],navs[1]);
    for(const nav of navs){
      const hrefs=[...nav.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1]);
      assert.deepEqual(hrefs,['/en/index.html','/en/buffet.html','/en/corporate.html','#main-content','/en/snack-box.html','/en/popular-menu.html','/en/reviews.html','/en/about.html']);
      assert.equal((nav.match(/hreflang="en"/g)||[]).length,7);
      assert.match(nav,/<a href="#main-content" aria-current="page">/);
      assert.equal((nav.match(/class="v2-int-en" lang="en"/g)||[]).length,7);
    }
  });
}
