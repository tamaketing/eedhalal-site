import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const locales=['th','en','ms','id','ar'],slugs=['indonesia-eid-ketupat','malaysia-ramadan-bazaar','iftar-shared-traditions'],origin='https://eedhalal.com';
const file=(l,p)=>(l==='th'?'':l+'/')+p, read=(l,p)=>readFileSync(path.join(root,file(l,p)),'utf8');
const pathFor=(l,p)=>'/'+file(l,p);
test('homepage flow is static and all sections unique in every locale',()=>{
 for(const l of locales){const h=read(l,'index.html');for(const id of ['what-we-do','we-offer-you','who-are-we','celebrate-in-style','our-blog','customer-references'])assert.equal((h.match(new RegExp('id="'+id+'"','g'))||[]).length,1,l+' '+id);assert.match(h,/eed-static-hero/);assert.doesNotMatch(h,/eed-home-carousel|eed-carousel-arrow|\/img\/logos\/logo-/);assert.equal((h.match(/<h1(?:\s|>)/g)||[]).length,1);const what=h.match(/<section id="what-we-do"[\s\S]*?<\/section>/)[0];assert.doesNotMatch(what,/<a\s|<button\s/);for(const slug of slugs)assert.ok(h.includes(pathFor(l,'blog/'+slug+'.html')),l+slug);}
});
test('separate localized portfolio and articles have reciprocal hreflang and canonical',()=>{
 for(const p of ['portfolio.html',...slugs.map(s=>'blog/'+s+'.html')])for(const l of locales){const h=read(l,p);assert.ok(h.includes('<link rel="canonical" href="'+origin+pathFor(l,p)+'">'));assert.equal((h.match(/<h1(?:\s|>)/g)||[]).length,1);for(const peer of locales)assert.ok(h.includes('hreflang="'+peer+'" href="'+origin+pathFor(peer,p)+'"'),l+p+peer);if(l==='ar')assert.match(h,/<html lang="ar" dir="rtl">/);if(p==='portfolio.html')assert.ok(h.includes(pathFor(l,'sports-team-catering.html')));else{assert.match(h,/\/img\/blog\/.+\.jpg/);assert.match(h,/creativecommons\.org\/licenses\/by-sa\/4\.0/);assert.match(h,/commons\.wikimedia\.org\/wiki\/File:/);assert.match(h,/"@type":\s*"Article"/);}}
});
test('all editorial routes indexed and not linked to obsolete home hash',()=>{
 const sm=readFileSync(path.join(root,'sitemap.xml'),'utf8');for(const l of locales)for(const p of ['portfolio.html','blog/index.html',...slugs.map(s=>'blog/'+s+'.html')]){const url=origin+pathFor(l,p);assert.equal(sm.split('<loc>'+url+'</loc>').length-1,1,url);}
 const main=readFileSync(path.join(root,'js/main.js'),'utf8');assert.match(main,/PORTFOLIO_PATH = fileAware\(EN_PREFIX \+ '\/portfolio\.html'\)/);assert.doesNotMatch(main,/HOME_PATH \+ '#celebrate-in-style/);assert.doesNotMatch(main,/initHomeCarousel/);
});
test('new blog covers are local and credited',()=>{for(const name of ['indonesia-ketupat.jpg','malaysia-ramadan-bazaar.jpg','iran-iftar.jpg'])assert.ok(existsSync(path.join(root,'img','blog',name)));});

test('customer references contain only approved local assets, not restricted marks, with accessible motion control',()=>{
 const banned=/centara|intertek|magnum|alstom|chulalongkorn|agoda/i;
 for(const l of locales){const h=read(l,'index.html'),strip=h.match(/<section id="customer-references"[\s\S]*?<\/section>/)[0];assert.doesNotMatch(strip,banned);const refs=[...strip.matchAll(/src="(\/img\/customer-references\/[^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(refs).size,15);assert.equal(refs.length,30);for(const ref of refs)assert.ok(existsSync(path.join(root,ref)));assert.match(strip,/class="eed-reference-control"/);assert.doesNotMatch(strip,/type="checkbox"/);assert.match(h,/customer-marquee\.css\?v=20261230-2/);assert.match(h,/customer-marquee\.js\?v=20261230-2/);assert.match(strip,/aria-hidden="true"/);}
 const css=readFileSync(path.join(root,'css/customer-marquee.css'),'utf8');assert.match(css,/prefers-reduced-motion:reduce/);assert.match(css,/animation-play-state:paused/);assert.match(css,/hover:hover\) and \(pointer:fine/);assert.match(css,/data-motion="playing"/);
});
