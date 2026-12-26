/* مُطمئِن — نسخة الآيفون: عامل الخدمة للعمل بدون إنترنت */
const VER = 'motmaen-ios-2.5.0-ios1';
const CORE = ["./", "./index.html", "./data/cards.json", "./data/geo/decl.json", "./data/salah/audio/01-takbir.mp3", "./data/salah/audio/02-taawwudh.mp3", "./data/salah/audio/03-ruku.mp3", "./data/salah/audio/04-samia.mp3", "./data/salah/audio/05-hamd.mp3", "./data/salah/audio/06-sujood.mp3", "./data/salah/audio/07-jalsa.mp3", "./data/salah/audio/08-tashahhud.mp3", "./data/salah/audio/09-ibrahimiyya.mp3", "./data/salah/audio/10-taslim.mp3", "./data/salah/audio/11-ameen.mp3", "./data/salah/audio/12-istiftah-shafii.mp3", "./data/salah/audio/13-istiftah-hanbali.mp3", "./data/salah/audio/14-safar.mp3", "./data/quran/mushaf.json", "./data/salah/steps.json", "./data/solat/kl2026.json", "./fonts/Amiri-Bold.ttf", "./fonts/Amiri-Regular.ttf", "./fonts/ArefRuqaa-Bold.ttf", "./fonts/ArefRuqaa-Regular.ttf", "./fonts/Tajawal-Bold.ttf", "./fonts/Tajawal-Light.ttf", "./fonts/Tajawal-Medium.ttf", "./fonts/Tajawal-Regular.ttf", "./fonts/UthmanicHafs.woff2", "./fonts/fonts.css", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./img/art_aqsa.webp", "./img/art_haram.webp", "./img/art_istiqlal.webp", "./img/art_nabawi.webp", "./img/art_negara.webp", "./img/art_sultanahmet.webp", "./img/art_umayyad.webp", "./img/es_kaaba.webp", "./img/es_lantern.webp", "./img/es_mat.webp", "./img/es_quran.webp", "./img/ob_ring.webp", "./img/ob_sujood.webp", "./img/ob_wall.webp", "./ios-shim.js", "./manifest.webmanifest", "./models/pose_landmarker_lite.task", "./vendor/vision_bundle.mjs", "./vendor/wasm/vision_wasm_internal.js", "./vendor/wasm/vision_wasm_internal.wasm"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('motmaen-ios-') && k !== VER).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;           // تلاوات mp3quran وغيرها: من الإنترنت مباشرة
  if (r.headers.has('range')) return;                      // ملفات الصوت المقطّعة: بدون تدخّل
  const isPage = r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');
  if (isPage) {                                            // الصفحة: الأحدث أولاً، والمخزّن إذا ما في نت
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VER).then(c => c.put('./index.html', cp)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); }
    return res;
  })));
});
