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
/* Günlük pinler (29.12.2026): 30.12.2026'dan başlayarak her gün 09:00'da akışa bir yeni pin düşer; worker tarihi gelmeyeni göstermez.
   Önce gönderi görselleri (g), sonra film kapakları (k, adı "v-<id>"). Kaynak: paylasim/liste.json + video.json içindeki "aile"li içerik. */
const AILE = { rulo: "rulo-poset", magaza: "baskili-poset", atlet: "baskili-poset", vakum: "gida-ambalaji", gidastreci: "gida-ambalaji", strec: "strec-endustriyel", endustriyel: "strec-endustriyel", bantli: "strec-endustriyel", torba: "strec-endustriyel", kurumsal: "uretim", ingilizce: "uretim" }, GUNBAS = Date.UTC(2026, 11, 30, 6);
const J = f => JSON.parse(fs.readFileSync(new URL("../paylasim/" + f, import.meta.url), "utf8"));
const karistir = L => { const K = {}; for (const x of L) (K[x.aile] ||= []).push(x); const k = Object.values(K).sort((a, b) => b.length - a.length), o = []; for (let i = 0; k.some(x => x[i]); i++) for (const x of k) if (x[i]) o.push(x[i]); return o; };
const yol = m => { const u = (m.match(/magambalaj\.com(\/[a-z0-9/-]*)?\s*$/) || [])[1] || "/"; return u.endsWith("/") ? u : u + "/"; };
export const GUNLUK = [...karistir(J("liste.json").filter(x => x.aile)).map(x => ({ ...x, gid: x.id, dosya: x.id + ".jpg", en: 1080, boy: 1350 })), ...karistir(J("video.json").filter(x => x.aile)).map(x => ({ ...x, gid: "v-" + x.id, dosya: `video/${x.id}-kapak.jpg`, en: 1080, boy: 1920 }))].map((x, i) => ({ ...x, t: GUNBAS + i * 864e5, pano: AILE[x.aile] || "uretim" }));
/* izinli görseller: ad → paylasim altındaki dosya */
export const PINDOSYA = Object.fromEntries([...PINLER.map(id => [id, id + ".jpg"]), ...GUNLUK.map(x => [x.gid, x.dosya])]);
const kac = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function pinAkislari(KOK) {
  const M = Object.fromEntries(J("liste.json").map(x => [x.id, x])), NUM = " Siz isteyin, biz üretelim. Telefon: 0212 652 66 45, WhatsApp: 0530 695 97 67", NUMEN = " You ask, we produce. Phone: +90 212 652 66 45, WhatsApp: +90 530 695 97 67";
  const oge = ({ gid, baslik, m, adres, t, dosya, en, boy, ing }) => { if (/numune/i.test(m)) throw new Error("numune sözü: " + gid); const g = `${KOK}/rehber/pin/${gid}.jpg`, b = fs.statSync(new URL("../paylasim/" + dosya, import.meta.url)).size;
    return [t, `<item><title>${kac(baslik)}</title><link>${KOK}${adres}?pin=${gid}</link><guid isPermaLink="false">mag-pin-${gid}</guid><pubDate>${new Date(t).toUTCString()}</pubDate><description>${kac(m.split("\n")[0].trim() + (ing ? NUMEN : NUM))}</description><enclosure url="${g}" length="${b}" type="image/jpeg"/><media:content url="${g}" type="image/jpeg" medium="image" width="${en}" height="${boy}"/></item>`]; };
  return Object.fromEntries(Object.entries(PANOLAR).map(([k, [ad, l]]) => { const O = [
    ...l.map(([id, baslik, y], i) => { const o = M[id]; if (!o) throw new Error("pin metni yok: " + id); return oge({ gid: id, baslik, m: o.m, adres: y, t: Date.UTC(2026, 11, 29, 6, i), dosya: id + ".jpg", en: 1080, boy: 1350 }); }),
    ...GUNLUK.filter(x => x.pano === k).map(x => oge({ gid: x.gid, baslik: x.ad, m: x.m, adres: yol(x.m), t: x.t, dosya: x.dosya, en: x.en, boy: x.boy, ing: x.aile === "ingilizce" }))];
    return [k, { b: `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${kac(ad)}</title><link>${KOK}/urunler/</link><description>${kac(ad)} | Mag Ambalaj, Silivri</description><language>tr</language><atom:link href="${KOK}/rehber/pin/${k}.xml" rel="self" type="application/rss+xml"/>\n`, o: O }]; }));
}
/* worker'da çalışır: günü gelen öğeler, yeniden eskiye */
export const akis = (P, an) => P.b + P.o.filter(x => x[0] <= an).sort((a, b) => b[0] - a[0]).slice(0, 60).map(x => x[1]).join("\n") + "\n</channel></rss>";
