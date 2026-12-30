(function() {
  'use strict';

  var QUOTE_LINE_URL = (typeof EED !== 'undefined' && EED.lineUrl) ? EED.lineUrl : 'https://line.me/R/ti/p/%40eedhalal';
  var LINE_OA_ID = (typeof EED !== 'undefined' && EED.lineId) ? EED.lineId : '@eedhalal';
  var PHONE_DISPLAY = (typeof EED !== 'undefined' && EED.phoneDisplay) ? EED.phoneDisplay : '098-871-5179';
  var CONTACT_EMAIL = (typeof EED !== 'undefined' && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(EED.contactEmail || '')) ? EED.contactEmail : '';
  var STARTING_PRICE = (typeof EED !== 'undefined') ? EED.startingPrice : null;
  var MIN_ORDER = (typeof EED !== 'undefined' && EED.minOrder) ? EED.minOrder : '10';
  var PHONE_HREF = (typeof EED !== 'undefined' && EED.phoneHref) ? EED.phoneHref : 'tel:+66988715179';
  // The delivery policy is a business fact, so it is read from the central data
  // (data/business-rules.json -> js/business-data.js) instead of being typed
  // here: a copy written into this file can never drift back into the old
  // wording, because there is no wording left to drift.
  var SHIPPING_POLICY_TH = (typeof EED !== 'undefined' && EED.shippingPolicyTh) ? EED.shippingPolicyTh : null;
  var IS_FILE = window.location.protocol === 'file:';
  function fileAware(p){
    if(!IS_FILE) return p;
    // file:// -> make relative, strip leading /
    if(p.charAt(0)==='/') p = p.substring(1);
    // if current page is inside /en/ or /blog/, need to go up
    var inEn = window.location.pathname.indexOf('/en/')!==-1 || window.location.pathname.indexOf('/en')!==-1;
    var inBlog = window.location.pathname.indexOf('/blog/')!==-1;
    if(inEn && p.indexOf('en/')!==0 && p.indexOf('blog/')!==0){
      // from en/file.html, /index.html should be ../index.html
      p = '../' + p;
    } else if(inBlog && p.indexOf('blog/')!==0 && p.indexOf('en/')!==0){
      // from blog/file.html, need ../
      if(p.indexOf('../')!==0) p = '../' + p;
      // blog inside en/blog needs ../../
      if(inEn && window.location.pathname.indexOf('/en/blog/')!==-1) p = '../../' + p.replace(/^\.\.\//,'');
    }
    return p;
  }
  var EN_PREFIX = window.location.pathname.indexOf('/en/') === 0 ? '/en' : '';
  var isEN = EN_PREFIX === '/en';

  var HOME_PATH = fileAware(EN_PREFIX + '/index.html');
  var ABOUT_PATH = fileAware(EN_PREFIX + '/about.html');
  var STORY_PATH = fileAware(EN_PREFIX + '/story.html');
  var CORPORATE_PATH = fileAware(EN_PREFIX + '/corporate.html');
  var MENU_PATH = fileAware(EN_PREFIX + '/popular-menu.html');
  var BUILDER_PATH = fileAware(EN_PREFIX + '/mealbox-builder.html');
  var SNACK_BOX_PATH = fileAware(EN_PREFIX + '/snack-box.html');
  var CONTACT_PATH = fileAware(EN_PREFIX + '/contact.html');
  var CATERING_PATH = fileAware(EN_PREFIX + '/catering.html');
  var BUFFET_PATH = fileAware(EN_PREFIX + '/buffet.html');
  var FOOD_ONLY_PATH = fileAware(EN_PREFIX + '/food-only.html');
  var LIVE_COOKING_PATH = fileAware(EN_PREFIX + '/live-cooking-station.html');
  var KHAO_MOK_PATH = fileAware(EN_PREFIX + '/khao-mok.html');
  var GLOSSARY_PATH = fileAware(EN_PREFIX + '/glossary.html');
  var BLOG_INDEX_PATH = fileAware(EN_PREFIX + '/blog/index.html');
  var PORTFOLIO_PATH = fileAware(EN_PREFIX + '/portfolio.html');
  var CATERING_BRIEF_PATH = fileAware(EN_PREFIX + '/catering-brief.html');
  var ORDER_STEPS_PATH = fileAware(EN_PREFIX + '/order-steps.html');
  var DELIVERY_AREA_PATH = fileAware(EN_PREFIX + '/delivery-area.html');
  var HALAL_CERT_PATH = fileAware(EN_PREFIX + '/halal-cert.html');
  var REVIEWS_PATH = fileAware(EN_PREFIX + '/reviews.html');
  var FAQ_PATH = fileAware(EN_PREFIX + '/faq.html');
  var PRIVACY_PATH = fileAware(EN_PREFIX + '/privacy.html');
  var SATHORN_PATH = fileAware(EN_PREFIX + '/sathorn.html');
  var SILOM_PATH = fileAware(EN_PREFIX + '/silom.html');
  var SATHORN_SILOM_PATH = fileAware(EN_PREFIX + '/sathorn-silom.html');

  var SUKHUMVIT_PATH = fileAware(EN_PREFIX + '/sukhumvit.html');
  var RAMA3_PATH = fileAware(EN_PREFIX + '/rama3.html');
  var LADPRAO_PATH = fileAware(EN_PREFIX + '/ladprao.html');
  var HUAYKWANG_PATH = fileAware(EN_PREFIX + '/huaykwang.html');
  var DONMUEANG_PATH = fileAware(EN_PREFIX + '/donmueang.html');
  var LATKRABANG_PATH = fileAware(EN_PREFIX + '/latkrabang.html');
  var BLOG_HALAL_VS_NORMAL_PATH = fileAware((isEN ? '/en' : '') + '/blog/halal-vs-normal.html');
  var BLOG_HOW_TO_CHOOSE_PATH = fileAware((isEN ? '/en' : '') + '/blog/how-to-choose.html');
  var BLOG_CICOT_PATH = fileAware((isEN ? '/en' : '') + '/blog/cicot-explained.html');
  var LOGO_PATH = IS_FILE ? fileAware('/img/logo.jpg') : '/img/logo.jpg';
  var TRACKING_DEFAULTS = {
    metaPixelId: '',
    ga4MeasurementId: '',
    googleAdsConversionId: '',
    googleAdsConversionLabel: '',
    debug: false
  };
  var LANDING_PAGE_MAP = {
    '/index.html': {
      lp_slug: 'home_general',
      lp_audience: 'General / Broad Prospecting',
      lp_intent: 'Brand awareness and entry point'
    },
    '/story.html': {
      lp_slug: 'brand_story',
      lp_audience: 'Brand / Trust seekers',
      lp_intent: 'Brand story, heritage, and trust building'
    },
    '/corporate.html': {
      lp_slug: 'corporate_hr_procurement',
      lp_audience: 'HR / Procurement / Office Admin / Event Coordinator',
      lp_intent: 'Corporate meal box quotations and office orders'
    },
    '/catering.html': {
      lp_slug: 'catering_events',
      lp_audience: 'Event Organizer / Banquet / Venue / Family',
      lp_intent: 'Halal catering, buffet, and yok mor events'
    },
    '/buffet.html': {
      lp_slug: 'catering_buffet',
      lp_audience: 'Event Organizer / Corporate / Reception Planner',
      lp_intent: 'Halal buffet catering discovery and quotes'
    },
    '/live-cooking-station.html': {
      lp_slug: 'catering_live_cooking',
      lp_audience: 'Event Organizer / Themed & VIP Event Planner',
      lp_intent: 'Live cooking station catering discovery and quotes'
    },
    '/popular-menu.html': {
      lp_slug: 'menu_price_shoppers',
      lp_audience: 'Menu Browsers / Price Comparers / Warm Leads',
      lp_intent: 'Popular menu discovery and price comparison'
    },
    '/snack-box.html': {
      lp_slug: 'snack_box_menus',
      lp_audience: 'Event Organizers / HR / Coffee Break Buyers',
      lp_intent: 'Halal snack box and coffee break discovery'
    },
    '/contact.html': {
      lp_slug: 'contact_direct',
      lp_audience: 'High-intent direct contact',
      lp_intent: 'Direct inquiry via LINE or phone'
    },
    '/delivery-area.html': {
      lp_slug: 'geo_delivery_area',
      lp_audience: 'Geo / Delivery coverage searchers',
      lp_intent: 'Check service area before ordering'
    },
    '/halal-cert.html': {
      lp_slug: 'trust_halal_cert',
      lp_audience: 'Trust / compliance focused buyers',
      lp_intent: 'Proof of Halal certification and compliance'
    },
    '/reviews.html': {
      lp_slug: 'social_proof_reviews',
      lp_audience: 'Social proof / consideration stage',
      lp_intent: 'Validate the brand with customer reviews'
    },
    '/faq.html': {
      lp_slug: 'faq_objection_handling',
      lp_audience: 'Objection handling / comparison stage',
      lp_intent: 'Answer procurement and ordering questions'
    },
    '/sathorn.html': {
      lp_slug: 'geo_sathorn',
      lp_audience: 'Sathorn / Thung Wat Don / Chong Nonsi',
      lp_intent: 'Local delivery for the Sathorn business district'
    },
    '/silom.html': {
      lp_slug: 'geo_silom',
      lp_audience: 'Silom / Bang Rak / Surawong / Si Phraya',
      lp_intent: 'Local delivery for the Silom financial district'
    },
    '/sukhumvit.html': {
      lp_slug: 'geo_sukhumvit',
      lp_audience: 'Sukhumvit / Asok / Thonglor / Ekkamai / Phra Khanong',
      lp_intent: 'Local delivery for Sukhumvit business areas'
    },
    '/rama3.html': {
      lp_slug: 'geo_rama3',
      lp_audience: 'Rama 3 / Nang Linchi / Charoen Rat / Chong Nonsi',
      lp_intent: 'Local delivery for the Rama 3 corridor'
    },
    '/ladprao.html': {
      lp_slug: 'geo_ladprao',
      lp_audience: 'Ladprao / Huai Khwang / Chatuchak / Ratchada',
      lp_intent: 'Local delivery for northern Bangkok business zones'
    }
  };
  var TRACKING_CONFIG = getTrackingConfig();
  var TRACKING_STATE = {
    initialized: false,
    clickListenerAttached: false,
    analyticsAllowed: false,
    ga4Started: false
  };

  function getTrackingConfig() {
    var source = window.EEDHALAL_TRACKING || {};
    var config = {};
    var key;

    for (key in TRACKING_DEFAULTS) {
      if (Object.prototype.hasOwnProperty.call(TRACKING_DEFAULTS, key)) {
        config[key] = TRACKING_DEFAULTS[key];
      }
    }

    for (key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        config[key] = source[key];
      }
    }

    return config;
  }

  function hasValue(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function loadScriptOnce(src, id) {
    if (id && document.getElementById(id)) return;

    var script = document.createElement('script');
    script.async = true;
    script.src = src;
    if (id) script.id = id;

    (document.head || document.documentElement).appendChild(script);
  }

  function getPageCategory() {
    var path = window.location.pathname.replace(/^\/(?:en|ms|id|ar)\//, '/');

    if (path === '/' || path === '/index.html') return 'home';
    if (path === '/contact.html') return 'contact';
    if (path === '/corporate.html') return 'corporate';
    if (path === '/catering.html') return 'catering';
    if (['/buffet.html', '/live-cooking-station.html', '/food-only.html'].indexOf(path) !== -1) return 'catering';
    if (path === '/popular-menu.html') return 'menu';
    if (path === '/snack-box.html') return 'menu';
    if (path === '/order-steps.html') return 'order_steps';
    if (path === '/delivery-area.html') return 'delivery_area';
    if (path === '/halal-cert.html') return 'halal_cert';
    if (path === '/reviews.html') return 'reviews';
    if (path === '/faq.html') return 'faq';
    if (path === '/sathorn.html' || path === '/silom.html' || path === '/sathorn-silom.html' || path === '/sukhumvit.html' || path === '/rama3.html' || path === '/ladprao.html' || path === '/huaykwang.html' || path === '/donmueang.html' || path === '/latkrabang.html') return 'location';
    if (path === '/khao-mok.html' || path === '/glossary.html') return 'menu';
    if (path.indexOf('/blog/') === 0) return 'blog';
    return 'page';
  }

  function getLandingPageConfig() {
    var path = window.location.pathname.replace(/^\/(?:en|ms|id|ar)\//, '/');

    return LANDING_PAGE_MAP[path] || {
      lp_slug: 'generic',
      lp_audience: 'Unclassified',
      lp_intent: 'Unspecified'
    };
  }

  // Do not copy arbitrary query values, prefilled messages or contact details into analytics.
  function safePageLocation() {
    return window.location.origin + window.location.pathname;
  }

  function safePageReferrer() {
    try { return document.referrer ? new URL(document.referrer).origin : ''; } catch(e) { return ''; }
  }

  function safeTrackingDestination(href) {
    if (/^tel:/i.test(href)) return 'phone';
    if (/^mailto:/i.test(href)) return 'email';
    try {
      var url = new URL(href, window.location.origin);
      if (url.hostname === 'line.me' || url.hostname === 'lin.ee' || url.hostname.endsWith('.line.me')) return 'line';
      if (url.origin === window.location.origin) return url.pathname;
      return url.origin;
    } catch(e) { return 'unknown'; }
  }

  function getTextContent(el) {
    if (!el) return '';
    return (el.textContent || el.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function getTrackingContext(el) {
    var section = el && el.closest ? el.closest('section') : null;
    var header = el && el.closest ? el.closest('header') : null;
    var footer = el && el.closest ? el.closest('footer') : null;

    if (el && el.getAttribute) {
      if (el.getAttribute('data-track-section')) return el.getAttribute('data-track-section');
      if (el.getAttribute('data-track-source')) return el.getAttribute('data-track-source');
    }

    if (header) return 'header';
    if (footer) return 'footer';
    if (section && section.id) return section.id;

    return 'body';
  }

  function buildTrackingParams(extra) {
    var landingPage = getLandingPageConfig();
    var params = {
      page_title: document.title,
      page_location: safePageLocation(),
      page_referrer: safePageReferrer(),
      page_path: window.location.pathname,
      page_category: getPageCategory(),
      site_name: 'EED HALAL',
      site_language: analyticsLanguage(),
      lp_slug: landingPage.lp_slug,
      lp_audience: landingPage.lp_audience,
      lp_intent: landingPage.lp_intent
    };
    var key;

    if (extra) {
      for (key in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, key)) {
          params[key] = extra[key];
        }
      }
    }

    return params;
  }

  function pushDataLayer(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      params: params
    });
  }

  function getMetaEventName(eventName) {
    if (eventName === 'page_view') return 'PageView';
    if (eventName === 'lead_phone_click') return 'Contact';
    if (eventName === 'lead_line_click' || eventName === 'lead_form_submit' || eventName === 'lead_quote_click') return 'Lead';
    return null;
  }

  function isLeadEvent(eventName) {
    return eventName === 'lead_phone_click' || eventName === 'lead_line_click' || eventName === 'lead_form_submit' || eventName === 'lead_quote_click';
  }

  function emitTrackingEvent(eventName, extra) {
    if (!TRACKING_STATE.analyticsAllowed || !TRACKING_STATE.ga4Started || typeof window.gtag !== 'function') return;
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(eventName)) return;
    var params = buildTrackingParams(extra);
    // Never forward free-form link text, entered values, full URLs or message contents.
    delete params.link_text;
    delete params.cta_text;
    params.send_to = TRACKING_CONFIG.ga4MeasurementId;
    // A second {event: ...} push can make the Google tag send an automatic event
    // with unsanitized location/referrer. Use only the GA4 command queue.
    window.gtag('event', eventName, params);
  }

  function initMetaPixel() {
    if (!hasValue(TRACKING_CONFIG.metaPixelId) || window.fbq) return;

    /* Meta Pixel bootstrap */
    (function(f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', TRACKING_CONFIG.metaPixelId);
  }

  function initGoogleTag() {
    var googleId = TRACKING_CONFIG.ga4MeasurementId;
    if (!TRACKING_STATE.analyticsAllowed || !analyticsProduction() || !analyticsUrlSafe() || !/^G-[A-Z0-9]+$/.test(googleId)) return;

    if (TRACKING_STATE.ga4Started) {
      window.gtag('consent', 'update', analyticsConsentParams(true));
      return;
    }
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function() { window.dataLayer.push(arguments); };
    }
    // Basic consent: queue consent commands before the Google script is requested.
    window.gtag('consent', 'default', analyticsConsentParams(false));
    window.gtag('consent', 'update', analyticsConsentParams(true));
    window.gtag('js', new Date());
    window.gtag('set', {page_location: safePageLocation(), page_referrer: safePageReferrer()});
    window.gtag('config', googleId, {
      send_page_view: true,
      page_location: safePageLocation(),
      page_referrer: safePageReferrer(),
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    TRACKING_STATE.ga4Started = true;
    loadScriptOnce('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(googleId), 'eedhalal-gtag-js');
  }

  var ANALYTICS_CONSENT_KEY = 'eedhalal_analytics_consent_v1';
  var ANALYTICS_COPY = {
    th: { message: 'อนุญาตให้เราใช้ Google Analytics เพื่อวัดการเข้าชมและการกดติดต่อร้านไหม? เราไม่ส่งข้อมูลที่คุณกรอกในฟอร์มให้ Analytics', yes: 'อนุญาต', no: 'ไม่อนุญาต', privacy: 'ความเป็นส่วนตัว', settings: 'ตั้งค่าการวัดผลเว็บไซต์', title: 'การวัดผลเว็บไซต์' },
    en: { message: 'Allow Google Analytics to help us understand visits and contact clicks? We do not send your form details to Analytics.', yes: 'Allow', no: 'Decline', privacy: 'Privacy', settings: 'Analytics preferences', title: 'Website analytics' },
    ms: { message: 'Benarkan Google Analytics untuk membantu kami memahami lawatan dan klik untuk menghubungi kami? Kami tidak menghantar butiran borang anda ke Analytics.', yes: 'Benarkan', no: 'Tolak', privacy: 'Privasi', settings: 'Tetapan analitik', title: 'Analitik laman web' },
    id: { message: 'Izinkan Google Analytics untuk membantu kami memahami kunjungan dan klik kontak? Kami tidak mengirimkan isi formulir Anda ke Analytics.', yes: 'Izinkan', no: 'Tolak', privacy: 'Privasi', settings: 'Pengaturan analitik', title: 'Analitik situs' },
    ar: { message: 'هل تسمح باستخدام Google Analytics لفهم زيارات الموقع والنقرات على وسائل التواصل؟ لا نرسل بيانات نماذجك إلى Analytics.', yes: 'سماح', no: 'رفض', privacy: 'الخصوصية', settings: 'تفضيلات التحليلات', title: 'تحليلات الموقع' }
  };

  function analyticsLanguage() {
    var language = (document.documentElement.lang || 'th').toLowerCase().split('-')[0];
    return Object.prototype.hasOwnProperty.call(ANALYTICS_COPY, language) ? language : 'th';
  }

  function analyticsProduction() {
    return window.location.protocol === 'https:' && /^(www\.)?eedhalal\.com$/i.test(window.location.hostname);
  }

  // Google can send automatic measurements with the browser's raw location.
  // Only load its SDK when both location and referrer contain no free-form URL data.
  function analyticsUrlSafe() {
    function safe(url, referrer) {
      if (!url) return true;
      try {
        var parsed = new URL(url);
        var local = /^(www\.)?eedhalal\.com$/i.test(parsed.hostname);
        if (!local) return referrer && /^https?:$/.test(parsed.protocol) && parsed.pathname === '/' && !parsed.search && !parsed.hash;
        if (!parsed.search) return true;
        if (!/^\/(?:en\/|ms\/|id\/|ar\/)?(?:catering-brief|food-only)\.html$/.test(parsed.pathname)) return false;
        var seen = {};
        for (var entry of parsed.searchParams) {
          if (seen[entry[0]]) return false;
          seen[entry[0]] = true;
          if (entry[0] === 'service' && ['buffet','mealBox','foodOnly','snackBox'].indexOf(entry[1]) !== -1) continue;
          if (entry[0] === 'menu' && /^\d{1,4}$/.test(entry[1])) continue;
          return false;
        }
        return true;
      } catch(e) { return false; }
    }
    return safe(window.location.href, false) && safe(document.referrer, true);
  }

  function analyticsChoice() {
    try { return window.localStorage.getItem(ANALYTICS_CONSENT_KEY); } catch(e) { return null; }
  }

  function analyticsConsentParams(allowed) {
    return { analytics_storage: allowed ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  }

  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function(cookie) {
      var name = cookie.split('=')[0].trim();
      if (name !== '_ga' && name !== '_ga_' + TRACKING_CONFIG.ga4MeasurementId.slice(2)) return;
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=.eedhalal.com; SameSite=Lax; Secure';
    });
  }

  function setAnalyticsChoice(choice, remember) {
    if (choice !== 'granted' && choice !== 'denied') return;
    if (remember) {
      try { window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice); } catch(e) {}
    }
    TRACKING_STATE.analyticsAllowed = choice === 'granted';
    var id = TRACKING_CONFIG.ga4MeasurementId;
    if (!analyticsProduction() || !/^G-[A-Z0-9]+$/.test(id)) return;
    window['ga-disable-' + id] = !TRACKING_STATE.analyticsAllowed || !analyticsUrlSafe();
    if (TRACKING_STATE.analyticsAllowed) {
      initGoogleTag();
    } else {
      if (TRACKING_STATE.ga4Started && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', analyticsConsentParams(false));
      }
      clearAnalyticsCookies();
    }
  }

  function initAnalyticsConsent() {
    if (!/^G-[A-Z0-9]+$/.test(TRACKING_CONFIG.ga4MeasurementId)) return;
    var locale = analyticsLanguage();
    var copy = ANALYTICS_COPY[locale];
    var panel = document.createElement('aside');
    var title = document.createElement('strong');
    var message = document.createElement('p');
    var link = document.createElement('a');
    var actions = document.createElement('div');
    var yes = document.createElement('button');
    var no = document.createElement('button');
    var settings = document.createElement('button');
    panel.className = 'eed-analytics-consent';
    panel.id = 'eed-analytics-consent';
    panel.setAttribute('aria-label', copy.title);
    panel.setAttribute('lang', locale);
    panel.dir = locale === 'ar' ? 'rtl' : 'ltr';
    title.textContent = copy.title;
    message.textContent = copy.message;
    link.textContent = copy.privacy;
    link.href = locale === 'th' ? '/privacy.html#analytics' : '/en/privacy.html#analytics';
    actions.className = 'eed-analytics-actions';
    yes.type = no.type = settings.type = 'button';
    yes.textContent = copy.yes;
    no.textContent = copy.no;
    settings.textContent = copy.settings;
    settings.className = 'eed-analytics-settings';
    settings.setAttribute('aria-controls', panel.id);
    function show(open) {
      panel.hidden = !open;
      settings.setAttribute('aria-expanded', String(open));
    }
    function pick(choice) {
      setAnalyticsChoice(choice, true);
      show(false);
    }
    yes.addEventListener('click', function() { pick('granted'); });
    no.addEventListener('click', function() { pick('denied'); });
    settings.addEventListener('click', function() {
      show(panel.hidden);
      if (!panel.hidden) yes.focus();
    });
    actions.appendChild(yes);
    actions.appendChild(no);
    panel.appendChild(title);
    panel.appendChild(message);
    panel.appendChild(link);
    panel.appendChild(actions);
    var footer = document.querySelector('footer') || document.getElementById('footer') || document.body;
    footer.appendChild(settings);
    document.body.appendChild(panel);
    var choice = analyticsChoice();
    show(choice !== 'granted' && choice !== 'denied');
    if (choice === 'granted' || choice === 'denied') setAnalyticsChoice(choice, false);
    window.addEventListener('storage', function(event) {
      if (event.key !== ANALYTICS_CONSENT_KEY) return;
      if (event.newValue === 'granted' || event.newValue === 'denied') {
        setAnalyticsChoice(event.newValue, false);
        show(false);
      } else {
        setAnalyticsChoice('denied', false);
        show(true);
      }
    });
  }

  function loadAnalyticsConfig() {
    if (IS_FILE) return;
    if (window.EEDHALAL_TRACKING) {
      TRACKING_CONFIG = getTrackingConfig();
      initAnalyticsConsent();
      return;
    }
    var config = document.createElement('script');
    config.async = true;
    config.src = '/js/tracking-config.js';
    config.id = 'eedhalal-tracking-config-js';
    config.onload = function() {
      TRACKING_CONFIG = getTrackingConfig();
      initAnalyticsConsent();
    };
    (document.head || document.documentElement).appendChild(config);
  }

  // Only whitelisted, non-personal form metadata can cross the form bridge.
  function trackQuoteEvent(name, service, language, channel) {
    if (['quote_form_start', 'quote_form_submit_intent'].indexOf(name) === -1) return;
    emitTrackingEvent(name, {
      service_group: ['buffet', 'mealBox', 'foodOnly', 'snackBox'].indexOf(service) !== -1 ? service : 'unspecified',
      site_language: ['th', 'en', 'ms', 'id', 'ar'].indexOf(language) !== -1 ? language : analyticsLanguage(),
      form_id: 'catering_brief',
      contact_channel: ['line', 'email'].indexOf(channel) !== -1 ? channel : 'unspecified'
    });
  }

  function initTracking() {
    try {
      if (TRACKING_STATE.initialized) return;
      TRACKING_STATE.initialized = true;

      window.EEDHalalAnalytics = { trackQuoteEvent: trackQuoteEvent };
      loadAnalyticsConfig();

      if (!TRACKING_STATE.clickListenerAttached) {
        document.addEventListener('click', function(event) {
          try {
            var target = event.target && event.target.closest ? event.target.closest('a[href]') : null;
            var href;
            var label;
            var explicitEvent;
            var eventName;
            var context;
            var shouldDelayNavigation;
            var destination;

            if (!target || !TRACKING_STATE.analyticsAllowed || !TRACKING_STATE.ga4Started) return;

            explicitEvent = target.getAttribute('data-track-event');
            href = target.getAttribute('href') || '';
            destination = safeTrackingDestination(target.href);
            label = getTextContent(target);
            context = getTrackingContext(target);
            shouldDelayNavigation = target.target !== '_blank' && (explicitEvent || href.indexOf('tel:') === 0 || href.indexOf('lin.ee') !== -1 || href.indexOf('line.me') !== -1);

            if (explicitEvent) {
              if (shouldDelayNavigation) event.preventDefault();
              emitTrackingEvent(explicitEvent, {
                link_url: destination,
                link_text: label,
                link_context: context,
                link_type: destination === 'phone' || destination === 'line' || destination === 'email' ? destination : 'internal',
                cta_section: context,
                cta_text: label,
                cta_destination: destination
              });
              if (shouldDelayNavigation) {
                window.setTimeout(function() {
                  window.location.href = target.href;
                }, 150);
              }
              return;
            }

            // Opening the quote form is an interaction, not a submitted enquiry.
            if (/^\/(?:en\/|ms\/|id\/|ar\/)?catering-brief\.html$/.test(destination) || (/^\/(?:en\/|ms\/|id\/|ar\/)?food-only\.html$/.test(destination) && /#brief$/.test(href))) {
              emitTrackingEvent('quote_form_open', {cta_destination: destination, cta_section: context, link_type: 'internal'});
              return;
            }
            if (href.indexOf('tel:') === 0) {
              eventName = 'lead_phone_click';
            } else if (destination === 'email') {
              eventName = 'lead_email_click';
            } else if (destination === 'line') {
              eventName = /ราคา|ใบเสนอราคา|quotation|quote|สั่งเลย|เริ่มสั่งเลย|สอบถามราคา|ขอใบเสนอราคา/i.test(label) ? 'lead_quote_click' : 'lead_line_click';
            } else {
              return;
            }

            if (shouldDelayNavigation) event.preventDefault();

            emitTrackingEvent(eventName, {
              link_url: destination,
              link_text: label,
              link_context: context,
              link_type: destination === 'phone' || destination === 'line' || destination === 'email' ? destination : 'internal',
              cta_section: context,
              cta_text: label,
              cta_destination: destination
            });

            if (shouldDelayNavigation) {
              window.setTimeout(function() {
                window.location.href = target.href;
              }, 150);
            }
          } catch(e) {}
        }, true);

        TRACKING_STATE.clickListenerAttached = true;
      }

    } catch(e) {}
  }

  function getLeadMessageUrl(fields) {
    var lines = isEN
      ? ['Hello, I\'m interested in EED HALAL services.', '']
      : ['สวัสดีครับ/ค่ะ สนใจสอบถามบริการ EED HALAL', ''];
    var labels = isEN
      ? {
          name: 'Name / Company',
          phone: 'Phone',
          event_date: 'Event Date',
          quantity: 'Number of People / Boxes',
          location: 'Delivery Location',
          budget: 'Budget Per Person',
          message: 'Additional Details'
        }
      : {
          name: 'ชื่อ / ชื่อบริษัท',
          phone: 'เบอร์โทร',
          event_date: 'วันที่จัดงาน',
          quantity: 'จำนวนคน / กล่อง',
          location: 'สถานที่จัดส่ง',
          budget: 'งบประมาณต่อคน',
          message: 'รายละเอียดเพิ่มเติม'
        };
    ['name', 'phone', 'event_date', 'quantity', 'location', 'budget', 'message'].forEach(function(key) {
      var value = (fields[key] || '').trim();
      if (value) lines.push(labels[key] + ': ' + value);
    });
    var lineMessage = lines.join('\n');

    return 'https://line.me/R/oaMessage/' + encodeURIComponent(LINE_OA_ID) + '/?' + encodeURIComponent(lineMessage);
  }

  // Keep the selector consistent with the international navigation.
  var NAV_LANGUAGES = [
    {code:'th', label:'ไทย', short:'TH'},
    {code:'en', label:'English', short:'EN'},
    {code:'ms', label:'Bahasa Melayu', short:'MS'},
    {code:'id', label:'Bahasa Indonesia', short:'ID'},
    {code:'ar', label:'العربية', short:'AR'}
  ];

  function navLanguagePath(link) {
    if (!link) return '';
    try {
      var url = new URL(link.href);
      if ((url.hostname === 'eedhalal.com' || url.hostname === 'www.eedhalal.com') &&
          /^\/[a-z0-9/_\-.]*$/i.test(url.pathname)) return url.pathname;
    } catch (err) { /* Ignore invalid alternate links. */ }
    return '';
  }

  function navLanguageTarget(code) {
    var alternate = navLanguagePath(document.querySelector('link[rel="alternate"][hreflang="' + code + '"]'));
    if (alternate) return {path:alternate, exact:true};
    var canonical = navLanguagePath(document.querySelector('link[rel="canonical"]'));
    var page = canonical.replace(/^\/(?:en|ms|id|ar)(?=\/)/, '');
    if (code === (isEN ? 'en' : 'th') && canonical) return {path:canonical, exact:true};
    if (code === 'th' || code === 'en') return {path:code === 'th' ? '/' : '/en/index.html', exact:false};
    // Other locales currently offer these four translated pages. When an
    // equivalent page does not exist, use a relevant real localized page.
    var destination = '/food-only.html';
    if (page === '/corporate.html' || page === '/khao-mok.html' || page === '/popular-menu.html') destination = '/popular-menu.html';
    if (page === '/contact.html' || page === '/sports-team-catering.html' || page === '/portfolio.html') destination = page;
    if (page.startsWith('/blog/')) destination = '/blog/index.html';
    if (page === '/catering-brief.html') destination += '#brief';
    return {path:'/' + code + destination, exact:false};
  }

  function navLanguageHref(path) {
    if (!IS_FILE) return path;
    var canonical = navLanguagePath(document.querySelector('link[rel="canonical"]'));
    var depth = canonical.split('/').filter(Boolean).length - (canonical.endsWith('/') ? 0 : 1);
    return '../'.repeat(Math.max(0, depth)) + (path === '/' ? 'index.html' : path.slice(1));
  }

  function navLanguageLinks(desktop) {
    return NAV_LANGUAGES.map(function(language) {
      var target = navLanguageTarget(language.code);
      var current = language.code === (isEN ? 'en' : 'th');
      var title = target.exact ? '' : ' title="' + (isEN ? 'Open the available page in this language' : 'เปิดหน้าที่รองรับภาษานี้') + '"';
      return '<a' + (desktop ? ' class="nav-dropdown-item"' : '') + ' href="' + navLanguageHref(target.path) +
        '" lang="' + language.code + '" hreflang="' + language.code + '"' +
        (current ? ' aria-current="page"' : '') + title + '>' + language.label + '</a>';
    }).join('');
  }

  function desktopLanguageHTML() {
    return '<div class="nav-dropdown v2-int-language-dropdown"><button type="button" class="v2-language-switch nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="navLanguageMenu" aria-label="' +
      (isEN ? 'Change language' : 'เปลี่ยนภาษา') + '"><span dir="ltr">' + (isEN ? 'EN' : 'TH') +
      '</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></button><div class="nav-dropdown-menu" id="navLanguageMenu">' +
      navLanguageLinks(true) + '</div></div>';
  }

  function mobileLanguageHTML() {
    var label = isEN ? 'Language' : 'ภาษา';
    return '<div class="mobile-language" aria-label="' + label + '"><span>' + label + '</span>' + navLanguageLinks(false) + '</div>';
  }

  function getNavHTML() {
    if (isEN) {
      return '\
<header class="site-header">\
  <div class="header-inner">\
    <a href="' + HOME_PATH + '" class="logo-link">\
      <img src="' + LOGO_PATH + '" alt="EED HALAL" class="logo-img">\
      <div class="logo-text">\
        <div class="logo-title">EED HALAL</div>\
        <span class="cicot-badge">HALAL FOOD</span>\
      </div>\
    </a>\
    <nav class="nav-desktop" aria-label="Primary">\
      <a href="' + HOME_PATH + '" class="nav-link">Home</a>\
      <div class="nav-dropdown">\
        <button class="nav-link nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">About <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="nav-dropdown-menu">\
          <a href="' + ABOUT_PATH + '" class="nav-dropdown-item">About EED HALAL</a>\
          <a href="' + STORY_PATH + '" class="nav-dropdown-item">Our 40-Year Story</a>\
        </div>\
      </div>\
      <div class="nav-dropdown">\
        <button class="nav-link nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">Services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="nav-dropdown-menu">\
          <a href="' + BUFFET_PATH + '" class="nav-dropdown-item">Buffet</a>\
          <a href="' + CORPORATE_PATH + '" class="nav-dropdown-item">Halal Meal Boxes</a>\
          <a href="' + MENU_PATH + '" class="nav-dropdown-item">Meal Box Menu</a>\
          <a href="' + BUILDER_PATH + '" class="nav-dropdown-item">Build your own meal box</a>\
          <a href="' + FOOD_ONLY_PATH + '" class="nav-dropdown-item">Food Only</a>\
          <a href="' + SNACK_BOX_PATH + '" class="nav-dropdown-item">Snack Box</a>\
        </div>\
      </div>\
      <a href="' + PORTFOLIO_PATH + '" class="nav-link">Portfolio</a>\
      <a href="' + BLOG_INDEX_PATH + '" class="nav-link">Blog</a>\
<a href="' + CONTACT_PATH + '" class="nav-link">Contact</a>\
    </nav>\
    <div class="nav-actions">\
      ' + desktopLanguageHTML() + '\
      <a href="' + CATERING_BRIEF_PATH + '" class="btn btn-gold v2-quote-button">\
        ' + (isEN ? 'Get a quote' : 'ขอใบเสนอราคา') + '\
      </a>\
    </div>\
    <button class="mobile-toggle" id="mobileMenuBtn" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false">\
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\
        <line id="menuOpenIcon" x1="4" y1="7" x2="20" y2="7"></line>\
        <line id="menuOpenIcon2" x1="4" y1="12" x2="20" y2="12"></line>\
        <line id="menuOpenIcon3" x1="4" y1="17" x2="20" y2="17"></line>\
        <line id="menuCloseIcon" class="hidden" x1="6" y1="6" x2="18" y2="18"></line>\
        <line id="menuCloseIcon2" class="hidden" x1="6" y1="18" x2="18" y2="6"></line>\
      </svg>\
    </button>\
  </div>\
  <nav class="mobile-menu" id="mobileMenu" aria-label="Mobile menu" hidden>\
    <div class="mobile-menu-inner">\
      <a href="' + HOME_PATH + '" class="mobile-link">Home</a>\
      <div class="mobile-dropdown">\
        <button class="mobile-link mobile-dropdown-toggle" type="button" aria-expanded="false" aria-controls="mobileAboutMenu">About <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="mobile-dropdown-menu" id="mobileAboutMenu">\
          <a href="' + ABOUT_PATH + '" class="mobile-dropdown-item">About EED HALAL</a>\
          <a href="' + STORY_PATH + '" class="mobile-dropdown-item">Our 40-Year Story</a>\
        </div>\
      </div>\
      <div class="mobile-dropdown">\
        <button class="mobile-link mobile-dropdown-toggle" type="button" aria-expanded="false" aria-controls="mobileServicesMenu">Services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="mobile-dropdown-menu" id="mobileServicesMenu">\
          <a href="' + BUFFET_PATH + '" class="mobile-dropdown-item">Buffet</a>\
          <a href="' + CORPORATE_PATH + '" class="mobile-dropdown-item">Halal Meal Boxes</a>\
          <a href="' + MENU_PATH + '" class="mobile-dropdown-item">Meal Box Menu</a>\
          <a href="' + BUILDER_PATH + '" class="mobile-dropdown-item">Build your own meal box</a>\
          <a href="' + FOOD_ONLY_PATH + '" class="mobile-dropdown-item">Food Only</a>\
          <a href="' + SNACK_BOX_PATH + '" class="mobile-dropdown-item">Snack Box</a>\
        </div>\
      </div>\
      <a href="' + PORTFOLIO_PATH + '" class="mobile-link">Portfolio</a>\
      <a href="' + BLOG_INDEX_PATH + '" class="mobile-link">Blog</a>\
      <a href="' + CONTACT_PATH + '" class="mobile-link">Contact</a>\
      ' + mobileLanguageHTML() + '\
      <div class="mobile-cta">\
        <a href="' + QUOTE_LINE_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold w-full" style="justify-content:center" data-track-event="lead_line_click" data-track-section="header" data-track-source="mobile_nav">\
          Message LINE\
        </a>\
      </div>\
    </div>\
  </nav>\
</header>';
    }
    return '\
<header class="site-header">\
  <div class="header-inner">\
    <a href="' + HOME_PATH + '" class="logo-link">\
      <img src="' + LOGO_PATH + '" alt="EED HALAL" class="logo-img">\
      <div class="logo-text">\
        <div class="logo-title">EED HALAL</div>\
        <span class="cicot-badge">HALAL FOOD</span>\
      </div>\
    </a>\
    <nav class="nav-desktop" aria-label="หลัก">\
      <a href="' + HOME_PATH + '" class="nav-link">\u0e2b\u0e19\u0e49\u0e32\u0e41\u0e23\u0e01</a>\
      <div class="nav-dropdown">\
        <button class="nav-link nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">\u0e40\u0e01\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e40\u0e23\u0e32 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="nav-dropdown-menu">\
          <a href="' + ABOUT_PATH + '" class="nav-dropdown-item">\u0e23\u0e39\u0e49\u0e08\u0e31\u0e01 EED HALAL</a>\
          <a href="' + STORY_PATH + '" class="nav-dropdown-item">\u0e40\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e23\u0e32\u0e27 40 \u0e1b\u0e35</a>\
        </div>\
      </div>\
      <div class="nav-dropdown">\
        <button class="nav-link nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="nav-dropdown-menu">\
          <a href="' + BUFFET_PATH + '" class="nav-dropdown-item">\u0e1a\u0e38\u0e1f\u0e40\u0e1f\u0e48\u0e15\u0e4c</a>\
          <a href="' + CORPORATE_PATH + '" class="nav-dropdown-item">ข้าวกล่องฮาลาล</a>\
          <a href="' + MENU_PATH + '" class="nav-dropdown-item">เมนูข้าวกล่อง</a>\
          <a href="' + BUILDER_PATH + '" class="nav-dropdown-item">จัดกล่องเอง</a>\
          <a href="' + FOOD_ONLY_PATH + '" class="nav-dropdown-item">อาหารฮาลาลพร้อมส่ง</a>\
          <a href="' + SNACK_BOX_PATH + '" class="nav-dropdown-item">Snack Box</a>\
        </div>\
      </div>\
      <a href="' + PORTFOLIO_PATH + '" class="nav-link">ผลงาน</a>\
      <a href="' + BLOG_INDEX_PATH + '" class="nav-link">บทความ</a>\
<a href="' + CONTACT_PATH + '" class="nav-link">\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d</a>\
    </nav>\
    <div class="nav-actions">\
      ' + desktopLanguageHTML() + '\
      <a href="' + CATERING_BRIEF_PATH + '" class="btn btn-gold v2-quote-button">\
        ' + (isEN ? 'Get a quote' : 'ขอใบเสนอราคา') + '\
      </a>\
    </div>\
    <button class="mobile-toggle" id="mobileMenuBtn" aria-label="เปิดเมนู" aria-controls="mobileMenu" aria-expanded="false">\
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\
        <line id="menuOpenIcon" x1="4" y1="7" x2="20" y2="7"></line>\
        <line id="menuOpenIcon2" x1="4" y1="12" x2="20" y2="12"></line>\
        <line id="menuOpenIcon3" x1="4" y1="17" x2="20" y2="17"></line>\
        <line id="menuCloseIcon" class="hidden" x1="6" y1="6" x2="18" y2="18"></line>\
        <line id="menuCloseIcon2" class="hidden" x1="6" y1="18" x2="18" y2="6"></line>\
      </svg>\
    </button>\
  </div>\
  <nav class="mobile-menu" id="mobileMenu" aria-label="เมนูบนมือถือ" hidden>\
    <div class="mobile-menu-inner">\
      <a href="' + HOME_PATH + '" class="mobile-link">\u0e2b\u0e19\u0e49\u0e32\u0e41\u0e23\u0e01</a>\
      <div class="mobile-dropdown">\
        <button class="mobile-link mobile-dropdown-toggle" type="button" aria-expanded="false" aria-controls="mobileAboutMenu">\u0e40\u0e01\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e40\u0e23\u0e32 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="mobile-dropdown-menu" id="mobileAboutMenu">\
          <a href="' + ABOUT_PATH + '" class="mobile-dropdown-item">\u0e23\u0e39\u0e49\u0e08\u0e31\u0e01 EED HALAL</a>\
          <a href="' + STORY_PATH + '" class="mobile-dropdown-item">\u0e40\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e23\u0e32\u0e27 40 \u0e1b\u0e35</a>\
        </div>\
      </div>\
      <div class="mobile-dropdown">\
        <button class="mobile-link mobile-dropdown-toggle" type="button" aria-expanded="false" aria-controls="mobileServicesMenu">\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>\
        <div class="mobile-dropdown-menu" id="mobileServicesMenu">\
          <a href="' + BUFFET_PATH + '" class="mobile-dropdown-item">\u0e1a\u0e38\u0e1f\u0e40\u0e1f\u0e48\u0e15\u0e4c</a>\
          <a href="' + CORPORATE_PATH + '" class="mobile-dropdown-item">ข้าวกล่องฮาลาล</a>\
          <a href="' + MENU_PATH + '" class="mobile-dropdown-item">เมนูข้าวกล่อง</a>\
          <a href="' + BUILDER_PATH + '" class="mobile-dropdown-item">จัดกล่องเอง</a>\
          <a href="' + FOOD_ONLY_PATH + '" class="mobile-dropdown-item">อาหารฮาลาลพร้อมส่ง</a>\
          <a href="' + SNACK_BOX_PATH + '" class="mobile-dropdown-item">Snack Box</a>\
        </div>\
      </div>\
      <a href="' + PORTFOLIO_PATH + '" class="mobile-link">ผลงาน</a>\
      <a href="' + BLOG_INDEX_PATH + '" class="mobile-link">บทความ</a>\
      <a href="' + CONTACT_PATH + '" class="mobile-link">\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d</a>\
      ' + mobileLanguageHTML() + '\
      <div class="mobile-cta">\
        <a href="' + QUOTE_LINE_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold w-full" style="justify-content:center" data-track-event="lead_line_click" data-track-section="header" data-track-source="mobile_nav">\
          \u0e17\u0e31\u0e01 LINE\
        </a>\
      </div>\
    </div>\
  </nav>\
</header>';
  }

  function getFooterHTML() {
    if (isEN) {
      return '\
<footer class="site-footer">\
  <div class="footer-grid">\
    <div>\
      <a href="' + HOME_PATH + '" class="footer-brand-link">\
        <img src="' + LOGO_PATH + '" alt="EED HALAL" class="footer-logo-img">\
        <div>\
          <div class="logo-title" style="font-size:1.3rem">EED HALAL</div>\
          <span style="font-size:0.6rem;font-weight:700;color:var(--accent);letter-spacing:0.15em;text-transform:uppercase">HALAL FOOD</span>\
        </div>\
      </a>\
      <a href="' + PHONE_HREF + '" class="footer-phone" style="margin-top:0.75rem" data-track-event="lead_phone_click" data-track-section="footer" data-track-source="site_footer">' + PHONE_DISPLAY + '</a>\
      <p class="footer-cert-text">Halal Food | Regular Receipt Issued</p>\
    </div>\
    <div>\
      <div class="footer-heading">Pages</div>\
      <div class="footer-links">\
        <a href="' + HOME_PATH + '">Home</a>\
        <a href="' + ABOUT_PATH + '">About Us</a>\
        <a href="' + STORY_PATH + '">Our Story</a>\
        <a href="' + MENU_PATH + '">Popular Menu</a>\
        <a href="' + KHAO_MOK_PATH + '">Khao Mok</a>\
        <a href="' + SNACK_BOX_PATH + '">Snack Box</a>\
        <a href="' + CATERING_PATH + '">Catering</a>\
        <a href="' + BUFFET_PATH + '">Buffet</a>\
      <a href="' + FOOD_ONLY_PATH + '">Food Only</a>\
        <a href="' + LIVE_COOKING_PATH + '">Live Cooking Station</a>\
        <a href="' + CORPORATE_PATH + '">Corporate</a>\
        <a href="' + CONTACT_PATH + '">Contact</a>\
        <a href="' + ORDER_STEPS_PATH + '">How to Order</a>\
        <a href="' + DELIVERY_AREA_PATH + '">Delivery Areas</a>\
        <a href="' + HALAL_CERT_PATH + '">Halal Certificate</a>\
        <a href="' + REVIEWS_PATH + '">Reviews</a>\
        <a href="' + FAQ_PATH + '">FAQ</a>\
        <a href="' + BLOG_HOW_TO_CHOOSE_PATH + '">Choosing Halal Vendor</a>\
        <a href="' + BLOG_CICOT_PATH + '">What is CICOT</a>\
        <a href="' + BLOG_HALAL_VS_NORMAL_PATH + '">Halal vs Regular</a>\
        <a href="' + GLOSSARY_PATH + '">Halal Glossary</a>\
        <a href="' + PRIVACY_PATH + '">Privacy</a>\
      </div>\
    </div>\
    <div>\
      <div class="footer-heading">Delivery Areas</div>\
      <div class="footer-links">\
        <a href="' + SATHORN_PATH + '">Sathon</a>\
        <a href="' + SILOM_PATH + '">Silom</a>\
        <a href="' + SATHORN_SILOM_PATH + '">Sathon - Silom</a>\
        <a href="' + SUKHUMVIT_PATH + '">Sukhumvit</a>\
        <a href="' + RAMA3_PATH + '">Rama 3</a>\
        <a href="' + LADPRAO_PATH + '">Lat Phrao</a>\
        <a href="' + HUAYKWANG_PATH + '">Huai Khwang</a>\
        <a href="' + DONMUEANG_PATH + '">Don Mueang</a>\
        <a href="' + LATKRABANG_PATH + '">Lat Krabang</a>\
      </div>\
    </div>\
    <div>\
      <div class="footer-contact-card">\
        <div class="footer-heading" style="margin-bottom:0.25rem">Contact</div>\
        <a href="' + PHONE_HREF + '" class="footer-phone" data-track-event="lead_phone_click" data-track-section="footer" data-track-source="site_footer">' + PHONE_DISPLAY + '</a>\
        <div class="footer-contact-links">\
          ' + (CONTACT_EMAIL ? '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>' : '') + '\
          <a href="' + QUOTE_LINE_URL + '" target="_blank" rel="noopener noreferrer" data-track-event="lead_line_click" data-track-section="footer" data-track-source="site_footer">Message LINE</a>\
        </div>\
      </div>\
\
    </div>\
  </div>\
  <div class="footer-bottom">\
    <p class="footer-copy">&copy; 2024 EED HALAL. Halal Food</p>\
    <div class="footer-tags">\
      <span>Halal certificate record: 926/2568</span>\
      <span>Best Seller</span>\
      <span>Grilled</span>\
    </div>\
  </div>\
</footer>';
    }
    return '\
<footer class="site-footer">\
  <div class="footer-grid">\
    <div>\
      <a href="' + HOME_PATH + '" class="footer-brand-link">\
        <img src="' + LOGO_PATH + '" alt="EED HALAL" class="footer-logo-img">\
        <div>\
          <div class="logo-title" style="font-size:1.3rem">EED HALAL</div>\
          <span style="font-size:0.6rem;font-weight:700;color:var(--accent);letter-spacing:0.15em;text-transform:uppercase">HALAL FOOD</span>\
        </div>\
      </a>\
      <a href="' + PHONE_HREF + '" class="footer-phone" style="margin-top:0.75rem" data-track-event="lead_phone_click" data-track-section="footer" data-track-source="site_footer">' + PHONE_DISPLAY + '</a>\
      <p class="footer-cert-text">อาหารฮาลาล | \u0e2d\u0e2d\u0e01\u0e43\u0e1a\u0e40\u0e2a\u0e23\u0e47\u0e08\u0e23\u0e31\u0e1a\u0e40\u0e07\u0e34\u0e19\u0e44\u0e14\u0e49</p>\
    </div>\
    <div>\
      <div class="footer-heading">\u0e2b\u0e19\u0e49\u0e32\u0e40\u0e27\u0e47\u0e1a</div>\
      <div class="footer-links">\
        <a href="' + HOME_PATH + '">\u0e2b\u0e19\u0e49\u0e32\u0e41\u0e23\u0e01</a>\
        <a href="' + ABOUT_PATH + '">\u0e40\u0e01\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a\u0e40\u0e23\u0e32</a>\
        <a href="' + STORY_PATH + '">\u0e40\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e23\u0e32\u0e27\u0e02\u0e2d\u0e07\u0e40\u0e23\u0e32</a>\
        <a href="' + CATERING_BRIEF_PATH + '">ขอใบเสนอราคา</a>\
        <a href="' + MENU_PATH + '">\u0e40\u0e21\u0e19\u0e39\u0e22\u0e2d\u0e14\u0e19\u0e34\u0e22\u0e21</a>\
        <a href="' + KHAO_MOK_PATH + '">ข้าวหมกไก่</a>\
        <a href="' + SNACK_BOX_PATH + '">\u0e02\u0e2d\u0e07\u0e27\u0e48\u0e32\u0e07 Snack Box</a>\
        <a href="' + CATERING_PATH + '">\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e40\u0e25\u0e35\u0e49\u0e22\u0e07</a>\
        <a href="' + BUFFET_PATH + '">\u0e1a\u0e38\u0e1f\u0e40\u0e1f\u0e15\u0e4c\u0e2e\u0e32\u0e25\u0e32\u0e25</a>\
      <a href="' + FOOD_ONLY_PATH + '">อาหารฮาลาลพร้อมส่ง</a>\
        <a href="' + LIVE_COOKING_PATH + '">Live Cooking Station</a>\
        <a href="' + CORPORATE_PATH + '">\u0e2d\u0e2d\u0e40\u0e14\u0e2d\u0e23\u0e4c\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e23</a>\
        <a href="' + CONTACT_PATH + '">\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d</a>\
        <a href="' + ORDER_STEPS_PATH + '">\u0e02\u0e31\u0e49\u0e19\u0e15\u0e2d\u0e19\u0e2a\u0e31\u0e48\u0e07\u0e07\u0e32\u0e19</a>\
        <a href="' + DELIVERY_AREA_PATH + '">\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e43\u0e2b\u0e49\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23</a>\
        <a href="' + HALAL_CERT_PATH + '">\u0e43\u0e1a\u0e23\u0e31\u0e1a\u0e23\u0e2d\u0e07\u0e2e\u0e32\u0e25\u0e32\u0e25</a>\
        <a href="' + REVIEWS_PATH + '">\u0e23\u0e35\u0e27\u0e34\u0e27</a>\
        <a href="' + FAQ_PATH + '">FAQ</a>\
        <a href="' + BLOG_HOW_TO_CHOOSE_PATH + '">\u0e40\u0e25\u0e37\u0e2d\u0e01\u0e02\u0e49\u0e32\u0e27\u0e01\u0e25\u0e48\u0e2d\u0e07\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e23\u0e22\u0e31\u0e07\u0e44\u0e07</a>\
        <a href="' + BLOG_CICOT_PATH + '">CICOT \u0e04\u0e37\u0e2d\u0e2d\u0e30\u0e44\u0e23</a>\
        <a href="' + BLOG_HALAL_VS_NORMAL_PATH + '">\u0e2e\u0e32\u0e25\u0e32\u0e25 vs \u0e17\u0e31\u0e48\u0e27\u0e44\u0e1b</a>\
        <a href="' + GLOSSARY_PATH + '">อภิธานศัพท์ฮาลาล</a>\
        <a href="' + PRIVACY_PATH + '">ความเป็นส่วนตัว</a>\
        <a href="' + BLOG_INDEX_PATH + '">บล็อกทั้งหมด</a>\
      </div>\
    </div>\
    <div>\
      <div class="footer-heading">\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e43\u0e2b\u0e49\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23</div>\
      <div class="footer-links">\
        <a href="' + SATHORN_PATH + '">\u0e2a\u0e32\u0e17\u0e23</a>\
        <a href="' + SILOM_PATH + '">\u0e2a\u0e35\u0e25\u0e21</a>\
        <a href="' + SATHORN_SILOM_PATH + '">\u0e2a\u0e32\u0e17\u0e23 - \u0e2a\u0e35\u0e25\u0e21</a>\
        <a href="' + SUKHUMVIT_PATH + '">\u0e2a\u0e38\u0e02\u0e38\u0e21\u0e27\u0e34\u0e17</a>\
        <a href="' + RAMA3_PATH + '">\u0e1e\u0e23\u0e30\u0e23\u0e32\u0e21 3</a>\
        <a href="' + LADPRAO_PATH + '">\u0e25\u0e32\u0e14\u0e1e\u0e23\u0e49\u0e32\u0e27</a>\
        <a href="' + HUAYKWANG_PATH + '">ห้วยขวาง</a>\
        <a href="' + DONMUEANG_PATH + '">ดอนเมือง</a>\
        <a href="' + LATKRABANG_PATH + '">ลาดกระบัง</a>\
      </div>\
    </div>\
    <div>\
      <div class="footer-contact-card">\
        <div class="footer-heading" style="margin-bottom:0.25rem">\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d\u0e14\u0e48\u0e27\u0e19</div>\
        <a href="' + PHONE_HREF + '" class="footer-phone" data-track-event="lead_phone_click" data-track-section="footer" data-track-source="site_footer">' + PHONE_DISPLAY + '</a>\
        <div class="footer-contact-links">\
          ' + (CONTACT_EMAIL ? '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>' : '') + '\
          <a href="' + QUOTE_LINE_URL + '" target="_blank" rel="noopener noreferrer" data-track-event="lead_line_click" data-track-section="footer" data-track-source="site_footer">\u0e17\u0e31\u0e01 LINE</a>\
        </div>\
      </div>\
\
    </div>\
  </div>\
  <div class="footer-bottom">\
    <p class="footer-copy">&copy; 2024 EED HALAL. อาหารฮาลาล</p>\
    <div class="footer-tags">\
      <span>ข้อมูลใบรับรองฉบับเดิม: 926/2568</span>\
      <span>\u0e22\u0e2d\u0e14\u0e19\u0e34\u0e22\u0e21</span>\
      <span>Grilled</span>\
    </div>\
  </div>\
</footer>';
  }

  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    var btn = document.getElementById('mobileMenuBtn');
    var menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    var menuOpenLines = document.querySelectorAll('#menuOpenIcon, #menuOpenIcon2, #menuOpenIcon3');
    var menuCloseLines = document.querySelectorAll('#menuCloseIcon, #menuCloseIcon2');
    var toggles = menu.querySelectorAll('.mobile-dropdown-toggle');

    function setMenuOpen(isOpen, returnFocus) {
      menu.classList.toggle('open', isOpen);
      menu.hidden = !isOpen;
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.setAttribute('aria-label', btn.getAttribute(isOpen ? 'data-close-label' : 'data-open-label') || (isEN ? (isOpen ? 'Close menu' : 'Open menu') : (isOpen ? '\u0e1b\u0e34\u0e14\u0e40\u0e21\u0e19\u0e39' : '\u0e40\u0e1b\u0e34\u0e14\u0e40\u0e21\u0e19\u0e39')));
      menuOpenLines.forEach(function(el) { el.classList.toggle('hidden', isOpen); });
      menuCloseLines.forEach(function(el) { el.classList.toggle('hidden', !isOpen); });
      if (!isOpen) {
        menu.querySelectorAll('.mobile-dropdown.open').forEach(function(dropdown) {
          dropdown.classList.remove('open');
        });
        toggles.forEach(function(toggle) { toggle.setAttribute('aria-expanded', 'false'); });
      }
      if (returnFocus) btn.focus();
    }

    function activateOnKeyboard(button) {
      button.addEventListener('keydown', function(event) {
        if ((event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') || event.repeat) return;
        event.preventDefault();
        this.click();
      });
    }

    btn.addEventListener('click', function() {
      setMenuOpen(menu.hidden, false);
    });
    activateOnKeyboard(btn);

    // Plain links (and submenu items) close the menu.
    // Dropdown toggles are excluded — they expand in place (see handler below).
    menu.querySelectorAll('.mobile-link:not(.mobile-dropdown-toggle), .mobile-dropdown-item, .mobile-language a, .mobile-cta a').forEach(function(link) {
      link.addEventListener('click', function() {
        setMenuOpen(false, false);
      });
    });

    toggles.forEach(function(toggle) {
      activateOnKeyboard(toggle);
      toggle.addEventListener('click', function() {
        var dropdown = this.closest('.mobile-dropdown');
        var isOpen = dropdown.classList.toggle('open');
        this.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
          menu.querySelectorAll('.mobile-dropdown.open').forEach(function(other) {
            if (other === dropdown) return;
            other.classList.remove('open');
            var otherToggle = other.querySelector('.mobile-dropdown-toggle');
            if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
          });
        }
      });
    });

    document.addEventListener('keydown', function(event) {
      if (event.key !== 'Escape' || menu.hidden) return;
      event.preventDefault();
      setMenuOpen(false, true);
    });

    window.addEventListener('resize', function() {
      if (window.innerWidth >= 768 && !menu.hidden) setMenuOpen(false, false);
    });

    menu.hidden = true;
  }

  function markCurrentMobileLink() {
    var menu = document.getElementById('mobileMenu');
    if (!menu) return;
    var currentPath = window.location.pathname;
    if (currentPath === '/') currentPath = '/index.html';
    if (currentPath.endsWith('/')) currentPath += 'index.html';
    menu.querySelectorAll('a[href]').forEach(function(link) {
      var target;
      try { target = new URL(link.getAttribute('href'), window.location.href).pathname; } catch (e) { return; }
      if (target === currentPath) {
        link.setAttribute('aria-current', 'page');
        var dropdown = link.closest('.mobile-dropdown');
        var toggle = dropdown && dropdown.querySelector('.mobile-dropdown-toggle');
        if (toggle) toggle.setAttribute('data-current-page', 'true');
      }
    });
  }

  function initDesktopDropdowns() {
    document.querySelectorAll('[data-dd-btn]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var menu = this.nextElementSibling;
        var isOpen = menu.classList.toggle('show');
        this.setAttribute('aria-expanded', String(isOpen));
        document.querySelectorAll('[data-dd-menu]').forEach(function(m) {
          if (m !== menu) m.classList.remove('show');
        });
        document.querySelectorAll('[data-dd-btn]').forEach(function(b) {
          if (b !== btn) b.setAttribute('aria-expanded', 'false');
        });
      });
    });

    document.querySelectorAll('.nav-dropdown-toggle').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var dropdown = this.closest('.nav-dropdown');
        var isOpen = dropdown.classList.toggle('open');
        this.setAttribute('aria-expanded', String(isOpen));
        document.querySelectorAll('.nav-dropdown-toggle').forEach(function(b) {
          if (b !== btn) b.setAttribute('aria-expanded', 'false');
        });
        document.querySelectorAll('.nav-dropdown').forEach(function(d) {
          if (d !== dropdown) d.classList.remove('open');
        });
      });
    });

    document.addEventListener('click', function() {
      document.querySelectorAll('[data-dd-menu]').forEach(function(m) { m.classList.remove('show'); });
      document.querySelectorAll('[data-dd-btn]').forEach(function(b) { b.setAttribute('aria-expanded', 'false'); });
      document.querySelectorAll('.nav-dropdown').forEach(function(d) { d.classList.remove('open'); });
      document.querySelectorAll('.nav-dropdown-toggle').forEach(function(b) { b.setAttribute('aria-expanded', 'false'); });
    });
  }

  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(function(q) {
      q.addEventListener('click', function() {
        this.parentElement.classList.toggle('open');
      });
    });
  }

  function initContactForm() {
    var form = document.querySelector('[data-line-contact-form]');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      function val(name) {
        return (form.elements[name] && form.elements[name].value || '').trim();
      }

      var fields = {
        name: val('name'),
        phone: val('phone'),
        event_date: val('event_date'),
        quantity: val('quantity'),
        location: val('location'),
        budget: val('budget'),
        message: val('message')
      };
      var lineUrl = getLeadMessageUrl(fields);

      emitTrackingEvent('lead_form_submit', {
        form_name: 'line_contact_form',
        form_context: 'contact_page',
        form_destination: 'line',
        cta_section: 'contact_form'
      });

      window.setTimeout(function() {
        window.location.href = lineUrl;
      }, 150);
    });
  }

  function getSeasonalUrgencyConfig() {
    return {
      cssClass: 'banner-default',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      text: 'วางแผนอาหารงานประชุม งานเลี้ยง หรือกรุ๊ปเดินทาง แจ้งวัน จำนวน และสถานที่ให้เราช่วยเลือกเมนู',
      textEn: 'Planning a meeting, group trip or event? Share your date, group size and venue.',
      linkText: 'สอบถามทาง LINE',
      linkTextEn: 'Ask on LINE',
      linkHref: QUOTE_LINE_URL
    };
  }

  function injectUrgencyBanner() {
    try {
      var storageKey = 'eedhalal_urgency_hide';
      var hiddenUntil = localStorage.getItem(storageKey);
      if (hiddenUntil && parseInt(hiddenUntil, 10) > Date.now()) return;

      var config = getSeasonalUrgencyConfig();
      var banner = document.createElement('div');
      banner.className = 'urgency-banner ' + config.cssClass;
      banner.setAttribute('aria-label', isEN ? 'Announcement' : '\u0e1b\u0e23\u0e30\u0e01\u0e32\u0e28');
      banner.innerHTML = '\
        <span class="urgency-icon">' + config.icon + '</span>\
        <span class="urgency-text">' + (isEN ? config.textEn : config.text) + '</span>\
        <a href="' + config.linkHref + '" target="_blank" rel="noopener noreferrer" class="urgency-link" data-track-event="lead_line_click" data-track-section="urgency_banner" data-track-source="seasonal_banner">' + (isEN ? config.linkTextEn : config.linkText) + '</a>\
        <button class="urgency-close" aria-label="' + (isEN ? 'Close' : '\u0e1b\u0e34\u0e14') + '">\
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>\
        </button>';

      var mainEl = document.querySelector('main');
      if (mainEl) {
        mainEl.setAttribute('data-urgency', 'active');
        mainEl.insertBefore(banner, mainEl.firstChild);
      }

      banner.querySelector('.urgency-close').addEventListener('click', function() {
        banner.classList.add('banner-hidden');
        if (mainEl) mainEl.removeAttribute('data-urgency');
        try { localStorage.setItem(storageKey, String(Date.now() + 86400000)); } catch(e) {}
      });
    } catch(e) {}
  }

  function injectJsonLdSchema() {
    if (document.getElementById('eedhalal-jsonld')) return;
    if (document.querySelector('script[type="application/ld+json"]')) return;

    var schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["FoodEstablishment", "LocalBusiness"],
          "@id": "https://eedhalal.com/#organization",
          "name": "EED HALAL",
          "url": "https://eedhalal.com/",
          "telephone": "+66988715179",
          "priceRange": "\u0e3f\u0e3f",
          "servesCuisine": ["Halal", "Thai"],
          "image": "https://eedhalal.com/img/menu-kaprao-nuea.jpg",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "478/3 \u0e0b\u0e2d\u0e22\u0e40\u0e08\u0e23\u0e34\u0e0d\u0e23\u0e32\u0e29\u0e0e\u0e23\u0e4c 1 \u0e41\u0e02\u0e27\u0e07\u0e22\u0e32\u0e19\u0e19\u0e32\u0e27\u0e32 \u0e40\u0e02\u0e15\u0e2a\u0e32\u0e17\u0e23",
            "addressLocality": "\u0e01\u0e23\u0e38\u0e07\u0e40\u0e17\u0e1e\u0e21\u0e2b\u0e32\u0e19\u0e04\u0e23",
            "postalCode": "10120",
            "addressCountry": "TH"
          }
        },
        {
          "@type": "FAQPage",
          "@id": "https://eedhalal.com/#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "EED HALAL \u0e23\u0e31\u0e1a\u0e23\u0e2d\u0e07\u0e2e\u0e32\u0e25\u0e32\u0e25\u0e2b\u0e23\u0e37\u0e2d\u0e44\u0e21\u0e48?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "EED HALAL มีข้อมูลใบรับรองฮาลาลฉบับเดิม เลขที่ 926/2568 ออกโดยสำนักงานคณะกรรมการอิสลามประจำกรุงเทพมหานคร ติดต่อทีมงานเพื่อตรวจสอบเอกสารฉบับปัจจุบันก่อนจองครับ"
              }
            },
            {
              "@type": "Question",
              "name": "\u0e2a\u0e31\u0e48\u0e07\u0e02\u0e49\u0e32\u0e27\u0e01\u0e25\u0e48\u0e2d\u0e07\u0e2e\u0e32\u0e25\u0e32\u0e25\u0e02\u0e31\u0e49\u0e19\u0e15\u0e48\u0e33\u0e01\u0e35\u0e48\u0e01\u0e25\u0e48\u0e2d\u0e07?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": STARTING_PRICE
                  ? "\u0e2d\u0e2d\u0e40\u0e14\u0e2d\u0e23\u0e4c\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e23\u0e02\u0e31\u0e49\u0e19\u0e15\u0e48\u0e33 " + MIN_ORDER + " \u0e01\u0e25\u0e48\u0e2d\u0e07\u0e02\u0e36\u0e49\u0e19\u0e44\u0e1b \u0e23\u0e32\u0e04\u0e32\u0e40\u0e23\u0e34\u0e48\u0e21\u0e15\u0e49\u0e19\u0e17\u0e35\u0e48 " + STARTING_PRICE + " \u0e1a\u0e32\u0e17/\u0e01\u0e25\u0e48\u0e2d\u0e07" + (SHIPPING_POLICY_TH ? " " + SHIPPING_POLICY_TH : "")
                  : "\u0e2d\u0e2d\u0e40\u0e14\u0e2d\u0e23\u0e4c\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e23\u0e02\u0e31\u0e49\u0e19\u0e15\u0e48\u0e33 " + MIN_ORDER + " \u0e01\u0e25\u0e48\u0e2d\u0e07 \u0e23\u0e32\u0e04\u0e32\u0e41\u0e25\u0e30\u0e08\u0e38\u0e02\u0e1b\u0e23\u0e08\u0e31\u0e14\u0e04\u0e18\u0e34\u0e08\u0e32\u0e44\u0e14\u0e49\u0e16\u0e32\u0e21\u0e1e\u0e34\u0e19\u0e17\u0e35\u0e48\u0e23\u0e32\u0e04\u0e32\u0e40\u0e23\u0e34\u0e48\u0e21\u0e15\u0e49\u0e19\u0e17\u0e35\u0e48"
              }
            },
            {
              "@type": "Question",
              "name": "EED HALAL \u0e08\u0e31\u0e14\u0e2a\u0e48\u0e07\u0e16\u0e36\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e44\u0e2b\u0e19\u0e1a\u0e49\u0e32\u0e07?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "EED HALAL \u0e43\u0e2b\u0e49\u0e1a\u0e23\u0e34\u0e01\u0e32\u0e23\u0e08\u0e31\u0e14\u0e2a\u0e48\u0e07ทั่วกรุงเทพฯ ครอบคลุม\u0e22\u0e48\u0e32\u0e19\u0e18\u0e38\u0e23\u0e01\u0e34\u0e08\u0e2b\u0e25\u0e31\u0e01 \u0e44\u0e14\u0e49\u0e41\u0e01\u0e48 \u0e2a\u0e32\u0e17\u0e23-\u0e2a\u0e35\u0e25\u0e21 \u0e2a\u0e38\u0e02\u0e38\u0e21\u0e27\u0e34\u0e17 \u0e1e\u0e23\u0e30\u0e23\u0e32\u0e21 3 \u0e25\u0e32\u0e14\u0e1e\u0e23\u0e49\u0e32\u0e27 \u0e41\u0e25\u0e30\u0e2d\u0e35\u0e01\u0e21\u0e32\u0e01\u0e21\u0e32\u0e22"
              }
            },
            {
              "@type": "Question",
              "name": "EED HALAL ออกใบเสนอราคา+ใบเสร็จรับเงินได้\u0e2b\u0e23\u0e37\u0e2d\u0e44\u0e21\u0e48?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "EED HALAL \u0e2d\u0e2d\u0e01\u0e43\u0e1a\u0e40\u0e2a\u0e19\u0e2d\u0e23\u0e32\u0e04\u0e32\u0e41\u0e25\u0e30\u0e43\u0e1a\u0e40\u0e2a\u0e23\u0e47\u0e08\u0e23\u0e31\u0e1a\u0e40\u0e07\u0e34\u0e19\u0e41\u0e1a\u0e1a\u0e18\u0e23\u0e23\u0e21\u0e14\u0e32\u0e43\u0e2b\u0e49\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32\u0e2d\u0e07\u0e04\u0e4c\u0e01\u0e23 \u0e17\u0e32\u0e07\u0e23\u0e49\u0e32\u0e19\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49\u0e08\u0e14\u0e17\u0e30\u0e40\u0e1a\u0e35\u0e22\u0e19 VAT \u0e23\u0e32\u0e04\u0e32\u0e17\u0e35\u0e48\u0e40\u0e2a\u0e19\u0e2d\u0e44\u0e21\u0e48\u0e23\u0e27\u0e21 VAT 7%"
              }
            }
          ]
        }
      ]
    };

    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'eedhalal-jsonld';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function initBudgetCalculator() {
    var boxesInput = document.getElementById('calcBoxes');
    var boxesRange = document.getElementById('calcBoxesRange');
    var budgetInput = document.getElementById('calcBudget');
    var budgetRange = document.getElementById('calcBudgetRange');
    var totalEl = document.getElementById('calcTotal');

    if (!boxesInput || !boxesRange || !budgetInput || !budgetRange || !totalEl) return;

    function updateTotal() {
      var boxes = parseInt(boxesInput.value, 10) || 0;
      var budget = parseInt(budgetInput.value, 10) || 0;
      var total = boxes * budget;
      totalEl.textContent = '\u0e3f' + total.toLocaleString();
    }

    function syncInputToRange(input, range) {
      range.value = input.value;
    }

    function syncRangeToInput(range, input) {
      input.value = range.value;
    }

    boxesInput.addEventListener('input', function() {
      syncInputToRange(boxesInput, boxesRange);
      updateTotal();
    });

    boxesRange.addEventListener('input', function() {
      syncRangeToInput(boxesRange, boxesInput);
      updateTotal();
    });

    budgetInput.addEventListener('input', function() {
      syncInputToRange(budgetInput, budgetRange);
      updateTotal();
      document.querySelectorAll('.calc-chip').forEach(function(chip) {
        chip.classList.toggle('active', parseInt(chip.getAttribute('data-budget'), 10) === parseInt(budgetInput.value, 10));
      });
    });

    budgetRange.addEventListener('input', function() {
      syncRangeToInput(budgetRange, budgetInput);
      updateTotal();
    });

    document.querySelectorAll('.calc-chip').forEach(function(chip) {
      chip.addEventListener('click', function() {
        var val = parseInt(this.getAttribute('data-budget'), 10);
        budgetInput.value = val;
        budgetRange.value = val;
        updateTotal();
        document.querySelectorAll('.calc-chip').forEach(function(c) { c.classList.remove('active'); });
        this.classList.add('active');
      });
    });

    document.querySelectorAll('.calc-chip').forEach(function(chip) {
      if (parseInt(chip.getAttribute('data-budget'), 10) === parseInt(budgetInput.value, 10)) {
        chip.classList.add('active');
      }
    });

    updateTotal();
  }

  // International landing pages contain a static, fully translated header.
  // Reuse the same interaction handlers, without injecting Thai/English content.
  function initInternationalHeader() {
    initMobileMenu();
    initDesktopDropdowns();
    initHeaderScroll();
    // Measure the collapsed header row, not the open mobile menu. This keeps the
    // announcement flush against it at every font size and viewport width.
    var headerRow = document.querySelector('.site-header .header-inner');
    if (headerRow) {
      function sizeHeaderOffset() {
        var outer = headerRow.parentElement;
        var border = parseFloat(window.getComputedStyle(outer).borderBottomWidth) || 0;
        document.body.style.setProperty('--international-header-height', (headerRow.getBoundingClientRect().height + border) + 'px');
      }
      sizeHeaderOffset();
      window.addEventListener('resize', sizeHeaderOffset, {passive: true});
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sizeHeaderOffset).observe(headerRow);
    }
    var banner = document.querySelector('.urgency-banner');
    if (banner) {
      var storageKey = 'eedhalal_urgency_hide';
      function hideBanner() {
        banner.classList.add('banner-hidden');
        var main = document.querySelector('main');
        if (main) main.removeAttribute('data-urgency');
      }
      try {
        if (Number(localStorage.getItem(storageKey)) > Date.now()) hideBanner();
      } catch (e) {}
      var close = banner.querySelector('.urgency-close');
      if (close) close.addEventListener('click', function () {
        hideBanner();
        try { localStorage.setItem(storageKey, String(Date.now() + 86400000)); } catch(e) {}
      });
    }
  }

  function injectComponents() {
    if (document.querySelector('.site-header[data-international-header]')) {
      initInternationalHeader();
      initTracking();
      return;
    }
    var navEl = document.getElementById('nav');
    if (navEl) navEl.innerHTML = getNavHTML();

    var footerEl = document.getElementById('footer');
    if (footerEl) footerEl.innerHTML = getFooterHTML();

    markCurrentMobileLink();
    initMobileMenu();
    initDesktopDropdowns();
    initHeaderScroll();
    // The meal-box starting price is computed from the published catalogue, so
    // these two wait for that fetch. If it fails, they say nothing about a price
    // instead of quoting an older figure.
    var ready = (typeof EED !== 'undefined' && EED.tiersReady) ? EED.tiersReady : Promise.resolve();
    ready.then(function () {
      STARTING_PRICE = (typeof EED !== 'undefined') ? EED.startingPrice : null;
      injectJsonLdSchema();
      if (!document.getElementById('brief') || document.querySelector('.v2-contact-easy')) injectUrgencyBanner();
    });
    initTracking();
    initFAQ();
    initContactForm();
    initBudgetCalculator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectComponents);
  } else {
    injectComponents();
  }
})();

