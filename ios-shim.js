/* مُطمئِن — طبقة الآيفون (نسخة الويب):
   1) تسجيل عامل الخدمة ليشتغل التطبيق بدون إنترنت.
   2) إخفاء ما يحتاج تطبيق أندرويد (الأذان بوقته، الإشعارات، الويدجت) مع ملاحظة واضحة.
   لا يمسّ منطق العدّ أو الحساسيات أبداً. */
(function(){
  var root=document.documentElement;
  try{ root.classList.add('ios-web'); }catch(e){}
  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){ navigator.serviceWorker.register('./sw.js').catch(function(){}); });
  }
  var native = (typeof window.AndroidAdhan!=='undefined' && window.AndroidAdhan);
  if(native) return;
  var NOTE={
    ar:'الأذان في وقته والإشعارات والويدجت متاحة في نسخة أندرويد فقط حالياً. على الآيفون تظهر المواقيت داخل التطبيق.',
    en:'Adhan at prayer time, notifications and widgets are on the Android version only for now. On iPhone, prayer times show inside the app.',
    ms:'Azan pada waktunya, pemberitahuan dan widget hanya ada dalam versi Android buat masa ini. Di iPhone, waktu solat dipaparkan dalam aplikasi.',
    id:'Azan tepat waktu, notifikasi, dan widget saat ini hanya ada di versi Android. Di iPhone, jadwal salat tampil di dalam aplikasi.',
    tr:"Vaktinde ezan, bildirimler ve widget'lar şimdilik yalnızca Android sürümünde. iPhone'da namaz vakitleri uygulamanın içinde görünür.",
    ur:'وقت پر اذان، اطلاعات اور وجٹ فی الحال صرف اینڈرائیڈ ورژن میں ہیں۔ آئی فون پر نماز کے اوقات ایپ کے اندر نظر آتے ہیں۔'
  };
  var css=document.createElement('style');
  css.textContent='html.ios-web #wg-btn,html.ios-web #wg-hint,html.ios-web #set-adhan,html.ios-web #set-muez,'+
    'html.ios-web #muez-note,html.ios-web #btn-ahopen,html.ios-web #adhan-note,'+
    'html.ios-web [data-i18n="muezTitle"],html.ios-web button[onclick="adhanTest()"]{display:none!important}'+
    'html.ios-web #ios-adhan-note{color:var(--muted,#9fb3a8);font-size:13px;line-height:1.7;margin:4px 0 18px;'+
    'padding:10px 12px;border:1px solid var(--line,rgba(212,175,106,.28));border-radius:12px;background:var(--card,rgba(255,255,255,.045))}';
  (document.head||root).appendChild(css);
  function note(){
    var h=document.querySelector('[data-i18n="adhanTitle"]'); if(!h) return;
    var n=document.getElementById('ios-adhan-note');
    if(!n){ n=document.createElement('div'); n.id='ios-adhan-note'; h.parentNode.insertBefore(n,h.nextSibling); }
    var l=(root.lang||'ar').slice(0,2); var txt=NOTE[l]||NOTE.en;
    if(n.textContent!==txt) n.textContent=txt;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',note); else note();
  try{ new MutationObserver(note).observe(root,{attributes:true,attributeFilter:['lang']}); }catch(e){}
})();
