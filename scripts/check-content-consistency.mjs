import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {listHtml} from './check-public-site.mjs';
import {patchFoodOnlyPricing,validateFoodOnlyContract} from './food-only-pricing.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const LANGS=['th','en','ms','id','ar'];
const excluded=new Set(['budget-planner.html','kitchen-order.html']);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const normalized=s=>String(s).replace(/\\u([0-9a-f]{4})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Math.min(Number(n),0x10ffff))).replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&apos;|&#39;/gi,"'").replace(/[٠-٩۰-۹๐-๙]/g,c=>String(c.charCodeAt(0)%16)).normalize('NFC');
const visible=s=>normalized(s).replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
const minPatterns=[
 /(?:\bThai|\bIndian|\bstandard|\bspecial(?:-preparation)?)\s+(?:menus?\s+(?:have\s+a\s+|at\s+)?|from\s+)?(\d+)\s*[- ]?\s*(?:boxes|box)\s*(?:minimum|\/\s*menu|per menu)/gi,
 /(\d+)\s*-\s*box\s+minimum\b/gi,
 /(?:\bminimums?\s*:\s*(?:Thai|Indian)\s+from\s+)(\d+)\s+boxes\b/gi,
 /(?:\bminimum\s+)(\d+)\s+boxes\s+per\s+(?:Thai|Indian)\s+menu/gi,
 /(?:\bminimum(?:\s+order)?(?:\s+(?:of|is|per menu|per order|quantity))?|\bmin\.?|\bat least)\s*[:=]?\s*(\d+)\s*\+?\s*(?:meal\s+|snack\s+)?(?:boxes|box)\b/gi,
 /(?:ขั้นต่ำ(?:ต่อ(?:เมนู|ออเดอร์|คำสั่งซื้อ))?|อย่างน้อย)\s*[:=]?\s*(\d+)\s*\+?\s*กล่อง/g,
 /(?:minimum|minimal|sekurang-kurangnya|minima|sekurang kurangnya)(?:\s+(?:pesanan|tempahan))?\s*[:=]?\s*(\d+)\s*(?:kotak|box|bungkus)/gi,
 /(?:الحد الأدنى(?: للطلب)?|بحد أدنى)\s*[:=]?\s*(\d+)\s*(?:علبة|علب|صندوق|صناديق|وجبة|وجبات)/g,
];
export function inspectClaims(file,source,rules){
 const issues=[];
 const report=(code,detail)=>issues.push({file,code,detail});
 const raw=normalized(source).replace(/<!--[\s\S]*?-->/g,' ').replace(/<\/?(?:b|strong|em|span|small|bdi|i)\b[^>]*>/gi,'');
 const text=visible(source);
 if(/central\s+islamic\s+council\s+of\s+thailand/i.test(raw))report('CERT_NAME','Obsolete organization name');
 if(rules.business.halalCertificateRecordStatus!=='verified_current'){
   const claims=[
    /\bHALAL\s*[·•|—–]\s*CERTIFIED\b/i,
    /\bCICOT[- ]certified\b/i,
    /\b(?:we are|EED HALAL is)\s+(?:fully\s+)?halal[- ]certified\b/i,
    /\.\s*halal certified\s*\./i,
    /(?:ฮาลาลเซ[ิิ]ร์?ต\s*CICOT|ได้รับการรับรองฮาลาล(?:จาก)?\s*CICOT)/i,
    /\b(?:kami|EED HALAL)\s+(?:telah\s+)?(?:disahkan|bersertifikat|bersijil)\s+halal\b/i,
    /(?:نحن|EED HALAL)\s+(?:حاصلون|حاصلة|معتمدون)\s+على\s+شهادة\s+حلال/i
   ];
   for(const p of claims)if(p.test(raw)||p.test(text))report('CERT_STATUS','Unverified current-certification wording: '+p.source);
 }
 const meal=rules.services.mealBox.minimumOrder,snack=rules.services.snackBox.minimumOrder;
 const mealPage=/(?:corporate|meal-box|popular-menu|halal-box|khao-mok)/i.test(file);
 const snackPage=/snack-box/i.test(file);
 const explicitSnack=/(?:snack\s*box|kotak snek|kotak camilan|กล่องอาหารว่าง|ขนมเบรก|صناديق الوجبات الخفيفة)/i;
 const explicitMeal=/(?:meal\s*box|lunch\s*box|ข้าวกล่อง|nasi kotak|makanan dalam kotak|وجبات معلبة|وجبات في علب)/i;
 const perMenu=/(?:per menu|ต่อเมนู|ต่อรายการ|setiap menu|per menu|لكل قائمة)/i;
 for(const pattern of minPatterns){
  for(const m of raw.matchAll(pattern)){
   const number=Number(m[1]), before=raw.slice(Math.max(0,m.index-120),m.index), after=raw.slice(m.index+m[0].length,m.index+m[0].length+48);
   // Scope the claim to its own line/element rather than nearby unrelated services.
   const context=(before.split(/[<>\n.;]/).at(-1)||'')+' '+m[0]+' '+(after.split(/[<>\n.;]/)[0]||'');
   const hasSnack=explicitSnack.test(context),hasMeal=explicitMeal.test(context);
   const expected=hasSnack&&!hasMeal?snack:hasMeal&&!hasSnack?(perMenu.test(context)?rules.services.mealBox.standardMenuMinimum:meal):snackPage?snack:mealPage?meal:null;
   // A mixed-service page can contain either valid minimum; unexpected numbers never pass.
   if(expected===null?![meal,snack].includes(number):number!==expected)report('MINIMUM',m[0]+'; expected '+(expected??[meal,snack].join(' or '))+' (check service scope)');
  }
 }
 const deposit=rules.paymentTerms.bookingDepositPercent;
 for(const m of raw.matchAll(/(?:deposit(?:\s+of)?|มัดจำ)\s*[:=]?\s*(\d+)\s*%|(\d+)\s*%\s*(?:booking\s+)?deposit\b/gi)){
  const n=Number(m[1]??m[2]);if(n!==deposit)report('DEPOSIT',m[0]+'; expected '+deposit+'%');
 }
 return issues;
}

function block(s){return /<!-- FOOD-ONLY-PRICING:START -->([\s\S]*?)<!-- FOOD-ONLY-PRICING:END -->/.exec(s)?.[1]}
export function inspectFoodPricing(file,html,lang,rules){
 const issues=[],report=(code,detail)=>issues.push({file,code,detail});
 const b=block(html);
 if(!b||(html.match(/<!-- FOOD-ONLY-PRICING:START -->/g)||[]).length!==1){report('FOOD_BLOCK','Missing or duplicated rate table');return issues;}
 // Check labels, units, terms, and all generated rows against the current generator.
 // This is only a drift check. The separate canonical-source gate below is required.
 const rates=rules.services.foodOnly.rates;
 if(!rates)return issues;
 let generated;
 try{generated=block(patchFoodOnlyPricing(html,lang,esc,rules));}catch(error){report("FOOD_SCHEMA",error.message);return issues;}
 if(b.replaceAll('\r\n','\n')!==generated?.replaceAll('\r\n','\n'))report('FOOD_DRIFT','Published rates, terms or labels differ from the localized generator');
 if(!Array.isArray(rates.cooking)||!Array.isArray(rates.protein)||!Array.isArray(rates.examples))return issues;
 if(!rates.examples.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(n=>Number.isInteger(n)&&n>=0&&n<7)))return issues;
 const expected=[...rates.cooking,...rates.protein,...(rates.source==="v2Registry"?(rates.menuNames?[]:rates.verifiedExamplePrices):rates.examples.map(pair=>rates.cooking[pair[0]]+rates.protein[pair[1]]))].filter(n=>n!==null);
 const actual=[...b.matchAll(/<bdi>(\d+)<\/bdi>/g)].map(m=>Number(m[1]));
 if(JSON.stringify(actual)!==JSON.stringify(expected))report('FOOD_PRICE','Published rates or calculated dish totals differ from business-rules.json');
 return issues;
}

export function inspectCanonical(rules){
 const issues=[],report=(code,detail)=>issues.push({file:'data/business-rules.json',code,detail});
 const f=rules.services.foodOnly,r=f.rates;
 if(!r||f.pricingModel!=='wholesaleByRawProteinKg'||r.currency!=='THB'||r.weightBasis!=='rawProteinKg'||r.sameRateAllCustomers!==true)report('FOOD_CANONICAL','Missing canonical wholesale rate model; move owner-approved rates, weight basis and customer policy to business-rules.json before release');
 if(r){
  try{validateFoodOnlyContract(rules);}catch(e){report("FOOD_CONTRACT",e.message);}
  const valid=a=>Array.isArray(a)&&a.length===7&&a.every(n=>(r.source==="v2Registry"&&n===null)||(Number.isFinite(n)&&n>0));
  if(!valid(r.cooking)||!valid(r.protein)||!Array.isArray(r.examples)||r.examples.length!==7||!r.examples.every(p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=0&&n<7)))report('FOOD_SCHEMA','Invalid rates or example formula references');
 }
 const b=rules.business;
 if(!b.halalCertificateIssuerTh||!b.halalCertificateIssuerEn||!b.halalStandardsBodyTh||!b.halalStandardsBodyEn)report('CERT_CANONICAL','Missing canonical issuer and standards-body names');
 if(b.halalCertificateRecordStatus==='verified_current'&&(!b.halalCertificateEvidence||!b.halalCertificateScope||!b.halalCertificateValidUntil||!Number.isFinite(Date.parse(b.halalCertificateValidUntil))||Date.parse(b.halalCertificateValidUntil+'T23:59:59+07:00')<Date.now()))report('CERT_EVIDENCE','Current certification status requires documented evidence, scope and unexpired validity');
 return issues;
}

export async function checkContentConsistency(root=ROOT){
 const rules=JSON.parse(await fs.readFile(path.join(root,'data/business-rules.json'),'utf8'));
 const pages=(await listHtml(root)).filter(f=>!excluded.has(f));
 const extra=['llms.txt','llms-full.md','js/main.js','js/business-data.js','data/rich-menu.json'];
 const files=[...new Set([...pages,...extra])].sort();
 const issues=inspectCanonical(rules);
 for(const file of files){
  const source=await fs.readFile(path.join(root,file),'utf8');
  issues.push(...inspectClaims(file,source,rules));
 }
 for(const lang of LANGS){
  const file=(lang==='th'?'':lang+'/')+'food-only.html';
  if(!pages.includes(file)){issues.push({file,code:'FOOD_PAGE',detail:'Missing public language page'});continue;}
  issues.push(...inspectFoodPricing(file,await fs.readFile(path.join(root,file),'utf8'),lang,rules));
 }
 return {files:files.length,pages:pages.length,issues};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const result=await checkContentConsistency();
 console.log('Content consistency: '+result.pages+' public HTML files, '+result.files+' total scanned sources; '+result.issues.length+' findings');
 for(const i of result.issues)console.error('['+i.code+'] '+i.file+': '+i.detail);
 if(result.issues.length){console.error('RELEASE BLOCKED: resolve findings before publishing.');process.exitCode=1;}
 else console.log('Content consistency gate passed.');
}
