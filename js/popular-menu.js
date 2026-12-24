/* EED HALAL — popular-menu renderer (production).
 *
 * Data comes from the site's central sources — nothing is duplicated here:
 *  - js/menu-data.js (EED_MENUS: id, name, price, image, desc, tier) via <script>
 *  - data/planner-overrides.json -> deleted[] (menus hidden from customers)
 *
 * Each card shows the per-box price from the published catalogue. A dish the
 * shop cannot quote from its own data (quoteOnly[]) carries no figure, so the
 * price on screen is always one EED can stand behind.
 *
 * There is NO ordering flow on this site. It is a catalogue; every order is
 * placed over LINE. Showing the price answers "how much?", not "order now" —
 * the CTA still routes to LINE. The planner's quoteOnly[] marks dishes whose
 * price the shop has switched off, and those are listed without a figure.
 * Copy buttons use the async clipboard API with a manual-selection fallback.
 */
(function () {
  'use strict';

  var LINE_URL = 'https://line.me/R/ti/p/%40eedhalal'; // Single approved LINE channel.
var GRID_ID = 'pm-grid';
var LIST_ID = 'pm-list';
var TOPPINGS_ID = 'pm-toppings-list';
  // Set once from the published planner; null until that fetch resolves, so the
  // list can tell "the owner deleted every topping" from "we never got the data".
  var PUBLISHED_TOPPINGS = null;
  // Owner's published best-seller ids (data/planner-overrides.json -> popular).
  var PUBLISHED_POPULAR = new Set();
  var SEARCH_ID = 'pm-search';
  var FILTER_ID = 'pm-filter';
  var COUNT_ID = 'pm-count';
  var EMPTY_ID = 'pm-empty';
  // Tier names live in data/business-rules.json; the tier ids are the contract
  // shared with the generated tier table and the homepage cards. The tier is
  // the ONLY grouping a menu has: there is no category axis anywhere, so the
  // filter below replaces the old dish-type filter rather than sitting beside
  // it. Order here is the order the tier table and the level chips use.
  var TIER_LABELS = { classic: 'Classic', signature: 'Signature', executive: 'Executive' };
  var TIER_ORDER = ['classic', 'signature', 'executive'];
  var activeTier = null;

  function tierLabel(tier) {
    return TIER_LABELS[tier] || 'Classic';
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hasDishPhoto(menu) {
    var src = String(menu.image || '').replace(/^\.\.\//, '').replace(/^\//, '');
    return !!src && !/logo\.(png|jpg|jpeg|webp)$/i.test(src);
  }

  function imageCell(menu) {
    var firstChar = (menu.name || '').trim().charAt(0) || '•';
    // Safety net for genuinely broken image files only. Menus whose data
    // points at a brand logo (not a dish photo) render as compact rows
    // instead (see renderRow) — never a misleading image.
    var src = String(menu.image || '').replace(/^\.\.\//, '').replace(/^\//, '');
    if (!hasDishPhoto(menu)) {
      return '<div class="pm-photo-placeholder" aria-hidden="true"><span>' + escapeHtml(firstChar) + '</span></div>';
    }
    return '<img class="pm-photo" src="' + escapeHtml(src) + '" alt="' + escapeHtml(menu.name) + '" loading="lazy" data-fallback="' + escapeHtml(firstChar) + '">';
  }

  function copyButton() {
    return '<button class="pm-btn pm-copy-btn" type="button" data-copy-name>คัดลอกชื่อเมนู</button>';
  }

  // A LINE deep link with the message already typed in. The customer just clicked
  // "สั่งเมนูนี้" on one specific dish, so that dish is what we name in the chat:
  // without it they have to remember the name and type it by hand, and that is
  // where the order is lost. Ignored parameters still open the same chat, so the
  // link cannot break. Mirrors lineHref() in scripts/popular-menu-page.mjs.
  function lineHref(text) {
    var message = String(text || '').trim();
    return message ? LINE_URL + '?text=' + encodeURIComponent(message) : LINE_URL;
  }

  // What the team needs back to quote: the dish, the box count, the date and the
  // drop-off point. The blanks stay in the message on purpose.
  function orderMessage(menu) {
    var price = Number(menu.price);
    var withPrice = isFinite(price) && price > 0 ? ' ' + price + ' บาท/กล่อง' : '';
    return 'สนใจเมนู ' + (menu.name || '') + withPrice + ' จำนวน ___ กล่อง วันที่ ___ จุดส่ง ___';
  }

  function lineCta(label, source, extraClass, menu) {
    return '<a class="pm-btn pm-btn-outline ' + (extraClass || '') + '" href="' + lineHref(menu ? orderMessage(menu) : '') + '" target="_blank" rel="noopener noreferrer" data-track-event="lead_line_click" data-track-section="popular_menu" data-track-source="' + source + '">' + label + ' <span aria-hidden="true">↗</span></a>';
  }

// Per-box price, matching scripts/popular-menu-page.mjs so the page does not
  // reflow when this renderer replaces the static markup. A dish with no
  // quotable price renders no figure rather than a zero.
  function priceCell(menu, extraClass) {
    var price = Number(menu.price);
    if (!isFinite(price) || price <= 0) return '';
    return '<p class="' + extraClass + '">' + price + ' บาท<span class="pm-price-unit">/ กล่อง</span></p>';
  }

  // Per-menu minimum, matching scripts/popular-menu-page.mjs so the static mark
  // and this renderer say the same thing (the page must not reflow either way).
  // The figure is the published catalogue value (standardMenuMinimum); a menu
  // carrying none adds no line rather than a guessed one.
  function minCell(menu, extraClass) {
    var min = parseInt(menu.minPerMenu, 10);
    if (!isFinite(min) || min < 1) return '';
    return '<p class="' + extraClass + '">ขั้นต่ำ ' + min + ' กล่อง</p>';
  }

  // The tag pinned to the photo: the owner's own words first, and the published
  // best-seller list only when they wrote nothing. Matches tagText() in
  // scripts/popular-menu-page.mjs so the static mark and this renderer agree.
  function tagText(menu) {
    var own = String(menu.badge || '').trim();
    if (own) return own;
    return menu.popular ? 'ขายดี' : '';
  }

  // Gold is the best-seller signal, so it belongs only to a dish that is actually
  // on the published best-seller list. Anything else the owner typed per dish
  // ("ใหม่", "พรีเมียม") gets the quiet tag instead of borrowing the claim.
  function flagHtml(menu) {
    var text = tagText(menu);
    if (!text) return '';
    return '<span class="pm-flag pm-flag-' + (menu.popular ? 'best' : 'own') + '">' + escapeHtml(text) + '</span>';
  }

  function renderCard(menu, compact) {
  // The anchor id matches scripts/popular-menu-page.mjs so a shared deep link
  // (popular-menu.html#menu-17) lands on the dish before AND after this
  // renderer replaces the container.
    return '' +
      '<article class="pm-card" id="menu-' + escapeHtml(menu.id) + '" data-menu-id="' + escapeHtml(menu.id) + '" data-tier="' + escapeHtml(menu.tier || 'classic') + '">' +
        flagHtml(menu) +
        imageCell(menu) +
        '<div class="pm-card-body">' +
          '<p class="pm-card-tier">' + escapeHtml(tierLabel(menu.tier)) + '</p>' +
          '<h3 class="pm-card-name">' + escapeHtml(menu.name) + '</h3>' +
          (menu.desc ? (compact ? '<details class="pm-card-details"><summary>รายละเอียดเมนู</summary><p class="pm-card-desc">' + escapeHtml(menu.desc) + '</p></details>' : '<p class="pm-card-desc">' + escapeHtml(menu.desc) + '</p>') : '') +
          priceCell(menu, 'pm-card-price') +
          minCell(menu, 'pm-card-min') +
          lineCta('สั่งเมนูนี้', 'popular_menu_card', 'pm-card-cta', menu) +
          copyButton() +
        '</div>' +
      '</article>';
  }

  function renderRow(menu) {
    return '' +
      '<div class="pm-row" id="menu-' + escapeHtml(menu.id) + '" data-menu-id="' + escapeHtml(menu.id) + '" data-tier="' + escapeHtml(menu.tier || 'classic') + '">' +
        '<div class="pm-row-text">' +
          '<p class="pm-row-tier">' + escapeHtml(tierLabel(menu.tier)) + '</p>' +
          '<p class="pm-row-name">' + escapeHtml(menu.name) + '</p>' +
          priceCell(menu, 'pm-row-price') +
          minCell(menu, 'pm-row-min') +
        '</div>' +
        '<div class="pm-row-actions">' +
          lineCta('สั่งเมนูนี้', 'popular_menu_row', 'pm-row-cta', menu) +
          copyButton() +
        '</div>' +
      '</div>';
  }

  // A dish with no photo is listed by name, but it still carries its price, its
  // minimum and the same LINE order button — matching
  // scripts/popular-menu-page.mjs so the static markup and this renderer agree
  // and a customer can order a photo-less dish like any other.
  function renderNameOnly(menu) {
    return '<div class="pm-name-only" id="menu-' + escapeHtml(menu.id) + '" data-menu-id="' + escapeHtml(menu.id) + '" data-tier="' + escapeHtml(menu.tier || 'classic') + '">'
      + '<span class="pm-name-only-text">' + escapeHtml(menu.name) + '</span>' +
      priceCell(menu, 'pm-row-price') +
      minCell(menu, 'pm-row-min') +
      lineCta('สั่งเมนูนี้', 'popular_menu_card', 'pm-card-cta', menu) +
      '</div>';
  }

  function copyMenuName(button, nameEl) {
    var original = button.getAttribute('data-label') || button.textContent.trim();
    button.setAttribute('data-label', original);
    function flash(text, ms) {
      button.textContent = text;
      setTimeout(function () { button.textContent = original; }, ms || 2000);
    }
    function selectName() {
      // Fallback when the async clipboard is unavailable: select the dish
      // name in place so the customer can copy it manually.
      var range = document.createRange();
      range.selectNodeContents(nameEl);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    var text = nameEl.textContent || '';
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        function () { flash('คัดลอกแล้ว ✓'); },
        function () { selectName(); flash('เลือกชื่อไว้แล้ว กดคัดลอกเองได้เลย', 3500); }
      );
    } else {
      selectName();
      flash('เลือกชื่อไว้แล้ว กดคัดลอกเองได้เลย', 3500);
    }
  }

  function bindCopyButtons(root) {
    root.querySelectorAll('[data-copy-name]').forEach(function (button) {
      button.addEventListener('click', function () {
        var item = button.closest('.pm-card, .pm-row');
        var nameEl = item && item.querySelector('.pm-card-name, .pm-row-name');
        if (nameEl) copyMenuName(button, nameEl);
      });
    });
  }

  function bindImageFallbacks(root) {
    root.querySelectorAll('img.pm-photo').forEach(function (img) {
      img.addEventListener('error', function handle() {
        img.removeEventListener('error', handle);
        var holder = document.createElement('div');
        holder.className = 'pm-photo-placeholder';
        holder.setAttribute('aria-hidden', 'true');
        var label = document.createElement('span');
        label.textContent = img.getAttribute('data-fallback') || '•';
        holder.appendChild(label);
        img.replaceWith(holder);
      });
    });
  }

  function matchesFilter(item, query, tier) {
    var name = item.querySelector('.pm-card-name, .pm-row-name').textContent || '';
    var okQuery = !query || name.includes(query);
    var okTier = !tier || (item.getAttribute('data-tier') || 'classic') === tier;
    return okQuery && okTier;
  }

  function applyFilter() {
    var grid = document.getElementById(GRID_ID);
    var list = document.getElementById(LIST_ID);
    var query = document.getElementById(SEARCH_ID).value.trim();
    var select = document.getElementById(FILTER_ID);
    // One source of truth for the active level: the dropdown writes activeTier,
    // a #tier-<id> deep link clears the dropdown. They can never disagree.
    if (select && select.value !== (activeTier || 'all')) select.value = activeTier || 'all';
    var count = document.getElementById(COUNT_ID);
    var empty = document.getElementById(EMPTY_ID);
    var shown = 0;
    var shownPhotos = 0;
    var shownPlain = 0;

    grid.querySelectorAll('.pm-card').forEach(function (card) {
      var show = matchesFilter(card, query, activeTier);
      card.hidden = !show;
      if (show) { shown += 1; shownPhotos += 1; }
    });
    if (grid.hasAttribute && grid.hasAttribute('data-catalogue-layout')) {
      grid.querySelectorAll('[data-menu-tier-group]').forEach(function(group){
        group.hidden = !group.querySelector('.pm-card:not([hidden])');
      });
    }
    list.querySelectorAll('.pm-row').forEach(function (row) {
      var show = matchesFilter(row, query, activeTier);
      row.hidden = !show;
      if (show) { shown += 1; shownPlain += 1; }
    });

    var total = grid.querySelectorAll('.pm-card').length + list.querySelectorAll('.pm-row').length;
    count.textContent = shown === total
      ? 'ตอนนี้มี ' + total + ' เมนูให้เลือก'
      : 'เห็น ' + shown + ' จาก ' + total + ' เมนู';
    if (activeTier) count.textContent += ' · ระดับ ' + tierLabel(activeTier);
    empty.hidden = shown !== 0;
    document.getElementById('pm-photo-heading').hidden = shownPhotos === 0;
    document.getElementById('pm-plain-heading').hidden = shownPlain === 0;
  }

  // The dropdown offers "ทั้งหมด" plus only the levels this catalogue actually
  // serves, so a customer never picks a level that returns nothing.
  function buildFilter(counts) {
    var select = document.getElementById(FILTER_ID);
    select.innerHTML = '';
    var total = Object.keys(counts).reduce(function (a, id) { return a + counts[id]; }, 0);
    var options = [{ key: 'all', label: 'ทั้งหมด (' + total + ')' }];
    TIER_ORDER.forEach(function (id) {
      if (!counts[id]) return;
      options.push({ key: id, label: tierLabel(id) + ' (' + counts[id] + ')' });
    });
    options.forEach(function (option) {
      var element = document.createElement('option');
      element.value = option.key;
      element.textContent = option.label;
      select.appendChild(element);
    });
    select.value = activeTier || 'all';
  }

  function render(menus) {
    var grid = document.getElementById(GRID_ID);
    var list = document.getElementById(LIST_ID);
    var toppingsList = document.getElementById(TOPPINGS_ID);
    var counts = {};
    // Display order: photo cards first, then compact rows (logo), then name-only.
    // The central catalog order is never modified — groups keep it stable.
    var photoMenus = menus.filter(hasDishPhoto);
    var plainMenus = menus.filter(function (menu) { return !hasDishPhoto(menu) && menu.image; });
    var nameOnlyMenus = menus.filter(function (menu) { return !menu.image; });
    function count(menu) {
      var id = menu.tier || 'classic';
      counts[id] = (counts[id] || 0) + 1;
    }
    var grouped = grid.hasAttribute && grid.hasAttribute('data-catalogue-layout');
    if (grouped) {
      photoMenus.forEach(count);
      grid.innerHTML = TIER_ORDER.map(function(tier){
        var members = photoMenus.filter(function(menu){return (menu.tier || 'classic') === tier;});
        var name = tier === 'executive' ? 'Executive Premium' : tierLabel(tier);
        return members.length ? '<section class="pm-tier-group" id="pm-tier-group-'+tier+'" data-menu-tier-group="'+tier+'"><h3 class="pm-tier-group-heading">'+name+'</h3><div class="v2-local-menu-grid">'+members.map(function(menu){return renderCard(menu,true);}).join('')+'</div></section>' : '';
      }).join('');
    } else {
      grid.innerHTML = photoMenus.map(function (menu) {
        count(menu);
        return renderCard(menu);
      }).join('');
    }
    list.innerHTML = plainMenus.map(function (menu) {
      count(menu);
      return renderRow(menu);
    }).join('') + (plainMenus.length && nameOnlyMenus.length ? '\n' : '') + nameOnlyMenus.map(function (menu) {
      count(menu);
      return renderNameOnly(menu);
    }).join('');
    
    // The topping list is in the static HTML so crawlers and no-JS visitors
    // read it. Capture that first: if the fetch fails (offline, blocked,
    // rate-limited) the list must keep showing what the page already shipped
    // instead of being wiped to nothing.
    if (toppingsList && !STATIC_TOPPINGS.length) {
      STATIC_TOPPINGS = readStaticToppings(toppingsList);
    }
    renderToppings(toppingsList);
    
    bindImageFallbacks(grid);
    bindCopyButtons(grid);
    bindCopyButtons(list);
    buildFilter(counts);
    document.getElementById(SEARCH_ID).addEventListener('input', applyFilter);
    document.getElementById(FILTER_ID).addEventListener('change', function () {
      var value = document.getElementById(FILTER_ID).value;
      activeTier = value && value !== 'all' ? value : null;
      applyFilter();
    });
    applyFilter();
  }

  // Visibility and the topping list both come from the one published planner
  // file: deleted[] means the owner hid the dish from customers, and
  // toppings[] is the add-on list the owner edits. Nothing else is read here -
  // the price switch is an internal pricing matter and is not rendered.
  //
  // One request serves both. A failure is not fatal: the page already ships the
  // topping names in its own HTML, so the list survives a failed fetch.
  var STATIC_TOPPINGS = [];

  function readStaticToppings(list) {
    return Array.prototype.map.call(list.querySelectorAll('li'), function (li) {
      var name = li.querySelector('.pm-topping-name');
      var nameText = ((name || li).textContent || '').trim();
      var price = Number(li.getAttribute('data-price'));
      return {
        name: nameText,
        // A topping the owner never priced carries no number here; the renderer
        // shows "สอบถามราคา" rather than quoting a figure it cannot stand behind.
        price: Number.isFinite(price) && price > 0 ? price : null,
      };
    }).filter(function (t) { return t.name; });
  }

  function loadPlanner() {
    return fetch('data/planner-overrides.json', { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : {}; })
      .catch(function () { return {}; });
  }

  function renderToppings(list) {
    if (!list) return;
    // null means the fetch never resolved, so fall back to what the page
    // shipped. An empty array is a real answer: the owner cleared the list, and
    // falling back there would resurrect toppings they deleted.
    var names = PUBLISHED_TOPPINGS !== null
      ? PUBLISHED_TOPPINGS
      : (STATIC_TOPPINGS.length ? STATIC_TOPPINGS : defaultToppings());
    list.innerHTML = names.map(function (t) {
      var name = escapeHtml(String(t.name || '').trim());
      if (!name) return '';
      var price = Number(t.price);
      var amount = Number.isFinite(price) && price > 0
        ? '<span class="pm-topping-price">+' + price + ' บาท</span>'
        : '<span class="pm-topping-price pm-topping-price-none">สอบถามราคา</span>';
      var attr = (Number.isFinite(price) && price > 0) ? ' data-price="' + price + '"' : '';
      return '<li class="pm-topping"' + attr + '><span class="pm-topping-name">' + name + '</span>' + amount + '</li>';
    }).join('');
  }

  // js/menu-data.js already carries the list, so even with no network and no
  // generated markup the names and amounts are available.
  function defaultToppings() {
    if (typeof EED_DEFAULT_TOPPINGS === 'undefined' || !Array.isArray(EED_DEFAULT_TOPPINGS)) return [];
    return EED_DEFAULT_TOPPINGS
      .map(function (t) {
        var price = Number(t && t.price);
        return {
          name: String(t && t.name || '').trim(),
          price: Number.isFinite(price) && price > 0 ? price : null,
        };
      })
      .filter(function (t) { return t.name; });
  }

  function boot() {
    var menus = (typeof EED_MENUS !== 'undefined' && Array.isArray(EED_MENUS)) ? EED_MENUS : [];
    var list = document.getElementById(TOPPINGS_ID);
    if (list) STATIC_TOPPINGS = readStaticToppings(list);
    activeTier = tierFromHash();
    loadPlanner().then(function (data) {
      // The committed fallback carries the same hidden IDs. Do not make a retired set visible if planner fetch fails or is stale.
      if (typeof EED_CATALOG_RELEASE !== "undefined" && data.exportedAt !== EED_CATALOG_RELEASE) data = {};
      var hidden = new Set((data.deleted || []).concat(typeof EED_HIDDEN_MENU_IDS !== "undefined" ? EED_HIDDEN_MENU_IDS : []).map(String));
      PUBLISHED_TOPPINGS = Array.isArray(data.toppings)
        ? data.toppings.map(function (t) {
          var price = Number(t && t.price);
          return {
            name: String(t && t.name || '').trim(),
            price: Number.isFinite(price) && price > 0 ? price : null,
          };
        }).filter(function (t) { return t.name; })
        : null;
      var shown = menus.filter(function (menu) {
        return menu && menu.id != null &&
          !hidden.has(Number(menu.id)) && !hidden.has(String(menu.id));
      });
      // The owner's best-seller list and their own tag wording, read from the
      // published planner exactly as the static generator reads them, so the
      // tag survives this re-render.
      PUBLISHED_POPULAR = new Set((data.popular || []).map(String));
      var badges = data.badges || {};
      shown.forEach(function (menu) {
        var key = String(menu.id);
        menu.popular = PUBLISHED_POPULAR.has(key);
        if (Object.prototype.hasOwnProperty.call(badges, key)) menu.badge = String(badges[key] || '');
      });
      render(shown);
      bindTierLinks();
    });
  }

  // The tier table and the homepage cards link to #tier-<id>: the tier is
  // applied as a filter and the browser scrolls to the list. Clicking the same
  // tier link again clears it, so the customer is never trapped in a filter.
  function tierFromHash() {
    var match = /#tier-(classic|signature|executive)$/.exec(window.location.hash || '');
    return match ? match[1] : null;
  }

  function bindTierLinks() {
    document.addEventListener('click', function (event) {
      var jump = event.target.closest && event.target.closest('a[data-menu-tier-jump]');
      if (jump) {
        activeTier = null;
        document.getElementById(SEARCH_ID).value = '';
        applyFilter();
        return;
      }
      var link = event.target.closest && event.target.closest('a[href*="#tier-"]');
      if (!link) return;
      var tier = /#tier-(classic|signature|executive)$/.exec(link.getAttribute('href') || '');
      if (!tier) return;
      event.preventDefault();
      var same = activeTier === tier[1];
      activeTier = same ? null : tier[1];
      applyFilter();
      var grid = document.getElementById(GRID_ID);
      if (grid && grid.scrollIntoView) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
