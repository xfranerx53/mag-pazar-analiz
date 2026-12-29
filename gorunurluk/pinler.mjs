/* 📌 Pinterest yayın akışları (RSS): pinterest.com/magambalaj hesabı bu adresleri kendisi okur, yeni öğeyi 24–48 saatte panoya ekler.
   Adres: magambalaj.com/rehber/pin/<pano>.xml • görsel: /rehber/pin/<id>.jpg (paylasim/<id>.jpg). Yeni pin = buraya satır. Aynı bağlantı iki pinde olmasın diye ?pin=<id> eklenir.
   Kurallar: kurumsal dil, öğretici içerik yok, müşteri markası yok, numune yok. */
import fs from "node:fs";
const U = "/urunler/";
export const PANOLAR = {
  "rulo-poset": ["Rulo poşet ve manav poşeti", [
    ["magpack", "magpack rulo poşet: market ve manav poşeti", U + "rulo-poset/"], ["manav", "Manav reyonu için rulo poşet", U + "rulo-poset/"],
    ["eko", "magpack EKO seri rulo poşet", U + "rulo-poset/"], ["mpbuyuk", "Büyük boy rulo market poşeti", U + "rulo-poset/"], ["mpkucuk", "Küçük boy rulo poşet: şarküteri ve kuruyemiş", U + "rulo-poset/"]]],
  "baskili-poset": ["Baskılı poşet ve mağaza poşeti", [
    ["markaniz", "Logolu mağaza poşeti: kulplu, el geçmeli, takviyeli", U + "magaza-poseti/"], ["renk", "Kurumsal renginizde baskılı poşet", U + "baskili-poset/"],
    ["tasarim", "Baskılı poşet tasarımı", U + "baskili-poset/"], ["baski", "4 renge kadar baskılı poşet", U + "baskili-poset/"], ["atlet", "Baskılı ve baskısız atlet poşet", U + "atlet-poset/"]]],
  "gida-ambalaji": ["Vakum poşeti ve gıda ambalajı", [
    ["vakumet", "Et ve şarküteri için vakum poşeti", U + "vakum-poset/"], ["vakum", "Özel ölçü vakum poşeti", U + "vakum-poset/"], ["vakumcesit", "Kuruyemiş, sebze ve şarküteri vakum poşeti", U + "vakum-poset/"],
    ["bakliyat", "Bakliyat ve makarna poşeti", U + "bakliyat-poseti/"], ["gidastreci", "Gıda streci: market, kasap ve mutfaklar için", U + "gida-streci/"], ["bardak", "Bardak poşeti", U + "bardak-poseti/"]]],
  "strec-endustriyel": ["Palet streci ve endüstriyel ambalaj", [
    ["strec", "Palet streç film", U + "palet-streci/"], ["paletrulo", "Depo ve lojistik için palet streci", U + "palet-streci/"], ["makine", "El tipi ve makine tipi streç film", U + "strec-film/"],
    ["agir", "Ağır hizmet torbası", U + "agir-hizmet-torbasi/"], ["kasa", "Kasa içi torba", U + "kasa-torbasi/"], ["koruklu", "Körüklü poşet", U + "koruklu-poset/"], ["bantli", "Bantlı poşet: e-ticaret ve tekstil", U + "bantli-poset/"], ["tekstil", "Tekstil için bantlı şeffaf poşet", U + "bantli-poset/"]]],
  "uretim": ["Poşet üretimi, Mag Ambalaj Silivri", [
    ["marka", "Mag Ambalaj: poşet ve ambalaj üreticisi", "/hakkimizda/"], ["tesis", "Silivri’deki poşet üretim tesisimiz", U + "poset-imalati/"], ["belge", "ISO 9001, ISO 14001 ve ISO 22000 belgeli üretim", "/hakkimizda/"],
    ["ihracat", "Avrupa’ya poşet ve ambalaj ihracatı", U + "poset-imalati/"], ["surec", "Teklif, onay, üretim ve teslim", "/teklif/"]]]
};
export const PINLER = Object.values(PANOLAR).flatMap(p => p[1].map(x => x[0]));
const kac = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function pinAkislari(KOK) {
  const L = JSON.parse(fs.readFileSync(new URL("../paylasim/liste.json", import.meta.url), "utf8")), M = {};
  (function gez(o) { if (Array.isArray(o)) o.forEach(gez); else if (o && typeof o === "object") { if (o.id && o.m) M[o.id] = o; else Object.values(o).forEach(gez); } })(L);
  return Object.fromEntries(Object.entries(PANOLAR).map(([k, [ad, l]]) => [k, `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${kac(ad)}</title><link>${KOK}/urunler/</link><description>${kac(ad)} | Mag Ambalaj, Silivri</description><language>tr</language><atom:link href="${KOK}/rehber/pin/${k}.xml" rel="self" type="application/rss+xml"/>\n${l.map(([id, baslik, yol], i) => {
    const o = M[id]; if (!o) throw new Error("pin metni yok: " + id); if (/numune/i.test(o.m)) throw new Error("numune sözü: " + id);
    const g = `${KOK}/rehber/pin/${id}.jpg`, d = o.m.split("\n")[0].trim() + " Siz isteyin, biz üretelim. Telefon: 0212 652 66 45, WhatsApp: 0530 695 97 67", b = fs.statSync(new URL(`../paylasim/${id}.jpg`, import.meta.url)).size;
    return `<item><title>${kac(baslik)}</title><link>${KOK}${yol}?pin=${id}</link><guid isPermaLink="false">mag-pin-${id}</guid><pubDate>${new Date(Date.UTC(2026, 11, 29, 6, i)).toUTCString()}</pubDate><description>${kac(d)}</description><enclosure url="${g}" length="${b}" type="image/jpeg"/><media:content url="${g}" type="image/jpeg" medium="image" width="1080" height="1350"/></item>`; }).join("\n")}\n</channel></rss>`]));
}
