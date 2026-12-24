/* EED HALAL — popular-menu hydrate (SEO-safe)
 * Keeps static HTML for crawlers (Google/AI) — only enhances for humans with JS.
 * Reads EED_MENUS + planner-overrides.json + localStorage and re-renders:
 *  - #popularMenuGrid  (16 cards)
 *  - #fullMenuBody     (full menu list, grouped by product level)
 * If data is available. If JS fails or file missing, static HTML remains.
 *
 * EED_MENUS is the Thai catalogue. On an /en/ page this file also needs
 * js/menu-data-en.js, which carries the same ids in English; without it the
 * page keeps its generated English markup instead of being redrawn in Thai.
 */
(function(){
  'use strict';
  var GRID_ID = 'popularMenuGrid';
  var FULL_ID = 'fullMenuBody';
  var LS_SELLING = 'eed_selling_v1';
  var LS_MINS = 'eed_mins_v1';
  var LS_IMAGES = 'eed_images_v1';
  var LS_NAMES = 'eed_names_v1';
  var LS_TIERS = 'eed_tiers_v1';
  var LS_DELETED = 'eed_deleted_v1';
  var LS_NEW_MENUS = 'eed_new_menus_v1';
  var LS_TOPPINGS = 'eed_toppings_v1';
  // Set from the published planner so the list follows the owner's edits; falls
  // back to EED_DEFAULT_TOPPINGS (js/menu-data.js) when the fetch fails.
  var PUBLISHED_TOPPINGS = null;

  // Popular menu IDs in order — edit here to control what shows on popular-menu.html.
  // The menu publish pipeline may override this via data/planner-overrides.json
  // `popular` (central draft `popular`); the file below stays as the fallback.
  var POPULAR_IDS = [16,1,2,3,4,17,5,24,6,18,31,8,14,19,38,37];
  var PUBLISHED_POPULAR = null;
  var PUBLISHED_SORT = null;

// Full-menu sections are grouped by product LEVEL (data/business-rules.json ->
// services.mealBox.tiers), which is the only grouping a menu has. Order here
// is the display order and matches the level chips and the tier table.
var FALLBACK_TH = [
    { key: 'classic',   emoji: '🍚', label: 'Classic — ข้าวกล่องคุมงบ' },
    { key: 'signature', emoji: '✨', label: 'Signature — สองอย่างในกล่องเดียว' },
    { key: 'executive', emoji: '👑', label: 'Executive — พรีเมียมพร้อมเสิร์ฟ' }
  ];
  var FALLBACK_EN = [
    { key: 'classic',   emoji: '🍚', label: 'Classic — budget-friendly rice boxes' },
    { key: 'signature', emoji: '✨', label: 'Signature — two dishes in one box' },
    { key: 'executive', emoji: '👑', label: 'Executive — premium, plated to serve' }
  ];
var DEFAULT_EMOJI = '🍽';

  // The level list is a closed set from business-rules.json, so the fallbacks
  // above ARE it. The one safety net kept here: a menu carrying a level the
  // rules do not declare still gets a section, so no dish can disappear from
  // the page.
  function mergeCats(declared, fallback) {
    var out = [];
    var seen = {};
    fallback.forEach(function (item) {
      seen[item.key] = true;
      out.push(item);
    });
    if (typeof EED_MENUS !== 'undefined' && Array.isArray(EED_MENUS)) {
      EED_MENUS.forEach(function (menu) {
        var key = menu && menu.tier ? String(menu.tier) : 'classic';
        if (!key || seen[key]) return;
        seen[key] = true;
        out.push({ key: key, emoji: DEFAULT_EMOJI, label: key });
      });
    }
    return out;
  }
  var CATS_TH = mergeCats(null, FALLBACK_TH);
  var CATS_EN = mergeCats(null, FALLBACK_EN);

  function escapeHtml(s){
    return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function isEnPath(){
    return window.location.pathname.indexOf('/en/')===0 || window.location.pathname.indexOf('/en')!==-1;
  }
  function fixImagePath(src){
    if(!src) return src;
    if(isEnPath() && src.indexOf('img/')===0) return '../' + src;
    return src;
  }

  function applyCatalog(data){
    if(!data || typeof data!=='object' || typeof EED_MENUS==='undefined') return;
    var fields={prices:'price',mins:'minPerMenu',images:'image',names:'name',tiers:'tier'};
    Object.keys(fields).forEach(function(key){
      var values=data[key];
      if(!values || typeof values!=='object') return;
      Object.keys(values).forEach(function(id){
        for(var i=0;i<EED_MENUS.length;i++){
          if(String(EED_MENUS[i].id)!==String(id)) continue;
          var value=values[id];
          if(key==='prices') value=parseFloat(value);
          if(key==='mins') value=parseInt(value,10);
          if(value!==undefined && value!==null && value!=='') EED_MENUS[i][fields[key]]=value;
          break;
        }
      });
    });
    if(Array.isArray(data.toppings)){
      PUBLISHED_TOPPINGS = data.toppings.map(function(t){ return {name:String(t && t.name || '').trim(),price:Number(t && t.price)}; }).filter(function(t){ return t.name; });
      EED_MENUS.forEach(function(menu){ menu.toppings=data.toppings.map(function(t){ return {name:String(t.name),price:parseInt(t.price,10)||0}; }); });
    }
    if(Array.isArray(data.deleted)) EED_MENUS=EED_MENUS.filter(function(menu){ return data.deleted.indexOf(menu.id)===-1 && data.deleted.indexOf(String(menu.id))===-1; });
    if(Array.isArray(data.popular) && data.popular.length) PUBLISHED_POPULAR = data.popular.map(String);
    if(data.sortOrder && typeof data.sortOrder==='object'){
      PUBLISHED_SORT = {};
      Object.keys(data.sortOrder).forEach(function(id){ PUBLISHED_SORT[String(id)] = data.sortOrder[id]; });
      EED_MENUS.forEach(function(menu){
        if(PUBLISHED_SORT[String(menu.id)]!==undefined) menu.sortOrder = PUBLISHED_SORT[String(menu.id)];
      });
    }
    if(Array.isArray(data.newMenus)) data.newMenus.forEach(function(menu){
      if(!menu || menu.id===undefined || !menu.name || EED_MENUS.some(function(item){ return String(item.id)===String(menu.id); })) return;
      EED_MENUS.push({id:menu.id,name:String(menu.name),price:parseFloat(menu.price)||0,tier:String(menu.tier||'classic'),image:String(menu.image||''),desc:String(menu.desc||''),badge:String(menu.badge||''),minPerMenu:parseInt(menu.minPerMenu,10)||5,toppings:Array.isArray(data.toppings)?data.toppings.map(function(t){ return {name:String(t.name),price:parseInt(t.price,10)||0}; }):[]});
    });
  }

  function applyOverrides(){
    try{ applyCatalog({prices:JSON.parse(localStorage.getItem(LS_SELLING)||'null'),mins:JSON.parse(localStorage.getItem(LS_MINS)||'null'),images:JSON.parse(localStorage.getItem(LS_IMAGES)||'null'),names:JSON.parse(localStorage.getItem(LS_NAMES)||'null'),tiers:JSON.parse(localStorage.getItem(LS_TIERS)||'null'),deleted:JSON.parse(localStorage.getItem(LS_DELETED)||'null'),newMenus:JSON.parse(localStorage.getItem(LS_NEW_MENUS)||'null'),toppings:JSON.parse(localStorage.getItem(LS_TOPPINGS)||'null')}); }catch(e){}
  }

  /* ─── English copy ───
   * EED_MENUS carries Thai names, so rendering it unchanged swapped every
   * English dish name on the English page for a Thai one the moment this file
   * ran. js/menu-data-en.js holds the same ids in English, generated from
   * data/menu-copy-en.json, so the swap is by id and never guesses a wording.
   *
   * Gated on the page being an English one, not merely on the file being
   * loaded: a Thai page that picked up the extra <script> would otherwise be
   * redrawn in English, which is the same bug wearing the other language.
   *
   * A dish with no English entry is dropped rather than shown in Thai: the page
   * is generated from the same file and refuses to build without a name for
   * every live menu, so reaching this branch means the runtime file is older
   * than the catalogue. Better a missing dish, loudly, than a wrong language.
   */
  function applyEnglishCopy(){
    if(!isEnPath()) return;
    if(typeof EED_MENU_COPY_EN==='undefined' || !EED_MENU_COPY_EN) return;
    var missing=[];
    EED_MENUS=Array.isArray(EED_MENUS)?EED_MENUS.filter(function(m){
      var entry=EED_MENU_COPY_EN[String(m.id)];
      if(!entry || !entry.name){ missing.push(m.id); return false; }
      m.name=entry.name;
      if(entry.desc) m.desc=entry.desc;
      // The English cards are generated without a badge, and the owner's label
      // is Thai for several dishes ("ใหม่", "พรีเมียม"), so it stays off here.
      m.badge='';
      return true;
    }):EED_MENUS;
    if(missing.length) console.warn('[popular-menu-hydrate] no English copy for menu id(s):', missing.join(', '));
  }

  // On an English page the Thai catalogue is the wrong language, not a fallback:
  // without the English runtime file the safe output is the markup the page
  // already ships, not a redraw of the same page in Thai.
  function hasEnglishCopy(){
    return typeof EED_MENU_COPY_EN!=='undefined' && !!EED_MENU_COPY_EN;
  }

  function loadServerOverrides(cb){
    if(location.protocol==='file:'){ if(cb) cb(); return; }
    var urls=['/data/planner-overrides.json','data/planner-overrides.json','./data/planner-overrides.json','../data/planner-overrides.json'];
    var i=0;
    function next(){
      if(i>=urls.length){ if(cb) cb(); return; }
      fetch(urls[i++]+'?t='+Date.now(),{cache:'no-store'}).then(function(r){
        if(!r.ok) throw new Error('not ok');
        return r.json();
      }).then(function(data){
        try{ if(typeof EED_CATALOG_RELEASE === "undefined" || data.exportedAt === EED_CATALOG_RELEASE) applyCatalog(data); }catch(e){}
        if(cb) cb();
      }).catch(next);
    }
    next();
  }

  /* The tag pinned to the photo, matching tagText()/tagTextEn() in
   * scripts/popular-menu-page.mjs. On an English page a Thai badge is skipped
   * and nothing is said in its place: this grid is already the "Popular Menu"
   * section, so a "Best seller" badge on all of it would say nothing. */
  function tagText(m, en){
    var own = String(m.badge || '').trim();
    if(en && /[\u0E00-\u0E7F]/.test(own)) return '';
    return own;
  }

  /* ─── Price and minimum on a card ───
   * The static English markup prints both under the dish name, so redrawing the
   * card must print them too: hydrating without them took the figure away from
   * every visitor who does have JS — exactly the people this file exists for.
   * Both numbers come from EED_MENUS, which applyCatalog() keeps in step with
   * the published catalogue (prices[] and mins[]), so nothing is guessed here.
   * Wording follows the page's language the same way the toppings list does.
   */
  function priceCell(m, en){
    var price = Number(m.price);
    if(!isFinite(price) || price <= 0) return '';
    var unit = en ? '/ box' : '/ กล่อง';
    var money = en ? 'THB' : 'บาท';
    return '<p style="font-size:1.05rem;font-weight:800;color:var(--primary);margin:0.15rem 0 0">'+price+' '+money+'<span style="font-size:0.75rem;font-weight:600;color:var(--text-muted);margin-left:0.25rem">'+unit+'</span></p>';
  }
  function minCell(m, en){
    var min = parseInt(m.minPerMenu, 10);
    if(!isFinite(min) || min < 1) return '';
    var text = en ? 'Min '+min+' '+(min===1?'box':'boxes') : 'ขั้นต่ำ '+min+' กล่อง';
    return '<p style="font-size:0.8rem;font-weight:600;color:var(--text-muted);margin:0.2rem 0 0">'+text+'</p>';
  }

  /* The compact full-list line: price and minimum on one row, so a dish listed
   * by name still reads as the same product as a photographed one. */
  function priceInline(m, en){
    var price = Number(m.price);
    if(!isFinite(price) || price <= 0) return '';
    var money = en ? price+' THB / box' : price+' บาท/ กล่อง';
    var min = parseInt(m.minPerMenu, 10);
    var tail = (isFinite(min) && min >= 1)
      ? (en ? ' · Min '+min+' '+(min===1?'box':'boxes') : ' · ขั้นต่ำ '+min+' กล่อง')
      : '';
    return '<span class="pm-price-unit">'+money+tail+'</span>';
  }

  /* ─── Order path ───
   * The generated English markup carries an order button on every dish, and this
   * file redraws both containers the moment the page loads. Without the same
   * button here the visitor who has JavaScript — the one this file exists for —
   * would be left with a catalogue and no way to act on the dish they just read.
   * The message is the dish they clicked, pre-typed; see lineHref() in
   * scripts/popular-menu-page.mjs for why the name is worth carrying across. */
  var LINE_URL = 'https://line.me/R/ti/p/%40eedhalal';
  var CTA_STYLE = 'display:block;margin-top:auto;padding:12px 20px;border:1px solid #1d6b3e;border-radius:3px;background:transparent;color:#1d6b3e;font-weight:700;font-size:14px;text-align:center;text-decoration:none;white-space:nowrap';
  var CTA_HOVER = 'onmouseover="this.style.background=\'#1d6b3e\';this.style.color=\'#fff\'" onmouseout="this.style.background=\'transparent\';this.style.color=\'#1d6b3e\'"';
  function orderMessage(m, en){
    var price = Number(m.price);
    var withPrice = (isFinite(price) && price > 0) ? (en ? ' ' + price + ' THB/box' : ' ' + price + ' บาท/กล่อง') : '';
    return en
      ? 'Interested in ' + (m.name||'') + withPrice + ', ___ boxes, on ___ , delivered to ___'
      : 'สนใจเมนู ' + (m.name||'') + withPrice + ' จำนวน ___ กล่อง วันที่ ___ จุดส่ง ___';
  }
  function orderCta(m, en, source){
    var href = LINE_URL + '?text=' + encodeURIComponent(orderMessage(m, en));
    return '<a style="'+CTA_STYLE+'" '+CTA_HOVER+' href="'+href+'" target="_blank" rel="noopener noreferrer" data-track-event="lead_line_click" data-track-section="popular_menu" data-track-source="'+source+'">'
      + (en ? 'Order this menu' : 'สั่งเมนูนี้') + '</a>';
  }

  /* ─── Popular Grid ─── */
  function getPopularMenus(){
    if(typeof EED_MENUS==='undefined' || !Array.isArray(EED_MENUS) || !EED_MENUS.length) return [];
    var hasPopularFlag = EED_MENUS.some(function(m){ return m.popular === true; });
    if(hasPopularFlag){
      var flagged = EED_MENUS.filter(function(m){ return m.popular === true; });
      flagged.sort(function(a,b){
        if(a.popularRank!==undefined && b.popularRank!==undefined) return a.popularRank - b.popularRank;
        if(a.popularRank!==undefined) return -1;
        if(b.popularRank!==undefined) return 1;
        var aScore = (a.badge && a.badge.indexOf('Best')!==-1 ? 0 : a.badge==='ใหม่' ? 1 : 2);
        var bScore = (b.badge && b.badge.indexOf('Best')!==-1 ? 0 : b.badge==='ใหม่' ? 1 : 2);
        if(aScore!==bScore) return aScore-bScore;
        return a.price - b.price;
      });
      return flagged.slice(0,16);
    }
    var byId = {};
    EED_MENUS.forEach(function(m){ byId[String(m.id)] = m; });
    var order = (PUBLISHED_POPULAR && PUBLISHED_POPULAR.length) ? PUBLISHED_POPULAR : POPULAR_IDS.map(String);
    var list = [];
    order.forEach(function(id){
      if(byId[String(id)]) list.push(byId[String(id)]);
    });
    if(list.length < 12){
      var remaining = EED_MENUS.filter(function(m){ return list.indexOf(m)===-1; })
        .sort(function(a,b){
          var aScore = (a.badge && a.badge.indexOf('Best')!==-1 ? 0 : a.badge==='ใหม่' ? 1 : 2);
          var bScore = (b.badge && b.badge.indexOf('Best')!==-1 ? 0 : b.badge==='ใหม่' ? 1 : 2);
          if(aScore!==bScore) return aScore-bScore;
          return a.price - b.price;
        });
      list = list.concat(remaining.slice(0, 16 - list.length));
    }
    return list.slice(0, 16);
  }

  function renderGrid(){
    var grid = document.getElementById(GRID_ID);
    if(!grid) return;
    if(typeof EED_MENUS==='undefined') return;
    var menus = getPopularMenus();
    if(!menus.length) return;
    try{
      var photoMenus = menus.filter(function(m){ return m.image && !/logo\.(png|jpg|jpeg|webp)$/i.test(m.image); });
      var nameOnlyMenus = menus.filter(function(m){ return !m.image; });
      var en = isEnPath();
      var html = photoMenus.map(function(m){
        var tag = tagText(m, en);
        var bestSeller = tag ? '<span style="position:absolute;top:0.6rem;left:0.6rem;background:#a87e1f;color:#fff;font-size:0.72rem;font-weight:800;letter-spacing:.02em;padding:0.2rem 0.55rem;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.25)">'+escapeHtml(tag)+'</span>' : '';
        return '<div style="position:relative;background:var(--white);border-radius:var(--radius-xl);box-shadow:var(--shadow-sm);overflow:hidden;display:flex;flex-direction:column">'
          + '<div style="aspect-ratio:4/3;overflow:hidden">'
          + '<img src="'+escapeHtml(fixImagePath(m.image))+'" alt="'+escapeHtml(m.name)+' EED HALAL" style="width:100%;height:100%;object-fit:cover;display:block" loading="lazy" onerror="this.style.display=\'none\'">'
          + '</div>'
          + bestSeller
          + '<div style="padding:1.25rem 1.25rem 1.5rem;display:flex;flex-direction:column;gap:0.4rem;flex:1">'
          + '<h4 style="font-size:1.25rem;font-weight:900;color:var(--text);margin:0">'+escapeHtml(m.name)+'</h4>'
          + '<p style="font-size:0.8rem;line-height:1.7;opacity:0.7;color:var(--text);margin:0">'+escapeHtml(m.desc||'')+'</p>'
          + priceCell(m, en) + minCell(m, en)
          + orderCta(m, en, 'popular_menu_card_en')
          + '</div>'
          + '</div>';
      }).join('');
      if (nameOnlyMenus.length) {
        html += nameOnlyMenus.map(function(m){
          return '<div class="pm-name-only"><span class="pm-name-only-text">'+escapeHtml(m.name)+'</span>'+orderCta(m, en, 'popular_menu_card_en')+'</div>';
        }).join('');
      }
      grid.innerHTML = html;
      grid.setAttribute('data-hydrated','true');
      try{ document.dispatchEvent(new CustomEvent('popularMenuHydrated', {detail:{count:menus.length}})); }catch(e){}
    }catch(e){
      console.warn('[popular-menu-hydrate] grid failed, keeping static:', e);
    }
  }

  /* ─── Full Menu ─── */
  function renderFullMenu(){
    var body = document.getElementById(FULL_ID);
    if(!body) return;
    if(typeof EED_MENUS==='undefined') return;
    var cats = isEnPath() ? CATS_EN : CATS_TH;
    try{
      var html = cats.map(function(cat){
        var items = EED_MENUS.filter(function(m){ return (m.tier || 'classic')===cat.key; });
        if(PUBLISHED_SORT){
          items = items.slice().sort(function(a,b){
            var oa = PUBLISHED_SORT[String(a.id)], ob = PUBLISHED_SORT[String(b.id)];
            if(oa===undefined) oa = 1e9; if(ob===undefined) ob = 1e9;
            return oa - ob;
          });
        }
        if(!items.length) return '';
        var dots = '<span class="menu-item-dots"></span>';
        var itemsWithImage = items.filter(function(m){ return m.image; });
        var itemsNameOnly = items.filter(function(m){ return !m.image; });
        var itemHtml = itemsWithImage.map(function(m){
          return '<div class="menu-item"><span class="menu-item-name">'+escapeHtml(cat.emoji)+' '+escapeHtml(m.name)+priceInline(m, true)+'</span>'+dots+orderCta(m, true, 'popular_menu_row_en')+'</div>';
        }).join('');
        var nameOnlyHtml = itemsNameOnly.map(function(m){
          return '<div class="menu-item pm-name-only"><span class="pm-name-only-text">'+escapeHtml(m.name)+priceInline(m, true)+'</span>'+orderCta(m, true, 'popular_menu_row_en')+'</div>';
        }).join('');
        return '<div style="margin-bottom:2.5rem">'
          + '<h4 style="font-size:1.15rem;font-weight:900;color:var(--primary);margin:0 0 1rem">'+escapeHtml(cat.emoji)+' '+escapeHtml(cat.label)+'</h4>'
          + '<div class="menu-item-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:0.35rem 1.25rem">'
          + itemHtml + (itemHtml && nameOnlyHtml ? '' : '') + nameOnlyHtml
          + '</div></div>';
      }).join('');
      body.innerHTML = html;
      body.setAttribute('data-hydrated','true');
    }catch(e){
      console.warn('[popular-menu-hydrate] full menu failed, keeping static:', e);
    }
  }

  function renderToppingsHydrate(){
  var toppingsList = document.getElementById('pm-toppings-list');
  if(!toppingsList) return;
  var source = Array.isArray(PUBLISHED_TOPPINGS) && PUBLISHED_TOPPINGS.length
    ? PUBLISHED_TOPPINGS
    : (typeof EED_DEFAULT_TOPPINGS !== 'undefined' ? EED_DEFAULT_TOPPINGS : []);
  var en = isEnPath();
  toppingsList.innerHTML = source.map(function(t){
    // Keyed by the Thai name in the catalogue, the way the static page resolves
    // a topping. A topping with no English name is left out, not shown in Thai.
    var raw = String(t && t.name || '').trim();
    var name = escapeHtml(en ? ((typeof EED_TOPPINGS_EN !== 'undefined' && EED_TOPPINGS_EN) ? String(EED_TOPPINGS_EN[raw] || '') : '') : raw);
    if(!name) return '';
    var price = Number(t && t.price);
    var has = isFinite(price) && price > 0;
    return '<li class="pm-topping"' + (has ? ' data-price="'+price+'"' : '') + '>'
      + '<span class="pm-topping-name">'+name+'</span>'
      + '<span class="pm-topping-price' + (has ? '' : ' pm-topping-price-none') + '">'
      + (has ? (en ? '+'+price+' THB' : '+'+price+' บาท') : (en ? 'Ask us' : 'สอบถามราคา'))
      + '</span></li>';
  }).join('');
}

function init(){
  if(typeof EED_MENUS==='undefined') return;
  if(isEnPath() && !hasEnglishCopy()){
    console.warn('[popular-menu-hydrate] js/menu-data-en.js is missing; keeping the generated English menu instead of redrawing it in Thai');
    return;
  }
  applyEnglishCopy();
  // Legacy internal browser overrides are not an authorized source of public prices for a versioned catalogue.
  if (typeof EED_CATALOG_RELEASE === "undefined") applyOverrides();
  if(typeof EED_HIDDEN_MENU_IDS !== "undefined") applyCatalog({deleted:EED_HIDDEN_MENU_IDS});
  var rendered = false;
  function doRender(){
    if(rendered) return;
    rendered = true;
    renderGrid();
    renderFullMenu();
    renderToppingsHydrate();
  }
  doRender();
  loadServerOverrides(function(){
    // The catalogue can add or drop dishes after the first render, so the
    // English words are re-applied to whatever is left before drawing again.
    if(typeof EED_HIDDEN_MENU_IDS !== "undefined") applyCatalog({deleted:EED_HIDDEN_MENU_IDS});
    applyEnglishCopy();
    doRender();
    renderGrid();
    renderFullMenu();
    renderToppingsHydrate();
  });
}

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
