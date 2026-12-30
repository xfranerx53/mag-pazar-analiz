// YouTube Studio toplu planlama yardımcısı (30.12.2026). Yerleşik tarayıcıda, FİRMA kanalı açıkken:
//   (0,eval)(await(await fetch('https://xfranerx53.github.io/mag-pazar-analiz/sosyal/yt.js')).text()); await ytHazir(10)
// Sonra film başına bir paket: ytA(id) → görüntü → ytB() → görüntü → ytC() → görüntü → ytD() → görüntü → ytE()
// Başlık, metin ve gün youtube.json + video.json'dan gelir. Kanal yanlışsa ya da gün/saat tutmazsa durur, planlamaz.
(() => {
  const KOK = 'https://xfranerx53.github.io/mag-pazar-analiz/', KANAL = 'UCthEai0xJU6sRcQ_X5dDvWg';
  const B = ms => new Promise(r => setTimeout(r, ms)), D = () => document.querySelector('ytcp-uploads-dialog');
  const AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const UZUN = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const gor = x => x.offsetParent || x.offsetWidth, film = {}; let is = null;
  const dur = m => { throw new Error('DUR: ' + m); };
  const radyo = n => D().querySelector('tp-yt-paper-radio-button[name=' + n + ']');
  const yaz = async (sec, t) => { const e = D().querySelector(sec + ' #textbox'); e.focus(); document.execCommand('selectAll'); document.execCommand('insertText', false, t); await B(400); return e.innerText.trim(); };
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
    [...document.querySelectorAll('tp-yt-paper-item')].find(x => x.offsetParent && /Video yükle/i.test(x.innerText)).click(); await B(2200);
    const b = await is.blob, i = document.querySelector('ytcp-uploads-dialog input[type=file], ytcp-uploads-file-picker input[type=file]'), d = new DataTransfer();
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
  window.ytC = async () => { for (let k = 0; k < 3; k++) { D().querySelector('#next-button').click(); await B(1300); } D().querySelector('#second-container-expand-button').click(); await B(1300); return !!D().querySelector('#datepicker-trigger'); };
  // D: gün + 21:00 (yalnız listeden tıklanınca kayda geçer), tutarsa Planla
  window.ytD = async (saat = '21:00') => {
    const [y, m, g] = is.g.split('-').map(Number), gun = g + ' ' + AY[m - 1] + ' ' + y, k = D().querySelector('ytcp-datetime-picker'), tet = k.querySelector('#datepicker-trigger');
    tet.click(); await B(1300);
    const ay = [...document.querySelectorAll('ytcp-scrollable-calendar .calendar-month')].filter(x => x.offsetParent).find(x => (x.querySelector('.calendar-month-label')?.textContent || '').trim().toLowerCase() === (AY[m - 1] + ' ' + y).toLowerCase());
    const d = ay && [...ay.querySelectorAll('.calendar-day:not(.disabled)')].find(x => x.textContent.trim() === String(g)); if (!d) dur('takvimde gün yok ' + gun);
    d.click(); await B(1000);
    const s = [...k.querySelectorAll('input')].find(x => /^\d\d:\d\d$/.test(x.value)); s.focus(); s.click(); await B(900);
    const h = [...document.querySelectorAll('tp-yt-paper-item')].filter(x => x.offsetParent).find(x => x.innerText.trim() === saat); if (!h) dur('saat yok ' + saat);
    h.click(); await B(700); const p = D().querySelector('#done-button');
    if (tet.innerText.trim() !== gun || s.value !== saat || p.innerText.trim() !== 'Planla') dur('gün/saat tutmadı: ' + tet.innerText + ' ' + s.value + ' ' + p.innerText);
    p.click(); await B(3500); return gun + ' ' + saat;
  };
  // E: onay penceresini oku, kapat
  window.ytE = async () => {
    let w; for (let k = 0; k < 16 && !(w = [...document.querySelectorAll('ytcp-video-share-dialog')].find(gor)); k++) await B(500);
    const t = w ? w.innerText.replace(/\s+/g, ' ') : '', [y, m, g] = is.g.split('-').map(Number), ok = t.includes(g + ' ' + UZUN[m - 1] + ' ' + y + ' 21:00');
    const l = (t.match(/shorts\/([\w-]+)/) || [])[1]; [...(w || document).querySelectorAll('ytcp-button')].find(x => gor(x) && x.innerText.trim() === 'Kapat')?.click(); await B(1200);
    return (ok ? 'TAMAM ' : 'KONTROL ET ') + is.g + ' ' + is.id + ' ' + l + (ok ? '' : ' ' + t.slice(0, 160));
  };
})();
