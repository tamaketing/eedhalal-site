import {patchFrozenService} from './frozen-food-content.mjs';
import {editorialLocales,articleSlugs,marqueeHomeAssets,patchThaiEnglishHome,renderInternationalHome,patchBlogIndex,editorialBody,editorialIndex} from './home-editorial-content.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {patchFoodOnlyPricing,patchFoodOnlyDiscovery} from './food-only-pricing.mjs';
import {loadCatalogue} from './popular-menu-page.mjs';
import {words,renderMenu,menuName} from './international-menu-content.mjs';
import {CASE_PAGE,CASE_DATE,CASE_IMAGE,caseCopy,casePath,quotePath,renderCaseBody,renderCaseTeaser} from './sports-case-study-content.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(path.join(root,p),'utf8');
const rules=JSON.parse(read('data/business-rules.json'));
const origin=new URL(rules.urls.home).origin;
const langs={th:'/food-only.html',en:'/en/food-only.html',ms:'/ms/food-only.html',id:'/id/food-only.html',ar:'/ar/food-only.html'};
const names={th:'ไทย',en:'English',ms:'Bahasa Melayu',id:'Bahasa Indonesia',ar:'العربية'};
const email=rules.business.halalRegistration.email;
const catalogue=await loadCatalogue(root);
const pagePaths=page=>Object.fromEntries(Object.keys(langs).map(lang=>[lang,(page==='index.html'&&lang==='th'?'/':(lang==='th'?'':'/'+lang)+'/'+page)]));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const gtm=read('en/food-only.html').match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/)[0];
const gtmBody=read('en/food-only.html').match(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/)[0];
const copy={
ms:{
title:'Katering Halal Bangkok untuk Rombongan & Pasukan Sukan | EED HALAL',
desc:"Makanan halal siap dihidangkan untuk majlis, hotel, restoran, rombongan dan pasukan sukan di Bangkok. Harga borong per kg berat protein mentah.",
hero:'Makanan halal yang sedap untuk rombongan anda di Bangkok',
lead:"Pilih hidangan Thai dan India untuk majlis, hotel, restoran, rombongan atau pasukan sukan anda. Pesan untuk dihidangkan atau dijual semula pada harga borong yang sama.",
cta:'Minta sebut harga',line:'Hubungi melalui LINE',photo:'Contoh hidangan yang disediakan oleh EED HALAL',
who:'Makanan mengikut jadual anda', features:[['Pasukan sukan','Maklumkan kepada kami jadual latihan atau pertandingan, bilangan peserta dan pilihan makanan. Kami boleh mencadangkan hidangan yang sesuai, termasuk pilihan kurang pedas.'],['Hotel & rombongan pelancong','Rancang waktu sarapan, makan tengah hari atau makan malam mengikut jadual perjalanan dan lokasi penghantaran.'],['Rombongan korporat','Pesan makanan untuk mesyuarat dan acara yang telah menyediakan peralatan serta kakitangan penyajian.']],
inc:'Food Only: apa yang termasuk?', included:'Kami sediakan hidangan halal yang siap dihantar pada masa yang dipersetujui. Menu dan kuantiti dirancang mengikut keperluan rombongan.',
excluded:"Caj penghantaran, peralatan bufet, pemanas makanan, pinggan mangkuk dan kakitangan penyajian di lokasi tidak termasuk. Harga makanan mengikut jadual harga borong; caj penghantaran disahkan berasingan. Lokasi di luar Bangkok tertakluk kepada semakan.",
trust:'Rasa yang membuat pelanggan mahu kembali', review:'Pelanggan kami memuji rasa makanan, termasuk hidangan nasi goreng, dan ada pasukan yang menyatakan hasrat untuk membuat pesanan lagi. Lihat ulasan pelanggan sebenar di laman kami (bahasa Inggeris).',
readReviews:'Baca ulasan pelanggan',cert:'Untuk dokumen pensijilan halal semasa, sila hubungi kami sebelum membuat tempahan.',certLink:'Maklumat dokumen halal (English)',
other:'Pilihan perkhidmatan lain',services:{buffet:'Bufet halal dengan perkhidmatan',mealBox:'Makanan halal dalam kotak',foodOnly:'Food Only – makanan siap dihantar',snackBox:'Kotak snek & rehat kopi halal'},
form:'Beritahu kami keperluan rombongan anda',formHelp:'Isi maklumat bertanda *. Kami akan menyemak ketersediaan dan menyediakan sebut harga.',fields:['Perkhidmatan','Bilangan orang / kotak','Tarikh penghantaran atau acara','Masa (jika diketahui)','Bajet (THB, pilihan)','Hotel / lokasi / daerah','Nama / organisasi (pilihan)','Butiran tambahan (pilihan)'],note:'Contoh: tarikh lain, pilihan tidak pedas, menu, keperluan diet',email:'Sediakan e-mel',lineForm:'Sediakan mesej LINE',manual:'Semak dan hantar sendiri dalam e-mel atau LINE. Ini bukan pengesahan tempahan. Tajuk dan nama perkhidmatan mesej disediakan dalam bahasa Inggeris. Pasukan kami berkomunikasi dalam bahasa Thai atau Inggeris.',privacy:'Dasar privasi (English)',footer:'EED HALAL · Bangkok, Thailand',contact:'Hubungi kami',nav:'Perkhidmatan',lang:'Bahasa',select:'Pilih perkhidmatan',
},
id:{
title:'Katering Halal Bangkok untuk Rombongan & Tim Olahraga | EED HALAL',
desc:"Makanan halal siap saji untuk acara, hotel, restoran, rombongan dan tim olahraga di Bangkok. Harga grosir per kg berat protein mentah.",
hero:'Makanan halal lezat untuk rombongan Anda di Bangkok',
lead:"Pilih hidangan Thailand dan India untuk acara, hotel, restoran, rombongan wisata atau tim olahraga Anda. Pesan untuk disajikan atau dijual kembali dengan harga grosir yang sama.",
cta:'Minta penawaran harga',line:'Hubungi melalui LINE',photo:'Contoh hidangan EED HALAL',
who:'Makanan sesuai jadwal Anda',features:[['Tim olahraga','Ceritakan jadwal latihan atau pertandingan, jumlah peserta, dan selera makanan. Kami dapat mengusulkan menu yang sesuai, termasuk pilihan tidak pedas atau kurang pedas.'],['Hotel & rombongan wisata','Rencanakan sarapan, makan siang, atau makan malam sesuai jadwal perjalanan dan tempat pengantaran.'],['Rombongan perusahaan','Pesan hidangan untuk rapat atau acara yang sudah memiliki peralatan dan staf penyajian.']],
inc:'Food Only: apa saja yang termasuk?',included:'Kami menyiapkan hidangan halal yang siap diantar pada waktu yang disepakati. Menu dan jumlah disesuaikan dengan kebutuhan rombongan.',
excluded:"Biaya pengantaran, peralatan prasmanan, penghangat makanan, alat makan, dan staf penyajian di lokasi tidak termasuk. Harga makanan mengikuti daftar harga grosir; biaya pengantaran dikonfirmasi terpisah. Lokasi di luar Bangkok diperiksa terlebih dahulu.",
trust:'Rasa yang membuat pelanggan ingin memesan lagi',review:'Pelanggan kami memuji kelezatan makanan, termasuk nasi goreng. Ada tim yang menyatakan ingin memesan lagi. Lihat ulasan pelanggan asli di situs kami (bahasa Inggris).',
readReviews:'Baca ulasan pelanggan',cert:'Untuk dokumen sertifikasi halal terkini, hubungi tim kami sebelum memesan.',certLink:'Informasi dokumen halal (English)',
other:'Pilihan layanan lainnya',services:{buffet:'Prasmanan halal dengan layanan',mealBox:'Nasi kotak halal',foodOnly:'Food Only – makanan siap diantar',snackBox:'Snack box & coffee break halal'},
form:'Ceritakan kebutuhan rombongan Anda',formHelp:'Isi kolom bertanda *. Kami akan memeriksa ketersediaan dan menyiapkan penawaran.',fields:['Layanan','Jumlah orang / kotak','Tanggal pengantaran atau acara','Waktu (bila diketahui)','Anggaran (THB, opsional)','Hotel / lokasi / kawasan','Nama / organisasi (opsional)','Keterangan tambahan (opsional)'],note:'Contoh: beberapa tanggal, menu tidak pedas, kebutuhan diet',email:'Siapkan email',lineForm:'Siapkan pesan LINE',manual:'Periksa dan kirim pesan sendiri melalui email atau LINE. Ini bukan konfirmasi pemesanan. Judul dan nama layanan pesan disiapkan dalam bahasa Inggris. Tim kami berkomunikasi dalam bahasa Thailand atau Inggris.',privacy:'Kebijakan privasi (English)',footer:'EED HALAL · Bangkok, Thailand',contact:'Hubungi kami',nav:'Layanan',lang:'Bahasa',select:'Pilih layanan',
},
ar:{
title:'توصيل طعام حلال في بانكوك للمجموعات والفرق الرياضية | EED HALAL',
desc:"وجبات حلال جاهزة للتقديم للمناسبات والفنادق والمطاعم والمجموعات والفرق الرياضية في بانكوك، بأسعار الجملة لكل كيلوغرام من البروتين قبل الطهي.",
hero:'طعام حلال شهي لمجموعتكم في بانكوك',
lead:"اختر أطباقاً تايلاندية وهندية لمناسبتك أو فندقك أو مطعمك أو مجموعتك أو فريقك الرياضي. اطلب الطعام للتقديم أو لإعادة البيع بأسعار الجملة نفسها.",
cta:'اطلب عرض سعر',line:'تواصل عبر LINE',photo:'مثال على أطباق EED HALAL',
who:'وجبات تناسب جدولكم',features:[['الفرق الرياضية','أخبرونا بجدول التدريب أو المباريات وعدد المشاركين وتفضيلاتهم الغذائية. يمكننا اقتراح وجبات مناسبة، بما فيها خيارات غير حارة أو قليلة التوابل.'],['الفنادق والمجموعات السياحية','خططوا لمواعيد الإفطار والغداء والعشاء وفق برنامج الرحلة ومكان التوصيل.'],['مجموعات الشركات','اطلبوا وجبات للاجتماعات والمناسبات التي يتوفر فيها بالفعل طاقم تقديم الطعام والمعدات.']],
inc:'ماذا تشمل خدمة الطعام فقط؟',included:'طعام حلال مطهو ومعبأ للتوصيل المتفق عليه. نخطط للقائمة والكميات وفق احتياجات المجموعة.',
excluded:"لا تشمل الأسعار رسوم التوصيل أو معدات البوفيه أو أجهزة تسخين الطعام أو أدوات المائدة أو طاقم الخدمة في الموقع. تُحسب أسعار الطعام وفق قائمة أسعار الجملة، وتُحدد رسوم التوصيل بشكل منفصل. يُرجى الاستفسار عن التوصيل خارج بانكوك.",
trust:'نكهات تدفع عملاءنا إلى تكرار الطلب',review:'أشاد عملاؤنا بمذاق الطعام، بما في ذلك أطباق الأرز المقلي، وأعرب بعضهم عن رغبتهم في الطلب مجدداً. اطّلعوا على آراء العملاء الحقيقية على موقعنا باللغة الإنجليزية.',
readReviews:'اطّلع على آراء العملاء',cert:'للتأكد من وثائق شهادة الحلال الحالية، يرجى التواصل مع فريقنا قبل الحجز.',certLink:'معلومات وثائق الحلال (بالإنجليزية)',
other:'خدمات أخرى',services:{buffet:'بوفيه حلال مع خدمة التقديم',mealBox:'وجبات حلال معبأة في علب',foodOnly:'طعام جاهز للتوصيل فقط',snackBox:'علب وجبات خفيفة واستراحات القهوة الحلال'},
form:'أخبرونا باحتياجات مجموعتكم',formHelp:'يرجى ملء الحقول المميزة بعلامة *. سنتحقق من التوفر ونعد عرض سعر مناسباً.',fields:['الخدمة','عدد الأشخاص أو العلب','تاريخ التوصيل أو المناسبة','الوقت (إن عُرف)','الميزانية بالبات التايلاندي (اختياري)','الفندق أو المكان أو المنطقة','الاسم أو المؤسسة (اختياري)','تفاصيل إضافية (اختياري)'],note:'مثال: عدة مواعيد أو وجبات غير حارة أو متطلبات غذائية',email:'إعداد رسالة بريد إلكتروني',lineForm:'إعداد رسالة LINE',manual:'راجعوا التفاصيل وأرسلوا الرسالة بأنفسكم عبر البريد الإلكتروني أو LINE. لا يُعد ذلك تأكيداً للحجز. يُعد عنوان الرسالة واسم الخدمة باللغة الإنجليزية. يتواصل فريقنا بالتايلاندية أو الإنجليزية.',privacy:'سياسة الخصوصية (بالإنجليزية)',footer:'EED HALAL · بانكوك، تايلاند',contact:'تواصلوا معنا',nav:'الخدمات',lang:'اللغة',select:'اختر الخدمة',
}};
const alternates=page=>Object.entries(pagePaths(page)).map(([lang,url])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+url+'">').join('\n')+'\n<link rel="alternate" hreflang="x-default" href="'+origin+pagePaths(page).th+'">';
const picker=(lang,label,page='food-only.html')=>'<nav class="v2-language-list" aria-label="'+esc(label)+'">'+Object.entries(pagePaths(page)).map(([code,url])=>'<a href="'+url+'" lang="'+code+'" hreflang="'+code+'"'+(code===lang?' aria-current="page"':'')+'>'+names[code]+'</a>').join('')+'</nav>';
const paths=Object.fromEntries(rules.positioning.servicePriority.map(id=>[id,'/en'+new URL(rules.urls[id==='mealBox'?'corporate':id]).pathname]));
// Same header structure, classes and interaction as the Thai/English site.
const navLabels={
  ms:{menu:'Menu',home:'Laman utama',portfolio:'Portfolio',blog:'Blog',builder:'Bina kotak makanan sendiri',services:'Perkhidmatan',buffet:'Bufet halal',mealBox:'Makanan dalam kotak',foodOnly:'Food Only',snackBox:'Kotak snek',foodMenu:'Menu makanan',reviews:'Ulasan',about:'Tentang kami',aboutEed:'Tentang EED HALAL',story:'Kisah kami',contact:'Hubungi kami',open:'Buka menu',close:'Tutup menu',announce:'Pengumuman',closeBanner:'Tutup',banner:'Merancang mesyuarat, perjalanan berkumpulan atau majlis? Beritahu kami tarikh, jumlah tetamu dan lokasi.',line:'Tanya melalui LINE'},
  id:{menu:'Menu',home:'Beranda',portfolio:'Portofolio',blog:'Blog',builder:'Susun nasi kotak sendiri',services:'Layanan',buffet:'Prasmanan halal',mealBox:'Nasi kotak',foodOnly:'Food Only',snackBox:'Snack box',foodMenu:'Menu nasi kotak',reviews:'Ulasan',about:'Tentang kami',aboutEed:'Tentang EED HALAL',story:'Kisah kami',contact:'Kontak',open:'Buka menu',close:'Tutup menu',announce:'Pengumuman',closeBanner:'Tutup',banner:'Merencanakan rapat, perjalanan rombongan atau acara? Beri tahu kami tanggal, jumlah tamu, dan lokasi.',line:'Tanya melalui LINE'},
  ar:{menu:'القائمة',home:'الرئيسية',portfolio:'أعمالنا',blog:'المدونة',builder:'صمّم وجبتك بنفسك',services:'الخدمات',buffet:'بوفيه حلال',mealBox:'وجبات في علب',foodOnly:'توصيل الطعام',snackBox:'وجبات خفيفة',foodMenu:'قائمة الوجبات',reviews:'آراء العملاء',about:'من نحن',aboutEed:'عن EED HALAL',story:'قصتنا',contact:'اتصل بنا',open:'فتح القائمة',close:'إغلاق القائمة',announce:'إعلان',closeBanner:'إغلاق',banner:'هل تخططون لاجتماع أو رحلة جماعية أو مناسبة؟ شاركونا التاريخ وعدد الضيوف والمكان.',line:'استفسر عبر LINE'}
};
const chevron='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
const languageLinks=(lang,cls,page)=>Object.entries(pagePaths(page)).map(([code,url])=>'<a class="'+cls+'" href="'+url+'" lang="'+code+'" hreflang="'+code+'"'+(code===lang?' aria-current="page"':'')+'>'+esc(names[code])+'</a>').join('');
function navigation(lang,d,page='food-only.html'){
  const n=navLabels[lang],hrefs={home:'/'+lang+'/index.html',...paths,foodOnly:langs[lang],aboutEed:'/en/about.html',story:'/en/story.html',reviews:'/en/reviews.html',foodMenu:'/'+lang+'/popular-menu.html',builder:'/'+lang+'/mealbox-builder.html',portfolio:'/'+lang+'/portfolio.html',blog:'/'+lang+'/blog/index.html',contact:'/'+lang+'/contact.html'};
  const link=(key,cls)=>{const local=['home','foodOnly','foodMenu','builder','portfolio','blog','contact'].includes(key),current=hrefs[key]===pagePaths(page)[lang];return '<a class="'+cls+'" href="'+hrefs[key]+'"'+(current?' aria-current="page"':local?' hreflang="'+lang+'"':' hreflang="en"')+'>'+esc(n[key])+(local?'':' <small class="v2-int-en" lang="en" dir="ltr">EN</small>')+'</a>'};
  const group=(label,keys,mode,id)=>'<div class="'+mode+'-dropdown"><button class="'+(mode==='nav'?'nav-link':'mobile-link')+' '+mode+'-dropdown-toggle" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="'+id+'"'+(mode==='mobile'&&page==='food-only.html'&&keys.includes('foodOnly')?' data-current-page="true"':'')+'>'+esc(n[label])+' '+chevron+'</button><div class="'+mode+'-dropdown-menu" id="'+id+'">'+keys.map(key=>link(key,mode+'-dropdown-item')).join('')+'</div></div>';
  const nav=(mode)=>link('home',mode+'-link')+group('about',['aboutEed','story','reviews'],mode,mode+'AboutMenu')+group('services',[...rules.positioning.servicePriority,'foodMenu','builder'],mode,mode+'ServicesMenu')+link('portfolio',mode+'-link')+link('blog',mode+'-link')+link('contact',mode+'-link');
  const logo='<a href="/'+lang+'/index.html" class="logo-link" hreflang="'+lang+'" dir="ltr"><img src="/img/logo.jpg" alt="EED HALAL" class="logo-img"><div class="logo-text"><div class="logo-title">EED HALAL</div><span class="cicot-badge">HALAL FOOD</span></div></a>';
  const quote='<a href="'+(page===CASE_PAGE?quotePath(lang):page==='popular-menu.html'?'/'+lang+'/contact.html?service=mealBox#brief':page==='portfolio.html'||page.startsWith('blog/')?'/'+lang+'/contact.html#brief':'#brief')+'" class="btn btn-gold v2-quote-button">'+esc(d.cta)+'</a>';
  const langSwitch='<div class="nav-dropdown v2-int-language-dropdown"><button type="button" class="v2-language-switch nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="navLanguageMenu" aria-label="'+esc(d.lang)+'"><span dir="ltr">'+lang.toUpperCase()+'</span>'+chevron+'</button><div class="nav-dropdown-menu" id="navLanguageMenu">'+languageLinks(lang,'nav-dropdown-item',page)+'</div></div>';
  const toggle='<button class="mobile-toggle" id="mobileMenuBtn" type="button" aria-label="'+esc(n.open)+'" data-open-label="'+esc(n.open)+'" data-close-label="'+esc(n.close)+'" aria-controls="mobileMenu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line id="menuOpenIcon" x1="4" y1="7" x2="20" y2="7"></line><line id="menuOpenIcon2" x1="4" y1="12" x2="20" y2="12"></line><line id="menuOpenIcon3" x1="4" y1="17" x2="20" y2="17"></line><line id="menuCloseIcon" class="hidden" x1="6" y1="6" x2="18" y2="18"></line><line id="menuCloseIcon2" class="hidden" x1="6" y1="18" x2="18" y2="6"></line></svg></button>';
  return '<header class="site-header" data-international-header><div class="header-inner">'+logo+'<nav class="nav-desktop" aria-label="'+esc(n.menu)+'">'+nav('nav')+'</nav><div class="nav-actions">'+langSwitch+quote+'</div>'+toggle+'</div><nav class="mobile-menu" id="mobileMenu" aria-label="'+esc(n.menu)+'" hidden><div class="mobile-menu-inner">'+nav('mobile')+'<div class="mobile-language" aria-label="'+esc(d.lang)+'"><span>'+esc(d.lang)+'</span>'+languageLinks(lang,'v2-int-mobile-language',page)+'</div><div class="mobile-cta">'+quote+'</div></div></nav></header>';
}
function urgencyBanner(lang){
  const n=navLabels[lang];
  return '<div class="urgency-banner banner-default" aria-label="'+esc(n.announce)+'"><span class="urgency-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></span><span class="urgency-text">'+esc(n.banner)+'</span><a href="'+esc(rules.urls.line)+'" target="_blank" rel="noopener noreferrer" class="urgency-link" data-track-event="lead_line_click" data-track-section="urgency_banner" data-track-source="seasonal_banner">'+esc(n.line)+'</a><button type="button" class="urgency-close" aria-label="'+esc(n.closeBanner)+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>';
}
const form=(d,lang,selected='foodOnly')=>{const f=d.fields;const opts=rules.positioning.servicePriority.map(id=>'<option value="'+id+'"'+(id===selected?' selected':'')+'>'+esc(d.services[id])+'</option>').join('');return `<form id="brief" class="v2-brief-form" data-locale="${lang}"><h2>${esc(d.form)}</h2><p class="v2-small">${esc(d.formHelp)}</p><div class="v2-field-grid"><label class="v2-wide">${esc(f[0])} *<select name="service" required><option value="">${esc(d.select)}</option>${opts}</select></label><label>${esc(f[1])} *<input type="number" name="quantity" min="1" max="100000" inputmode="numeric" required></label><label>${esc(f[2])} *<input name="date" type="date" required></label><label>${esc(f[3])}<input name="time" type="time"></label><label>${esc(f[4])}<input name="budget" maxlength="100" dir="auto"></label><label class="v2-wide">${esc(f[5])} *<input name="location" required maxlength="180" dir="auto"></label><label class="v2-wide">${esc(f[6])}<input name="name" maxlength="120" autocomplete="organization" dir="auto"></label><label class="v2-wide">${esc(f[7])}<textarea name="note" rows="4" maxlength="900" placeholder="${esc(d.note)}" dir="auto"></textarea></label></div><div class="v2-actions"><button class="btn btn-primary v2-submit" type="submit" value="email">${esc(d.email)}</button><button class="btn btn-outline v2-submit" type="submit" value="line">${esc(d.lineForm)}</button></div><p class="v2-small">${esc(d.manual)}</p><p class="v2-small"><a href="/en/privacy.html" hreflang="en">${esc(d.privacy)}</a></p></form>`};
const output=(lang,d)=>{let url=origin+langs[lang], graph={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':origin+'/#organization',name:rules.business.name,url:origin+'/'},{'@type':'WebPage','@id':url+'#webpage',url,name:d.title,description:d.desc,inLanguage:lang,mainEntity:{'@id':url+'#service'}},{'@type':'Service','@id':url+'#service',url,name:d.services.foodOnly,description:d.desc+' '+d.included+' '+d.excluded,provider:{'@id':origin+'/#organization'},areaServed:{'@type':'City',name:'Bangkok'}}]};return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">
<head>
${gtm}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)}</title>
<meta name="description" content="${esc(d.desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
${alternates('food-only.html')}
<link rel="stylesheet" href="/css/style.css">
<link rel="icon" type="image/jpeg" href="/img/logo.jpg">
<link rel="llms.txt" href="/llms.txt">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(d.title)}">
<meta property="og:description" content="${esc(d.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/img/buffet-og.jpg">
<script type="application/ld+json">
${JSON.stringify(graph,null,2)}
</script>
</head>
<body class="website-v2 v2-international">
${gtmBody}
${navigation(lang,d)}
<main id="main-content" data-urgency="active">
${urgencyBanner(lang)}
<section class="v2-service-hero"><div class="container v2-service-hero-grid"><div><p class="section-label" dir="ltr">EED HALAL · BANGKOK · FOOD ONLY</p><h1>${esc(d.hero)}</h1><p class="v2-lead">${esc(d.lead)}</p><div class="v2-actions"><a class="btn btn-primary" href="#brief">${esc(d.cta)}</a><a class="btn btn-outline" href="${esc(rules.urls.line)}" target="_blank" rel="noopener noreferrer">${esc(d.line)}</a></div></div><figure class="v2-food-photo"><img src="/img/buffet-menu-pad.jpg" alt="${esc(d.photo)}" width="640" height="420" fetchpriority="high"><figcaption>${esc(d.photo)}</figcaption></figure></div></section>
<section class="section v2-section"><div class="container"><h2>${esc(d.who)}</h2><div class="v2-feature-grid">${d.features.map(([h,p])=>'<article><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join('')}</div></div></section>
<section class="section v2-section v2-sand"><div class="container v2-int-proof"><div><h2>${esc(d.inc)}</h2><p>${esc(d.included)}</p><p>${esc(d.excluded)}</p><p class="v2-small">${esc(d.cert)} <a href="/en/halal-cert.html" hreflang="en">${esc(d.certLink)}</a></p></div><article class="v2-int-review"><p class="section-label">EED HALAL · CUSTOMER REVIEWS</p><h2>${esc(d.trust)}</h2><p>${esc(d.review)}</p><a class="btn btn-outline" href="/en/reviews.html" hreflang="en">${esc(d.readReviews)}</a></article></div></section>
${renderCaseTeaser(lang,esc)}
<section id="services" class="section v2-section"><div class="container"><h2>${esc(d.other)}</h2><div class="v2-int-service-links">${rules.positioning.servicePriority.map(id=>'<a href="'+(id==='foodOnly'?'#main-content':paths[id])+'"'+(id==='foodOnly'?'':' hreflang="en"')+'>'+esc(d.services[id])+(id==='foodOnly'?'':' <small dir="ltr">English</small>')+'</a>').join('')}</div></div></section>
<section class="v2-brief-section"><div class="container v2-brief-layout"><div class="v2-brief-intro"><h2>${esc(d.contact)}</h2><p>${esc(d.formHelp)}</p><div class="v2-brief-aside"><a href="mailto:${esc(email)}" dir="ltr">${esc(email)}</a><a href="${esc(rules.urls.line)}" dir="ltr" target="_blank" rel="noopener noreferrer">LINE ${esc(rules.urls.lineId)}</a></div></div>${form(d,lang)}</div></section>
</main>
<footer class="v2-int-footer"><div class="container"><p>${esc(d.footer)}</p>${picker(lang,d.lang)}<a href="/en/index.html" hreflang="en">English website</a></div></footer>
<script src="/js/business-data.js"></script>
<script src="/js/main.js" defer></script>
<script src="/js/catering-brief.js" defer></script>
</body>
</html>
`};
function contactBody(lang,d){
 const w=words[lang],business=rules.business,phone=business.phone,phoneHref='+66'+phone.replace(/\D/g,'').replace(/^0/,'');
 const days=business.operatingDays==='จันทร์-เสาร์'?w.days:business.operatingDays;
 return '<section class="v2-service-hero"><div class="container"><h1>'+esc(w.contactTitle)+'</h1><p class="v2-lead">'+esc(w.contactLead)+'</p><div class="v2-actions"><a class="btn btn-primary" href="#brief">'+esc(d.cta)+'</a><a class="btn btn-outline" href="/'+lang+'/popular-menu.html">'+esc(w.menuLink)+'</a></div></div></section><section class="section v2-section v2-sand"><div class="container v2-feature-grid"><article><h2>'+esc(w.phone)+'</h2><a href="tel:'+esc(phoneHref)+'" dir="ltr">'+esc(phone)+'</a></article><article><h2>'+esc(w.email)+'</h2><a href="mailto:'+esc(email)+'" dir="ltr">'+esc(email)+'</a></article><article><h2>LINE</h2><a href="'+esc(rules.urls.line)+'" target="_blank" rel="noopener noreferrer" dir="ltr">'+esc(rules.urls.lineId)+'</a></article><article><h2>'+esc(w.hours)+'</h2><p>'+esc(days)+' <bdi>'+esc(business.operatingHours)+'</bdi> · '+esc(w.location)+'</p><p>'+esc(w.outside)+'</p></article></div></section><section class="v2-brief-section"><div class="container v2-brief-layout"><div class="v2-brief-intro"><h2>'+esc(d.contact)+'</h2><p>'+esc(d.formHelp)+'</p><p>'+esc(d.cert)+' <a href="/en/halal-cert.html" hreflang="en">'+esc(d.certLink)+'</a></p></div>'+form(d,lang,'')+'</div></section>';
}
function extraPage(lang,d,page){
 const w=words[lang],menu=page==='popular-menu.html',url=origin+pagePaths(page)[lang],headline=menu?w.menuTitle:w.contactTitle,description=menu?w.menuDesc:w.contactDesc;
 const graph={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':origin+'/#organization',name:rules.business.name,url:origin+'/'},{'@type':'WebPage','@id':url+'#webpage',name:headline,url,description,inLanguage:lang}]};
 if(menu)graph['@graph'].push({'@type':'ItemList','@id':url+'#menu',numberOfItems:catalogue.items.length,itemListElement:catalogue.items.map((item,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Product',name:menuName(item,lang).text,url:url+'#menu-'+item.id,...(item.image?{image:origin+'/'+item.image}:{}),...(item.price!=null?{offers:{'@type':'Offer',price:item.price,priceCurrency:'THB'}}:{})}}))});
 const builderLabels={"th":"จัดกล่องเอง","en":"Build your own meal box","ms":"Bina kotak makanan sendiri","id":"Susun kotak makanan sendiri","ar":"كوّن وجبتك بنفسك"};
 const main=menu?renderMenu(lang,catalogue,rules,esc).replace('</h1>','</h1><p style="margin:14px 0"><a class="btn btn-primary" href="/'+lang+'/mealbox-builder.html">'+esc(builderLabels[lang])+'</a></p>'):contactBody(lang,d);
 // Use the identical header, banner, typography, and footer as Food Only.
 const template=output(lang,d);
 return template.replace(/<title>[^<]*<\/title>/,'<title>'+esc(headline)+' | EED HALAL</title>')
  .replace(/(<meta name="description" content=")[^"]*(")/,'$1'+esc(description)+'$2')
  .replace(/<link rel="canonical" href="[^"]+">/,'<link rel="canonical" href="'+url+'">')
  .replace(alternates('food-only.html'),alternates(page))
  .replace(/(<meta property="og:title" content=")[^"]*(")/,'$1'+esc(headline)+' | EED HALAL$2')
  .replace(/(<meta property="og:description" content=")[^"]*(")/,'$1'+esc(description)+'$2')
  .replace(/(<meta property="og:url" content=")[^"]*(")/,'$1'+url+'$2')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">\n'+JSON.stringify(graph,null,2)+'\n</script>')
  .replace(/<header class="site-header" data-international-header>[\s\S]*?<\/header>/,navigation(lang,d,page))
  .replace(/<main id="main-content" data-urgency="active">[\s\S]*?<\/main>/,'<main id="main-content" data-urgency="active">\n'+urgencyBanner(lang)+'\n'+main+'\n</main>')
  .replace(picker(lang,d.lang),picker(lang,d.lang,page));
}

const homeCopy={
  "ms": {
    "title": "Katering Halal & Makanan Kotak di Bangkok",
    "desc": "Tempah hidangan halal untuk pejabat, mesyuarat, hotel, rombongan Muslim dan pasukan sukan di Bangkok. Pilih bufet, makanan dalam kotak, hidangan siap dihantar atau kotak snek.",
    "intro": "Sedang merancang makan tengah hari di pejabat, majlis atau perjalanan ke Thailand? Kami menyediakan hidangan halal yang sedap dan membantu memilih menu mengikut jadual, jumlah tetamu dan bajet anda.",
    "services": "Pilih perkhidmatan yang sesuai dengan majlis anda",
    "details": {
      "buffet": "Hidangan bufet untuk majlis dan mesyuarat, bersama peralatan dan petugas penyajian.",
      "mealBox": "Makanan dalam kotak untuk pejabat, seminar, rombongan dan penghantaran berkumpulan.",
      "foodOnly": "Hidangan siap dimasak untuk hotel, pasukan sukan dan rombongan yang sudah mempunyai peralatan penyajian.",
      "snackBox": "Kotak snek dan hidangan rehat kopi untuk mesyuarat, seminar dan acara."
    },
    "localTitle": "Untuk pejabat & mesyuarat di Bangkok",
    "localText": "Pilih menu makanan kotak untuk pasukan anda. Beritahu kami bilangan kotak dan waktu penghantaran.",
    "travelTitle": "Untuk rombongan Muslim yang melawat Thailand",
    "travelText": "Kami membantu merancang makanan untuk rombongan, hotel dan pasukan sukan, termasuk pilihan kurang pedas.",
    "browse": "Lihat menu makanan kotak",
    "sports": "Lihat pengalaman katering pasukan sukan",
    "detailsLink": "Lihat perkhidmatan",
    "quote": "Minta sebut harga",
    "proof": "Pengalaman pelanggan sebenar"
  },
  "id": {
    "title": "Katering Halal & Nasi Kotak di Bangkok",
    "desc": "Pesan hidangan halal untuk kantor, rapat, hotel, rombongan Muslim dan tim olahraga di Bangkok. Pilih prasmanan, nasi kotak, hidangan siap diantar atau snack box.",
    "intro": "Sedang menyiapkan makan siang kantor, acara atau perjalanan ke Thailand? Kami menyediakan hidangan halal yang lezat dan membantu memilih menu sesuai jadwal, jumlah tamu, dan anggaran Anda.",
    "services": "Pilih layanan yang sesuai dengan acara Anda",
    "details": {
      "buffet": "Prasmanan untuk acara dan rapat, lengkap dengan peralatan dan petugas penyajian.",
      "mealBox": "Nasi kotak untuk kantor, seminar, rombongan, dan pengiriman dalam jumlah banyak.",
      "foodOnly": "Hidangan siap santap untuk hotel, tim olahraga dan rombongan yang sudah memiliki peralatan penyajian.",
      "snackBox": "Snack box dan hidangan coffee break untuk rapat, seminar, dan acara."
    },
    "localTitle": "Untuk kantor & rapat di Bangkok",
    "localText": "Pilih menu nasi kotak untuk tim Anda. Beri tahu kami jumlah kotak serta waktu pengiriman.",
    "travelTitle": "Untuk tamu Muslim yang berkunjung ke Thailand",
    "travelText": "Kami membantu merencanakan makanan untuk rombongan, hotel dan tim olahraga, termasuk pilihan tidak terlalu pedas.",
    "browse": "Lihat menu nasi kotak",
    "sports": "Lihat pengalaman katering tim olahraga",
    "detailsLink": "Lihat layanan",
    "quote": "Minta penawaran",
    "proof": "Pengalaman pelanggan kami"
  },
  "ar": {
    "title": "ضيافة ووجبات حلال في بانكوك",
    "desc": "اطلب وجبات حلال للمكاتب والاجتماعات والفنادق والمجموعات المسلمة والفرق الرياضية في بانكوك. بوفيه ووجبات في علب وطعام جاهز وصناديق وجبات خفيفة.",
    "intro": "هل تخطط لغداء في المكتب أو مناسبة أو رحلة إلى تايلاند؟ نقدم وجبات حلال شهية ونساعدك في اختيار القائمة المناسبة لجدولك وعدد الضيوف وميزانيتك.",
    "services": "اختر الخدمة الأنسب لمناسبتك",
    "details": {
      "buffet": "بوفيه للمناسبات والاجتماعات مع معدات التقديم وفريق الخدمة.",
      "mealBox": "وجبات فردية في علب للمكاتب والندوات والمجموعات والطلبات الجماعية.",
      "foodOnly": "طعام مطهو وجاهز للتوصيل للفنادق والفرق الرياضية والمجموعات التي لديها معدات تقديم الطعام.",
      "snackBox": "صناديق وجبات خفيفة وضيافة استراحة القهوة للاجتماعات والندوات والمناسبات."
    },
    "localTitle": "للمكاتب والاجتماعات في بانكوك",
    "localText": "اختر قائمة الوجبات لفريقك وأخبرنا بعدد الوجبات وموعد التوصيل.",
    "travelTitle": "للضيوف المسلمين القادمين إلى تايلاند",
    "travelText": "نساعد في تخطيط الوجبات للمجموعات والفنادق والفرق الرياضية، مع خيارات قليلة التوابل الحارة.",
    "browse": "اطّلع على قائمة الوجبات",
    "sports": "اطّلع على تجربتنا مع الفرق الرياضية",
    "detailsLink": "تفاصيل الخدمة",
    "quote": "اطلب عرض سعر",
    "proof": "تجارب عملائنا"
  }
};

function homePage(lang,d){
 const h=homeCopy[lang],url=origin+pagePaths('index.html')[lang],title=h.title+' | EED HALAL';
 const graph={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':origin+'/#organization',name:rules.business.name,url:origin+'/'},{'@type':'WebPage','@id':url+'#webpage',name:title,url,description:h.desc,inLanguage:lang,about:{'@id':origin+'/#organization'}}]};
 const serviceDest={buffet:'/en/buffet.html',mealBox:'/'+lang+'/popular-menu.html',foodOnly:langs[lang],snackBox:'/en/snack-box.html'};
 const services=rules.positioning.servicePriority.map(id=>{
   const english=['buffet','snackBox'].includes(id);
   return '<article data-service="'+id+'"><h3>'+esc(d.services[id])+'</h3><p>'+esc(h.details[id])+'</p><div class="v2-actions"><a class="btn btn-outline" href="'+serviceDest[id]+'" hreflang="'+(english?'en':lang)+'">'+esc(h.detailsLink)+(english?' <small class="v2-int-en" lang="en" dir="ltr">EN</small>':'')+'</a><a class="btn btn-primary" href="/'+lang+'/contact.html?service='+id+'#brief">'+esc(h.quote)+'</a></div></article>';
 }).join('');
 const serviceImages={buffet:'/img/buffet-guests-serving.webp',mealBox:'/img/premium-set.jpg',foodOnly:'/img/food-only-crispy-dory.webp',snackBox:'/img/snackbox/set50-2-1.jpg'};
 const visualServices='<section id="services" class="eed-flow-service-grid">'+rules.positioning.servicePriority.map(id=>{
   const english=['buffet','snackBox'].includes(id);
   return '<article data-service="'+id+'"><a href="'+serviceDest[id]+'" hreflang="'+(english?'en':lang)+'"><img src="'+serviceImages[id]+'" alt="'+esc(d.services[id])+'" loading="lazy" decoding="async"></a><div><h3>'+esc(d.services[id])+'</h3><p>'+esc(h.details[id])+'</p><a href="'+serviceDest[id]+'" hreflang="'+(english?'en':lang)+'">'+esc(h.detailsLink)+(english?' <small class="v2-int-en" lang="en" dir="ltr">EN</small>':'')+'</a></div></article>';
 }).join('')+'</section><div class="eed-flow-quote"><a class="btn btn-primary" href="#brief">'+esc(d.cta)+'</a></div>';
 const main='<section class="v2-service-hero"><div class="container v2-service-hero-grid"><div><p class="section-label" dir="ltr">EED HALAL · BANGKOK</p><h1>'+esc(h.title)+'</h1><p class="v2-lead">'+esc(h.intro)+'</p><div class="v2-actions"><a class="btn btn-primary" href="#services">'+esc(navLabels[lang].services)+'</a><a class="btn btn-outline" href="#brief">'+esc(d.cta)+'</a></div></div><figure class="v2-food-photo"><img src="/img/buffet-menu-pad.jpg" alt="'+esc(d.photo)+'" width="640" height="420" fetchpriority="high"><figcaption>'+esc(d.photo)+'</figcaption></figure></div></section>'+
 '<section class="section v2-section v2-sand"><div class="container v2-int-proof"><article><h2>'+esc(h.localTitle)+'</h2><p>'+esc(h.localText)+'</p><a class="btn btn-primary" href="/'+lang+'/popular-menu.html">'+esc(h.browse)+'</a></article><article><h2>'+esc(h.travelTitle)+'</h2><p>'+esc(h.travelText)+'</p><a class="btn btn-outline" href="'+casePath(lang)+'">'+esc(h.sports)+'</a></article></div></section>'+
 '<section id="services" class="section v2-section"><div class="container"><h2>'+esc(h.services)+'</h2><div class="v2-feature-grid v2-home-service-grid">'+services+'</div></div></section>'+
 renderCaseTeaser(lang,esc)+
 '<section class="section v2-section v2-sand"><div class="container v2-int-proof"><article><h2>'+esc(h.proof)+'</h2><p>'+esc(d.review)+'</p><a class="btn btn-outline" href="/en/reviews.html" hreflang="en">'+esc(d.readReviews)+' <small class="v2-int-en" lang="en" dir="ltr">EN</small></a></article><article><p>'+esc(d.cert)+'</p><a href="/en/halal-cert.html" hreflang="en">'+esc(d.certLink)+'</a></article></div></section>'+
 '<section class="v2-brief-section"><div class="container v2-brief-layout"><div class="v2-brief-intro"><h2>'+esc(d.contact)+'</h2><p>'+esc(d.formHelp)+'</p><div class="v2-brief-aside"><a href="mailto:'+esc(email)+'" dir="ltr">'+esc(email)+'</a><a href="'+esc(rules.urls.line)+'" target="_blank" rel="noopener noreferrer" data-track-event="lead_line_click" data-track-section="home_quote" data-track-source="international_home">'+esc(d.line)+'</a></div></div>'+form(d,lang,'')+'</div></section>';
 return output(lang,d)
 .replace(/<title>[^<]*<\/title>/,'<title>'+esc(title)+'</title>')
 .replace(/(<meta name="description" content=")[^"]*(")/,'$1'+esc(h.desc)+'$2')
 .replace(/<link rel="canonical" href="[^"]+">/,'<link rel="canonical" href="'+url+'">')
 .replace(alternates('food-only.html'),alternates('index.html'))
 .replace(/(<meta property="og:title" content=")[^"]*(")/,'$1'+esc(title)+'$2')
 .replace(/(<meta property="og:description" content=")[^"]*(")/,'$1'+esc(h.desc)+'$2')
 .replace(/(<meta property="og:url" content=")[^"]*(")/,'$1'+url+'$2')
 .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">\n'+JSON.stringify(graph,null,2)+'\n</script>')
 .replace(/<header class="site-header" data-international-header>[\s\S]*?<\/header>/,navigation(lang,d,'index.html'))
 .replace(/<main id="main-content" data-urgency="active">[\s\S]*?<\/main>/,'<main id="main-content" data-urgency="active">\n'+urgencyBanner(lang)+'\n'+renderInternationalHome(main,lang,visualServices)+'\n</main>')
 .replace(picker(lang,d.lang),picker(lang,d.lang,'index.html'));
}
function patchHomeAlternates(html){
 const re=/<link rel="alternate" hreflang="th"[^>]*>\s*<link rel="alternate" hreflang="en"[^>]*>\s*(?:<link rel="alternate" hreflang="(?:ms|id|ar)"[^>]*>\s*)*<link rel="alternate" hreflang="x-default"[^>]*>/;
 if(!re.test(html))throw Error('Homepage alternate tags not found');
 return html.replace(re,alternates('index.html'));
}

function casePage(lang){
 const c=caseCopy[lang],url=origin+casePath(lang),local=!['th','en'].includes(lang),org=origin+'/#organization';
 const graph={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':org,name:rules.business.name,url:origin+'/',...(!local?{description:rules.positioning[lang==='en'?'descriptionEn':'descriptionTh']}:{})},{'@type':'WebPage','@id':url+'#webpage',url,name:c.title,description:c.desc,inLanguage:lang,mainEntity:{'@id':url+'#article'}},{'@type':'Article','@id':url+'#article',url,headline:c.h1,description:c.desc,inLanguage:lang,datePublished:CASE_DATE,dateModified:CASE_DATE,image:origin+CASE_IMAGE,author:{'@id':org},publisher:{'@id':org},mainEntityOfPage:{'@id':url+'#webpage'}}]};
 const switcher='<div class="container v2-int-switch">'+picker(lang,c.lang,CASE_PAGE).replace(/>ไทย</,lang==='en'?'>Thai<':'>ไทย<')+'</div>';
 const main=renderCaseBody(lang,esc);
 const header=local?navigation(lang,copy[lang],CASE_PAGE):'<div id="nav"></div>';
 const footer=local?'<footer class="v2-int-footer"><div class="container"><p>'+esc(copy[lang].footer)+'</p>'+picker(lang,c.lang,CASE_PAGE)+'<a href="/'+lang+'/contact.html">'+esc(navLabels[lang].contact)+'</a></div></footer>':read(langs[lang].slice(1)).match(/<!-- BUSINESS-RULES:SERVICE-LINKS -->[\s\S]*?<!-- \/BUSINESS-RULES:SERVICE-LINKS -->/)[0]+'\n<div id="footer"></div>';
 return '<!DOCTYPE html>\n<html lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>\n<head>\n'+gtm+'\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(c.title)+'</title>\n<meta name="description" content="'+esc(c.desc)+'">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="'+url+'">\n'+alternates(CASE_PAGE)+'\n<link rel="stylesheet" href="/css/style.css">\n<link rel="icon" type="image/jpeg" href="/img/logo.jpg">\n<link rel="llms.txt" href="/llms.txt">\n<meta property="og:type" content="article">\n<meta property="og:title" content="'+esc(c.title)+'">\n<meta property="og:description" content="'+esc(c.desc)+'">\n<meta property="og:url" content="'+url+'">\n<meta property="og:image" content="'+origin+CASE_IMAGE+'">\n<meta property="og:image:alt" content="'+esc(c.photoAlt)+'">\n<script type="application/ld+json">\n'+JSON.stringify(graph,null,2)+'\n</script>\n</head>\n<body class="website-v2'+(local?' v2-international':'')+'">\n'+gtmBody+'\n'+header+'\n<main id="main-content"'+(local?' data-urgency="active"':'')+'>\n'+(local?urgencyBanner(lang)+'\n':'')+switcher+'\n'+main+'\n</main>\n'+footer+'\n<script src="/js/business-data.js"></script>\n<script src="/js/main.js" defer></script>\n</body>\n</html>\n';
}
// The user-supplied Food Only photo is shared across the five service pages only.
const foodOnlyImage='/img/food-only-crispy-dory.webp';
const foodOnlyPhotoCopy={
  th:['ปลาดอรี่ทอดกรอบสีทองในถาดสแตนเลส','ปลาดอรี่ทอดกรอบ — ตัวอย่างเมนูอาหารพร้อมส่งของเรา'],
  en:['Golden crispy breaded dory in a stainless steel tray','Crispy breaded dory — an example of our Food Only menu'],
  ms:['Ikan dori goreng rangup dalam dulang keluli tahan karat','Ikan dori goreng rangup — contoh hidangan kami yang siap dihantar'],
  id:['Ikan dori goreng tepung renyah dalam nampan baja tahan karat','Ikan dori goreng tepung — contoh hidangan siap antar kami'],
  ar:['سمك دوري مقلي بتغليفة ذهبية مقرمشة في صينية من الفولاذ المقاوم للصدأ','سمك دوري مقرمش — مثال على أطباقنا الجاهزة للتوصيل']
};
function patchFoodOnlyImage(html,lang){
 const [alt,caption]=foodOnlyPhotoCopy[lang];
 const figure=/<figure class="v2-food-photo">[\s\S]*?<\/figure>/;
 if(!figure.test(html))throw Error('Missing Food Only hero figure: '+lang);
 const og=/<meta property="og:image" content="[^"]+">/;
 if(!og.test(html))throw Error('Missing Food Only share image: '+lang);
 return html.replace(figure,'<figure class="v2-food-photo"><img src="'+foodOnlyImage+'" alt="'+esc(alt)+'" width="1254" height="1254" loading="eager" fetchpriority="high"><figcaption>'+esc(caption)+'</figcaption></figure>')
   .replace(/<meta property="og:image:alt" content="[^"]*">\r?\n?/g,'')
   .replace(og,'<meta property="og:image" content="'+origin+foodOnlyImage+'">\n<meta property="og:image:alt" content="'+esc(alt)+'">');
}

function patchCaseTeaser(html,lang){
 const block=renderCaseTeaser(lang,esc),re=/<!-- CASE:SPORTS:START -->[\s\S]*?<!-- CASE:SPORTS:END -->/;
 if(re.test(html))return html.replace(re,()=>block);
 const anchor='<!-- BUSINESS-RULES:CATERING -->';
 if(!html.includes(anchor))throw Error('Missing Food Only marker: '+lang);
 return html.replace(anchor,()=>block+'\n'+anchor);
}

const portfolioCopy=JSON.parse(read('data/portfolio-public-copy.json'));
function portfolioPageInfo(lang){
 const labels=portfolioCopy.locale[lang],p=lang==='th'?'':'/'+lang, fallback=['ms','id','ar'].includes(lang)?'/en':p;
 const t=key=>{if(!(key in labels))throw Error('Missing portfolio copy '+lang+' '+key);return esc(labels[key])};
 const targets={meal:p+(fallback!==p?'/popular-menu.html':'/corporate.html'),buffet:fallback+'/buffet.html',live:fallback+'/live-cooking-station.html',food:p+'/food-only.html',snack:fallback+'/snack-box.html'};
 const names={meal:'ข้าวกล่อง',buffet:'บุฟเฟต์',live:'Live Station',food:'Food Only',snack:'Snack Box'};
 const gallery=portfolioCopy.gallery.map(x=>'<article class="eed-flow-blog-card"><a href="'+targets[x.category]+'"><img src="'+x.path+'" alt="'+t(x.captionKey)+'" loading="lazy" decoding="async"></a><div><h3><a href="'+targets[x.category]+'">'+esc(labels[names[x.category]]||'Snack Box')+'</a></h3><p>'+t(x.captionKey)+'</p></div></article>').join('');
 const title=labels['ผลงานของเรา'],description=labels['เรื่องราวงานจริง และภาพตัวอย่างบริการของ EED HALAL'],caseTitle=t('ดูแลอาหารฮาลาลให้ทีมฟุตบอลเยาวชนสิงคโปร์');
 return {title,description,image:portfolioCopy.case.cover,url:p+'/portfolio.html',body:'<section class="eed-flow-blog-page"><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p><h2>'+t('เรื่องราวจากงานจริง')+'</h2><article class="eed-flow-split"><a href="'+casePath(lang)+'"><img class="eed-flow-portrait" src="'+portfolioCopy.case.cover+'" alt="'+t('ภาพการจัดส่งอาหารสำหรับทีมกีฬา')+'" loading="lazy"></a><div><p class="eed-flow-label">'+t('ธันวาคม 2569 · ทีมกีฬา')+'</p><h2><a href="'+casePath(lang)+'">'+caseTitle+'</a></h2><p>'+t('บันทึกงานเดือนธันวาคม: วางแผนอาหารฮาลาลมื้อกลางวันและเย็นตลอด 14 วัน ตามตารางทีม และปรับรสชาติให้เผ็ดน้อยลงตามคำแนะนำของผู้รับประทาน โดยไม่เปิดเผยชื่อทีมหรือข้อมูลส่วนบุคคลของเด็ก')+'</p><a class="eed-flow-link" href="'+casePath(lang)+'">'+t('อ่านเรื่องราวงานนี้ →')+'</a></div></article><h2 style="margin-top:2rem">'+t('ภาพตัวอย่างบริการ')+'</h2><p>'+t('ภาพที่เผยแพร่บนเว็บไซต์ของเรา แยกตามประเภทบริการ ไม่ระบุชื่อหรือวันที่ของงานที่ยังไม่ได้ยืนยัน')+'</p><div class="eed-flow-blog-grid">'+gallery+'</div></section>'};
}
function editorialPage(lang,page,info){
 const isLocal=copy[lang]!=null;
 const canonical=origin+info.url, article=page.startsWith('blog/')&&page!=='blog/index.html';
 const publisher={'@type':'Organization','@id':origin+'/#organization',name:rules.business.name,url:origin+'/',...(!isLocal?{description:rules.positioning[lang==='en'?'descriptionEn':'descriptionTh']}:{})};
 const graph={'@context':'https://schema.org','@graph':[publisher,{'@type':'WebPage','@id':canonical+'#webpage',url:canonical,name:esc(info.title)+' | EED HALAL',description:esc(info.description),inLanguage:lang,...(article?{mainEntity:{'@id':canonical+'#article'}}:{})},...(article?[{'@type':'Article','@id':canonical+'#article',headline:info.title,description:info.description,url:canonical,inLanguage:lang,image:origin+info.image,author:{'@id':publisher['@id']},publisher:{'@id':publisher['@id']},mainEntityOfPage:{'@id':canonical+'#webpage'}}]:[])]};
 const header=isLocal?navigation(lang,copy[lang],page):'<div id="nav"></div>';
 const footer=isLocal?'<footer class="v2-int-footer"><div class="container"><p>'+esc(copy[lang].footer)+'</p>'+picker(lang,copy[lang].lang,page)+'<a href="/'+lang+'/contact.html">'+esc(navLabels[lang].contact)+'</a></div></footer>':read(langs[lang].slice(1)).match(/<!-- BUSINESS-RULES:SERVICE-LINKS -->[\s\S]*?<!-- \/BUSINESS-RULES:SERVICE-LINKS -->/)[0]+'\n<div id="footer"></div>';
 return '<!DOCTYPE html>\n<html lang="'+lang+'"'+(lang==='ar'?' dir="rtl"':'')+'>\n<head>\n'+gtm+'\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(info.title)+' | EED HALAL</title>\n<meta name="description" content="'+esc(info.description)+'">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<link rel="canonical" href="'+canonical+'">\n'+alternates(page)+'\n<link rel="stylesheet" href="/css/style.css">\n<link rel="icon" type="image/jpeg" href="/img/logo.jpg">\n<link rel="llms.txt" href="/llms.txt">\n<meta property="og:type" content="'+(article?'article':'website')+'">\n<meta property="og:title" content="'+esc(info.title)+'">\n<meta property="og:description" content="'+esc(info.description)+'">\n<meta property="og:url" content="'+canonical+'">\n<meta property="og:image" content="'+origin+(info.image||'/img/buffet-hero-setup.jpg')+'">\n<script type="application/ld+json">\n'+JSON.stringify(graph,null,2)+'\n</script>\n</head>\n<body'+(isLocal?' class="v2-international"':'')+'>\n'+gtmBody+'\n'+header+'\n<main id="main-content">'+info.body+'</main>\n'+footer+'\n<script src="/js/business-data.js"></script>\n<script src="/js/tracking-config.js"></script>\n<script src="/js/main.js"></script>\n</body>\n</html>\n';
}
function patchEditorialIndexAlternates(html){const re=/<link rel="alternate" hreflang="th"[^>]*>\s*<link rel="alternate" hreflang="en"[^>]*>\s*(?:<link rel="alternate" hreflang="(?:ms|id|ar)"[^>]*>\s*)*<link rel="alternate" hreflang="x-default"[^>]*>/;if(!re.test(html))throw Error('Missing blog index alternate tags');return html.replace(re,alternates('blog/index.html'));}
function patchEditorialSitemap(raw){
 const urls=editorialLocales.flatMap(lang=>{const pre=lang==='th'?'':'/'+lang;return [origin+pre+'/portfolio.html',origin+pre+'/blog/index.html',...articleSlugs.map(slug=>origin+pre+'/blog/'+slug+'.html')];});
 const missing=urls.filter(u=>!raw.includes('<loc>'+u+'</loc>'));
 if(!missing.length)return raw;
 return raw.replace('</urlset>',missing.map(u=>'  <url>\n    <loc>'+u+'</loc>\n    <lastmod>2026-12-30</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>').join('\n')+'\n</urlset>');
}

let changed=0;
function plan(p,s){let old;try{old=read(p)}catch{old=''};const norm=x=>x.replaceAll('\r\n','\n');if(norm(old)===norm(s))return;changed++;if(process.argv.includes('--write')){mkdirSync(path.dirname(path.join(root,p)),{recursive:true});writeFileSync(path.join(root,p),s,'utf8');console.log('Updated '+p)}else console.log('Drift '+p)}
for(const [lang,d] of Object.entries(copy)){
  plan(langs[lang].slice(1),patchFrozenService(patchFoodOnlyDiscovery(patchFoodOnlyPricing(patchFoodOnlyImage(output(lang,d),lang),lang,esc,rules),lang,esc,rules),lang,'foodOnly'));
  for(const page of ['popular-menu.html','contact.html'])plan(pagePaths(page)[lang].slice(1),page==='popular-menu.html'?patchFrozenService(extraPage(lang,d,page),lang,'mealBox'):extraPage(lang,d,page));
  plan(lang+'/index.html',marqueeHomeAssets(homePage(lang,d)));
}
for(const lang of ['th','en']){const home=(lang==='th'?'':'en/')+'index.html';plan(home,marqueeHomeAssets(patchThaiEnglishHome(patchHomeAlternates(read(home).replaceAll('\r\n','\n')),lang)));}
for(const lang of ['th','en'])plan(langs[lang].slice(1),patchFoodOnlyDiscovery(patchFoodOnlyPricing(patchFoodOnlyImage(patchCaseTeaser(read(langs[lang].slice(1)).replaceAll('\r\n','\n'),lang),lang),lang,esc,rules),lang,esc,rules));
for(const lang of Object.keys(langs))plan(casePath(lang).slice(1),casePage(lang));
for(const lang of editorialLocales){
 const prefix=lang==='th'?'':lang+'/';
 plan(prefix+'portfolio.html',editorialPage(lang,'portfolio.html',portfolioPageInfo(lang)));
 for(const slug of articleSlugs)plan(prefix+'blog/'+slug+'.html',editorialPage(lang,'blog/'+slug+'.html',editorialBody(lang,slug)));
 const index=prefix+'blog/index.html';
 if(['th','en'].includes(lang))plan(index,patchEditorialIndexAlternates(patchBlogIndex(read(index).replaceAll('\r\n','\n'),lang)));
 else plan(index,editorialPage(lang,'blog/index.html',editorialIndex(lang)));
}
plan('sitemap.xml',patchEditorialSitemap(read('sitemap.xml').replaceAll('\r\n','\n')));
if(changed&&!process.argv.includes('--write'))process.exitCode=1;
console.log('International pages '+(changed?'changed/drift '+changed:'verified'));
