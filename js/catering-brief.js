(function () {
  'use strict';
  var form = document.getElementById('brief');
  if (!form) return;
  var locale = ['th','en','ms','id','ar'].indexOf(form.dataset.locale)!==-1 ? form.dataset.locale : 'th';
  var en = locale !== 'th';
  var serviceNamesEn = {buffet:'Halal Buffet',mealBox:'Halal Meal Boxes',foodOnly:'Halal Food Only',snackBox:'Halal Snack Box & Coffee Break'};
  var service = form.elements.service;
  var valid = Array.from(service.options).map(function(o){ return o.value; }).filter(Boolean);
  var requested = new URLSearchParams(window.location.search).get('service');
  if (valid.indexOf(requested) !== -1) service.value = requested;
  var params = new URLSearchParams(window.location.search);
  var dish = params.get('dish'), menuId = params.get('menu');
  if (requested === 'foodOnly' && form.elements.note && !form.elements.note.value && ['equipment','food'].includes(params.get('option'))) {
    var equipment = params.get('option') === 'equipment';
    form.elements.note.value = en ? (equipment ? 'Food Only with equipment rental, setup and collection (no on-site staff). Please quote separately.' : 'Food Only – food delivery without equipment.') : (equipment ? 'ขออาหารพร้อมเช่าอุปกรณ์ จัดวาง และรับคืน (ไม่มีพนักงานประจำงาน) กรุณาเสนอค่าอุปกรณ์และขนส่งแยก' : 'ขออาหารอย่างเดียว ไม่รับอุปกรณ์');
  }
  if (requested === 'mealBox' && dish && form.elements.note && !form.elements.note.value) {
    form.elements.note.value = dish.trim().slice(0, 750) + (/^\d{1,10}$/.test(menuId || '') ? ' [#' + menuId + ']' : '');
  }
  var date = new Date();
  var today = date.getFullYear() + '-' + String(date.getMonth()+1).padStart(2,'0') + '-' + String(date.getDate()).padStart(2,'0');
  form.elements.date.min=today;
  function event(name, channel) {
    if (window.EEDHalalAnalytics && typeof window.EEDHalalAnalytics.trackQuoteEvent === 'function') {
      window.EEDHalalAnalytics.trackQuoteEvent(name, service.value, locale, channel);
      return;
    }
    // Standalone preview and backwards-compatible local instrumentation.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, service_group: valid.indexOf(service.value)!==-1?service.value:'unspecified', language:locale, form_id:'catering_brief', contact_channel:channel||'unspecified' });
  }
  form.addEventListener('focusin',function(){event('quote_form_start');},{once:true});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if (!form.checkValidity() || valid.indexOf(service.value) === -1) {form.reportValidity(); return;}
    var names = en ? { service:'Service',quantity:'Guests / boxes',date:'Date',time:'Time',location:'Venue',budget:'Budget',name:'Contact / organisation',note:'Details' } : { service:'บริการ',quantity:'จำนวนคน / กล่อง',date:'วันที่',time:'เวลา',location:'สถานที่',budget:'งบประมาณ',name:'ชื่อ / องค์กร',note:'รายละเอียด' };
    var values = new FormData(form);
    var lines = [en?'Request a quotation from EED HALAL':'ขอใบเสนอราคาจาก EED HALAL'];
    Object.keys(names).forEach(function(key){var value=key==='service'?(locale==='th'||locale==='en'?service.selectedOptions[0].textContent:serviceNamesEn[service.value]):String(values.get(key)||'').trim();if(value)lines.push(names[key]+': '+value);});
    var channel=e.submitter && e.submitter.value==='email'?'email':'line';
    event('quote_form_submit_intent',channel);
    var id = (typeof EED !== 'undefined' && EED.lineId) ? EED.lineId : '@eedhalal';
    var destination=channel==='email'?'mailto:eedh23113@gmail.com?subject='+encodeURIComponent(lines[0])+'&body='+encodeURIComponent(lines.join('\n')):'https://line.me/R/oaMessage/'+encodeURIComponent(id)+'/?'+encodeURIComponent(lines.join('\n'));
    setTimeout(function(){window.location.href=destination;},180);
  });
})();
