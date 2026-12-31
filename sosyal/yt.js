// YouTube Studio toplu planlama yardımcısı (30.12.2026: 9 film böyle planlandı). Yerleşik tarayıcı, FİRMA kanalı:
//   studio.youtube.com/channel/UCthEai0xJU6sRcQ_X5dDvWg/videos/short
// 1) Bu dosyanın TAMAMINI javascript_tool'a yapıştır (sayfa dışarıdan dosya çalıştırmaz), sonuna ekle:  JSON.stringify(await ytBasla(10))
//    → sıradaki filmler arkada tek tek yüklenir ve planlanır (film başına ~35 sn).
// 2) Paketle bekle: "wait 5 + screenshot 0.1" ×6, sonunda KAYIT'ı oku. Bölme gizliyken görüntü almazsan sayfa çizilmez, iş bekler.
// 3) KAYIT "BİTTİ" deyince sayfayı yenile, listeyi oku, youtube.json'da ok:1 yap.
// Gün/saat tutmazsa, sınır dolarsa ya da kanal yanlışsa DURUR, planlamaz. Yarım kalan film: ytSira([id], true) kaldığı yerden (planlama ekranı açıkken).
(() => {
  const KOK = 'https://xfranerx53.github.io/mag-pazar-analiz/', KANAL = 'UCthEai0xJU6sRcQ_X5dDvWg';
  const B = ms => new Promise(r => setTimeout(r, ms)), D = () => document.querySelector('ytcp-uploads-dialog');
  const AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const gor = x => x.offsetParent || x.offsetWidth, film = {}; let is = null;
  const dur = m => { throw new Error('DUR: ' + m); };
  const radyo = n => D().querySelector('tp-yt-paper-radio-button[name=' + n + ']');
  const yaz = async (sec, t) => { const e = D().querySelector(sec + ' #textbox'); e.focus(); document.execCommand('selectAll'); document.execCommand('insertText', false, t); await B(400); return e.innerText.trim(); };
  const bek = async (f, ne) => { for (let k = 0; k < 50; k++) { const r = f(); if (r) return r; await B(500); } dur(ne); };
  // n sıradaki filmi listeler ve dosyalarını arkadan indirir
  window.ytHazir = async n => {
    const j = async f => (await fetch(KOK + f + '?t=' + Date.now())).json();
    const y = await j('sosyal/youtube.json'), v = await j('paylasim/video.json'), bugun = new Date(Date.now() + 108e5).toISOString().slice(0, 10);
    const s = (y.liste || y).filter(x => !x.ok && x.g >= bugun).slice(0, n);
    for (const x of s) { const m = v.find(q => q.id === x.id); film[x.id] = { ...x, metin: m.m + m.e, blob: fetch(KOK + 'paylasim/video/' + x.id + '.mp4').then(r => r.blob()) }; }
    return s.map(x => x.g + ' ' + x.id);
  };
  // A: yükleme penceresi + dosya
  window.ytA = async id => {
    if (!location.href.includes(KANAL)) dur('yanlış kanal'); if (D() && gor(D())) dur('açık yükleme penceresi var');
    is = film[id] || dur('film hazır değil: ' + id);
    [...document.querySelectorAll('button,ytcp-button')].find(x => x.innerText.trim() === 'Oluştur' || x.getAttribute('aria-label') === 'Oluştur').click(); await B(900);
    (await bek(() => [...document.querySelectorAll('tp-yt-paper-item')].find(x => x.offsetParent && /Video yükle/i.test(x.innerText)), 'yükle menüsü açılmadı')).click(); await B(2200);
    const b = await is.blob, i = await bek(() => document.querySelector('ytcp-uploads-dialog input[type=file], ytcp-uploads-file-picker input[type=file]'), 'dosya kutusu yok'), d = new DataTransfer();
    d.items.add(new File([b], id + '.mp4', { type: 'video/mp4' })); i.files = d.files; i.dispatchEvent(new Event('change', { bubbles: true })); await B(3500);
    return id + ' ' + b.size;
  };
  // B: başlık, açıklama, zorunlu işaretler
  window.ytB = async () => {
    for (let k = 0; k < 20 && !D()?.querySelector('#title-textarea #textbox'); k++) await B(500);
    if (/sınırına ulaşıldı/i.test(D().innerText)) dur('günlük yükleme sınırı doldu');
    const t = /mag ambalaj/i.test(is.baslik) ? is.baslik : is.baslik + ' | Mag Ambalaj';
    const a = await yaz('#title-textarea', t), b = await yaz('#description-textarea', is.metin);
    if (a !== t || b.length < 40) dur('başlık/metin yazılamadı: ' + a);
    radyo('VIDEO_MADE_FOR_KIDS_NOT_MFK').click(); await B(300); D().querySelector('#toggle-button').click(); await B(1200);
    const n = ['VIDEO_MADE_FOR_KIDS_NOT_MFK', 'VIDEO_PAID_PRODUCT_PLACEMENT_NO', 'VIDEO_HAS_ALTERED_CONTENT_YES'];
    for (const x of n) { radyo(x).click(); await B(250); }
    if (n.some(x => radyo(x).getAttribute('aria-checked') !== 'true')) dur('işaretler tutmadı');
    return t;
  };
  // C: üç kez İleri, planlama kutusunu aç
  window.ytC = async () => {
    for (let k = 0; k < 3; k++) { D().querySelector('#next-button').click(); await B(1500); }
    (await bek(() => { const e = D().querySelector('#second-container-expand-button'); return e && e.offsetParent && e; }, 'planla kutusu yok')).click();
    await bek(() => D().querySelector('#datepicker-trigger'), 'takvim yok');
  };
  // D: gün + 21:00 (yalnız listeden TIKLANINCA kayda geçer, yazıyla 00:00 olur), tutarsa Planla
  window.ytD = async (saat = '21:00') => {
    const [y, m, g] = is.g.split('-').map(Number), hedef = g + ' ' + AY[m - 1] + ' ' + y, k = D().querySelector('ytcp-datetime-picker'), tet = k.querySelector('#datepicker-trigger');
    const gun = () => {
      const a = [...document.querySelectorAll('ytcp-scrollable-calendar .calendar-month')].filter(x => x.offsetParent).find(x => (x.querySelector('.calendar-month-label')?.textContent || '').trim().toLowerCase() === (AY[m - 1] + ' ' + y).toLowerCase());
      return a && [...a.querySelectorAll('.calendar-day:not(.disabled)')].find(x => x.textContent.trim() === String(g));
    };
    if (!gun()) tet.click();
    (await bek(gun, 'takvimde gün yok ' + hedef)).click(); await bek(() => tet.innerText.trim() === hedef, 'gün seçilmedi'); await B(600);
    const s = [...k.querySelectorAll('input')].find(x => /^\d\d:\d\d$/.test(x.value)); s.focus(); s.click();
    (await bek(() => [...document.querySelectorAll('tp-yt-paper-item')].filter(x => x.offsetParent).find(x => x.innerText.trim() === saat), 'saat yok')).click();
    await bek(() => s.value === saat, 'saat seçilmedi'); await B(800);
    const p = D().querySelector('#done-button');
    if (tet.innerText.trim() !== hedef || s.value !== saat || p.innerText.trim() !== 'Planla') dur('gün/saat tutmadı: ' + tet.innerText + ' ' + s.value);
    p.click(); await B(3000);
  };
  // E: onay penceresini kapat, listede gününü gör
  window.ytE = async () => {
    const [y, m, g] = is.g.split('-').map(Number), ara = new RegExp('Planlandı ' + g + ' ' + AY[m - 1] + ' ' + y);
    for (let k = 0; k < 40; k++) {
      const w = [...document.querySelectorAll('ytcp-video-share-dialog,ytcp-uploads-still-processing-dialog')].find(gor), b = w && [...w.querySelectorAll('ytcp-button')].find(x => gor(x) && x.innerText.trim() === 'Kapat');
      if (b) { b.click(); await B(1200); }
      const acik = D() && gor(D()), satir = [...document.querySelectorAll('ytcp-video-row')].some(x => ara.test(x.innerText.replace(/\s+/g, ' ')));
      if (!acik && satir) return 'TAMAM ' + is.g + ' ' + is.id;
      if (!acik && k > 24) return 'LİSTEDE GÖR ' + is.g + ' ' + is.id; // liste geç güncellenebiliyor, sonda yenileyip bak
      await B(500);
    }
    dur('pencere kapanmadı');
  };
  // hepsi arka arkaya; hata olursa durur
  window.ytSira = async (L, yarim) => {
    for (const id of L) {
      try { if (!yarim) { await ytA(id); await ytB(); await B(1500); await ytC(); } yarim = false; await ytD(); KAYIT.push(await ytE()); }
      catch (e) { KAYIT.push('HATA ' + id + ' ' + e.message); break; }
      await B(1500);
    }
    KAYIT.push('BİTTİ');
  };
  window.ytBasla = async n => { window.KAYIT = []; const l = await ytHazir(n); ytSira(l.map(x => x.split(' ')[1])); return l; };
})();
