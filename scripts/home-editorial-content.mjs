import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(readFileSync(path.join(root,'data/home-editorial-copy.json'),'utf8'));
export const editorialLocales=['th','en','ms','id','ar'];
export const articleSlugs=['indonesia-eid-ketupat','malaysia-ramadan-bazaar','iftar-shared-traditions'];
const e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pre=lang=>lang==='th'?'':'/'+lang;
const loc=(lang,p)=>pre(lang)+'/'+p;
const t=(lang,key)=>lang==='th'?key:(data[lang]?.[key]??(()=>{throw Error('Missing editorial translation: '+lang+': '+key)})());
const customerReferences=[["Orbit Design Studio","/img/customer-references/orbit-design-studio.png"],["COT","/img/customer-references/cot.png"],["GCME","/img/customer-references/gcme.png"],["Top Products Supply","/img/customer-references/top-products-supply.png"],["Camillian Hospital","/img/customer-references/camillian-hospital.png"],["TRIS Corporation","/img/customer-references/tris-corporation.svg"],["TDH Dental","/img/customer-references/tdh-dental.png"],["Football Asia","/img/customer-references/football-asia.png"],["Alpha International Basketball Academy","/img/customer-references/alpha-international-basketball-academy.svg"],["JAGOTA","/img/customer-references/jagota.png"],["SPC SAHAPAT","/img/customer-references/spc-sahapat.png"],["Innovate AI","/img/customer-references/innovate-ai.png"],["The Team Entertainment","/img/customer-references/the-team-entertainment.png"],["Mitr","/img/customer-references/mitr.png"],["Sleep Society of Thailand","/img/customer-references/sleep-society-of-thailand.png"]];
const customerHead={th:'ลูกค้าองค์กรที่เคยใช้บริการ',en:'Organizations we have served',ms:'Organisasi yang pernah kami layani',id:'Organisasi yang pernah kami layani',ar:'مؤسسات سبق أن خدمناها'};
const pauseLabel={th:'หยุดเลื่อนโลโก้',en:'Pause logo scrolling',ms:'Jeda tatal logo',id:'Jeda gulir logo',ar:'إيقاف تمرير الشعارات'};
const playLabel={th:'เริ่มเลื่อนโลโก้',en:'Play logo scrolling',ms:'Mainkan tatal logo',id:'Putar gulir logo',ar:'تشغيل تمرير الشعارات'};
export function marqueeHomeAssets(html){return html.replace(/\s*<link rel="stylesheet" href="\/css\/customer-marquee.css[^"]*">/g,'').replace(/\s*<script src="\/js\/customer-marquee.js[^"]*" defer><\/script>/g,'').replace('</head>','\n<link rel="stylesheet" href="/css/customer-marquee.css?v=20261230-2">\n<script src="/js/customer-marquee.js?v=20261230-2" defer></script>\n</head>');}
function customerMarquee(lang){
 const logos=(hidden=false)=>'<div class="eed-reference-group"'+(hidden?' aria-hidden="true"':'')+'>'+customerReferences.map(([name,src])=>'<img src="'+e(src)+'" alt="'+(hidden?'':e(name))+'" width="144" height="72" decoding="async">').join('')+'</div>';
 return '<section id="customer-references" class="eed-flow-block eed-reference-strip"><div class="eed-flow-inner"><h2>'+e(customerHead[lang])+'</h2><button type="button" class="eed-reference-control" aria-label="'+e(pauseLabel[lang])+'" title="'+e(pauseLabel[lang])+'" data-pause="'+e(pauseLabel[lang])+'" data-play="'+e(playLabel[lang])+'" hidden><span aria-hidden="true">Ⅱ</span></button><div class="eed-reference-window" dir="ltr"><div class="eed-reference-track">'+logos()+logos(true)+'</div></div></div></section>';
}
const homeExtras={th:'ข้อมูลบริการเพิ่มเติม',en:'More service information',ms:'Maklumat perkhidmatan lanjut',id:'Informasi layanan lainnya',ar:'معلومات إضافية عن الخدمات'};
const blogNames={th:'บทความ',en:'Articles',ms:'Artikel',id:'Artikel',ar:'المقالات'};
const refNames={th:'แหล่งอ้างอิง',en:'References',ms:'Rujukan',id:'Referensi',ar:'المراجع'};
const homeNames={th:'หน้าแรก',en:'Home',ms:'Laman utama',id:'Beranda',ar:'الرئيسية'};
const menu='ดูบทความทั้งหมด →', readmore='อ่านบทความนี้ →';
const photos={what:['/img/live-cooking-station.jpg','/img/489993133_1254282319750167_8536899620574475862_n.jpg'],who:'/img/chef-profile.jpg',celebrate:['/img/762433728_1499074935354906_744237269080271220_n.jpg','/img/519631691_1335671818277883_1786229444514981729_n.jpg','/img/572476627_1432240838620980_5464964801391252919_n.jpg']};
const img=(src,alt,cls='')=>'<img'+(cls?' class="'+cls+'"':'')+' src="'+e(src)+'" alt="'+e(alt)+'" loading="lazy" decoding="async">';
const text=(lang,eyebrow,title,paras)=>'<p class="eed-flow-label">'+e(t(lang,eyebrow))+'</p><h2>'+e(t(lang,title))+'</h2>'+paras.map(p=>'<p>'+e(t(lang,p))+'</p>').join('');
const link=(href,txt,clazz='eed-flow-link')=>'<a class="'+clazz+'" href="'+e(href)+'">'+e(txt)+'</a>';
const heading=(lang,eyebrow,title,paras)=>'<div class="eed-flow-heading">'+text(lang,eyebrow,title,paras)+'</div>';
const aData=(lang,slug)=>{const item=data.articles?.[slug]; if(!item)throw Error('Missing article '+slug);const local=item[lang]??item.locales?.[lang];if(!local)throw Error('Missing article locale '+lang+' '+slug);return {...item,...local};};
const articlePath=(lang,slug)=>loc(lang,'blog/'+slug+'.html');
const photoAlteration={th:'ปรับขนาดภาพเพื่อแสดงผลและครอบเฉพาะการจัดวางบนหน้าเว็บ',en:'Resized for display; cropped only in page layout',ms:'Saiz diubah untuk paparan; pemangkasan hanya pada susun atur halaman',id:'Diubah ukurannya untuk tampilan; pemotongan hanya pada tata letak halaman',ar:'تم تغيير الحجم للعرض؛ والقص لملاءمة تخطيط الصفحة فقط'};
function credit(a,lang){return '<div class="eed-editorial-credit"><a href="'+e(a.sourceUrl)+'">'+e(a.originalTitle)+' — '+e(a.credit)+'</a> · <a href="'+e(a.licenseUrl)+'">'+e(a.license||'CC BY-SA 4.0')+'</a> · '+e(photoAlteration[lang])+'</div>';}
export function renderCards(lang){return '<div class="eed-flow-blog-grid">'+articleSlugs.map(slug=>{const a=aData(lang,slug),url=articlePath(lang,slug);return '<article class="eed-flow-blog-card"><a href="'+e(url)+'">'+img(a.cover,a.alt)+'</a>'+credit(a,lang)+'<div><p class="eed-flow-label">'+e(a.category)+'</p><h3><a href="'+e(url)+'">'+e(a.title)+'</a></h3><p>'+e(a.description)+'</p>'+link(url,t(lang,readmore))+'</div></article>';}).join('')+'</div>';}
export function blogIntro(lang){return heading(lang,'Latest Articles / Our Blog','เรื่องราววิถีมุสลิมจากทั่วโลก',['สำรวจอาหารฮาลาล ประเพณี วัฒนธรรม และชีวิตประจำวันของชุมชนมุสลิมทั่วโลก']);}
export function renderHomeFlow(lang,services){
 const isLocal=['th','en'].includes(lang);
 return '<!-- EED:HOME:FLOW START -->\n'+
 '<section id="what-we-do" class="eed-flow-block eed-flow-what"><div class="eed-flow-inner eed-flow-split"><div class="eed-flow-images">'+img(photos.what[0],t(lang,'ทีม EED HALAL เตรียมวัตถุดิบและปรุงอาหารสดหน้างาน'))+img(photos.what[1],t(lang,'ข้าวหมกไก่ที่กำลังจัดใส่กล่องของ EED HALAL'))+'</div><div class="eed-flow-copy">'+text(lang,'What we do','ตั้งใจทำทุกมื้อ เหมือนทำให้คนในครอบครัว',['เราให้ความสำคัญกับวัตถุดิบฮาลาล การปรุงสด และรสชาติในทุกจาน เพราะอาหารที่ดีเริ่มต้นจากความใส่ใจในรายละเอียด','ตั้งแต่เตรียมวัตถุดิบ ปรุงอาหาร ไปจนถึงการจัดปริมาณให้เหมาะกับมื้อ เพื่อให้ผู้รับประทานได้อิ่มอร่อยอย่างสบายใจ'])+'</div></div></section>'+
 '<section id="we-offer-you" class="eed-flow-block eed-flow-service-shell"><div class="eed-flow-inner">'+heading(lang,'We offer you','เลือกอาหารและบริการได้ตามรูปแบบงาน',['4 บริการหลัก ให้เลือกตามจำนวนคน งบประมาณ และวิธีเสิร์ฟ'])+services+'</div></section>'+
 '<section id="who-are-we" class="eed-flow-block eed-flow-who"><div class="eed-flow-inner eed-flow-split"><div class="eed-flow-copy">'+text(lang,'Who are we','จากครัวเล็ก ๆ ของพี่อี๊ด สู่ EED HALAL',['กว่า 40 ปีแห่งสูตรครอบครัว จากร้านอาหารในซอยมเหสักข์ สู่การจัดส่งข้าวกล่องและบริการจัดเลี้ยงฮาลาลสำหรับองค์กร','พี่อี๊ดคือแม่ครัวผู้ก่อตั้ง ผู้ใส่ใจในการเลือกวัตถุดิบ การเตรียมอาหาร และรสชาติในแต่ละจาน'])+link(isLocal?loc(lang,'story.html'):'/en/story.html',t(lang,'อ่านเรื่องราวของเรา →'))+'</div>'+img(photos.who,t(lang,'พี่อี๊ด เชฟและผู้ก่อตั้ง EED HALAL'),'eed-flow-portrait')+'</div></section>'+
 customerMarquee(lang)+
 '<section id="celebrate-in-style" class="eed-flow-block eed-flow-celebrate"><div class="eed-flow-inner">'+heading(lang,'Celebrate in Style','จัดเลี้ยงให้เหมาะกับบรรยากาศงานของคุณ',['ตัวอย่างงานจริงจากทีม EED HALAL ตั้งแต่ไลน์อาหารบุฟเฟต์ ไปจนถึงการปรุงสดและดูแลหน้างาน'])+'<div class="eed-flow-gallery">'+img(photos.celebrate[0],t(lang,'ไลน์อาหารบุฟเฟต์ฮาลาลสำหรับงานเลี้ยง'))+img(photos.celebrate[1],t(lang,'เชฟ EED HALAL ปรุงสดหน้างาน'))+img(photos.celebrate[2],t(lang,'ทีมงาน EED HALAL ดูแลหน้างานจัดเลี้ยงจริง'))+'</div><div class="eed-flow-quote">'+link(isLocal?loc(lang,'catering.html'):'/en/catering.html',t(lang,'ชมบริการและภาพจัดเลี้ยง →'))+'</div></div></section>'+
 '<section id="our-blog" class="eed-flow-block eed-flow-blog"><div class="eed-flow-inner">'+blogIntro(lang)+renderCards(lang)+'<div class="eed-flow-quote">'+link(loc(lang,'blog/index.html'),t(lang,menu))+'</div></div></section>'+
 '\n<!-- EED:HOME:FLOW END -->';
}
export function patchThaiEnglishHome(html,lang){
 const catalog=/<!-- BUSINESS-RULES:CATERING -->[\s\S]*?<!-- \/BUSINESS-RULES:CATERING -->/;
 const block=html.match(catalog)?.[0]; if(!block)throw Error('Missing original service catalog '+lang);
 const flow=/<!-- EED:HOME:FLOW START -->[\s\S]*?<!-- EED:HOME:FLOW END -->/;
 if(flow.test(html))return html.replace(flow,()=>renderHomeFlow(lang,block));
 html=html.replace(catalog,'');
 const hero=/<section class="hm-hero hm-v2-hero"[^>]*>[\s\S]*?<\/section>/;
 const match=html.match(hero); if(!match)throw Error('Missing original hero '+lang);
 const updated=match[0].replace('hm-hero hm-v2-hero','hm-hero hm-v2-hero eed-static-hero');
 html=html.replace(hero,()=>updated+'\n'+renderHomeFlow(lang,block)+'\n');
 // Existing older logos are no longer current-year evidence, so remove the marquee and the old logo thumbnails only.
 html=html.replace(/<section class="client-logos"[^>]*>[\s\S]*?<\/section>/g,'')
 .replace(/^[ \t]*<img\b[^>]*\bsrc="[^"]*\/img\/logos\/logo-[^"]+"[^>]*>[ \t]*\n/gm,'')
 .replace(/<img\b[^>]*\bsrc="[^"]*\/img\/logos\/logo-[^"]+"[^>]*>/g,'');
 const end='<!-- EED:HOME:FLOW END -->',i=html.indexOf(end)+end.length;
 const boundary=lang==='th'?'<!-- BUSINESS-RULES:SERVICE-LINKS -->':'</main>';
 const j=html.indexOf(boundary,i);if(j<0)throw Error('Missing home main boundary '+lang);
 const extras=html.slice(i,j).trim();
 html=html.slice(0,i)+'\n<details class="eed-home-extra"><summary>'+e(homeExtras[lang])+'</summary>\n'+extras+'\n</details>\n'+(lang==='th'?'</main>\n':'')+html.slice(j);
 return html;
}
export function renderInternationalHome(main,lang,serviceHtml){
 const hero=main.match(/^<section class="v2-service-hero">[\s\S]*?<\/section>/)?.[0]; if(!hero)throw Error('International home hero changed '+lang);
 const services=main.match(/<section id="services" class="section v2-section">[\s\S]*?<\/section>/)?.[0];if(!services)throw Error('Missing service block '+lang);
 const brief=main.match(/<section class="v2-brief-section">[\s\S]*?<\/section>$/)?.[0];if(!brief)throw Error('Missing quote form '+lang);
 const original=main.replace(hero,'').replace(services,'').replace(brief,'');
 const origHero=hero.replace('class="v2-service-hero"','class="v2-service-hero eed-static-hero"').replace('src="/img/buffet-menu-pad.jpg"','src="/img/buffet-hero-setup.jpg"');
 return origHero+renderHomeFlow(lang,serviceHtml)+'<details class="eed-home-extra"><summary>'+e(homeExtras[lang])+'</summary>'+original+'</details>'+brief;
}
export function patchBlogIndex(html,lang){
 const block='<!-- EED:EDITORIAL:INDEX START -->\n<section class="eed-flow-block"><div class="eed-flow-inner">'+blogIntro(lang)+renderCards(lang)+'</div></section>\n<!-- EED:EDITORIAL:INDEX END -->';
 const marker=/<!-- EED:EDITORIAL:INDEX START -->[\s\S]*?<!-- EED:EDITORIAL:INDEX END -->/;
 if(marker.test(html))return html.replace(marker,()=>block);
 const main=/<main id="main-content"[^>]*>/;
 if(!main.test(html))throw Error('Missing legacy blog index main '+lang);
 const idx=html.indexOf('</section>',html.indexOf('<h1',html.search(main))); if(idx>=0)return html.slice(0,idx+10)+'\n'+block+'\n'+html.slice(idx+10);return html.replace(main,x=>x+'\n'+block+'\n');
}
export function editorialBody(lang,slug){
 const a=aData(lang,slug), url=articlePath(lang,slug);
 const body='<article class="eed-editorial-detail"><nav class="eed-editorial-breadcrumb" aria-label="'+e(blogNames[lang])+'"><a href="'+e(loc(lang,'index.html'))+'">'+homeNames[lang]+'</a><span aria-hidden="true">›</span><a href="'+e(loc(lang,'blog/index.html'))+'">'+blogNames[lang]+'</a></nav><p class="eed-flow-label">'+e(a.category)+'</p><h1>'+e(a.title)+'</h1><p class="eed-editorial-deck">'+e(a.description)+'</p><figure class="eed-editorial-cover">'+img(a.cover,a.alt)+credit(a,lang)+'</figure>'+a.paragraphs.map(p=>'<p>'+e(p)+'</p>').join('')+'<h2>'+refNames[lang]+'</h2><ul>'+a.references.map(ref=>'<li><a href="'+e(ref.url)+'">'+e(ref.title)+'</a></li>').join('')+'</ul>'+link(loc(lang,'blog/index.html'),blogNames[lang])+'</article>';
 return {title:a.title,description:a.description,image:a.cover,body,url};
}
export function editorialIndex(lang){return {title:t(lang,'เรื่องราววิถีมุสลิมจากทั่วโลก'),description:t(lang,'สำรวจอาหารฮาลาล ประเพณี วัฒนธรรม และชีวิตประจำวันของชุมชนมุสลิมทั่วโลก'),body:'<section class="eed-flow-blog-page"><h1>'+e(t(lang,'เรื่องราววิถีมุสลิมจากทั่วโลก'))+'</h1><p>'+e(t(lang,'สำรวจอาหารฮาลาล ประเพณี วัฒนธรรม และชีวิตประจำวันของชุมชนมุสลิมทั่วโลก'))+'</p>'+renderCards(lang)+'</section>',url:loc(lang,'blog/index.html')};}
