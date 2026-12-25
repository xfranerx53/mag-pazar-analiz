/* 🔎 Google'da bizi hangi kelimelerle arıyorlar? Search Console'dan yalnız OKUR, özetini ajan/gorunurluk/arama'ya yazar.
   Yetki: hizmet hesabı Search Console'da magambalaj.com mülküne "Kısıtlı" kullanıcı olarak eklidir. Kayda (log) arama kelimesi yazılmaz. */
import admin from "firebase-admin";
import { EK, URUN } from "./urunler.mjs";
const sa = JSON.parse(process.env.SA), MULK = "sc-domain:magambalaj.com", KOK = "https://magambalaj.com", log = (...a) => console.log(...a);
admin.initializeApp({ credential: admin.credential.cert(sa), databaseURL: process.env.DB_URL });
const db = admin.database().ref("mag_pazar/ajan/gorunurluk");
const jeton = async kapsam => { // hizmet hesabıyla belirli kapsamda jeton
  const { createSign } = await import("node:crypto"), b = o => Buffer.from(JSON.stringify(o)).toString("base64url"), t = Math.floor(Date.now() / 1000);
  const g = b({ alg: "RS256", typ: "JWT" }) + "." + b({ iss: sa.client_email, scope: kapsam, aud: "https://oauth2.googleapis.com/token", iat: t, exp: t + 3600 }), s = createSign("RSA-SHA256"); s.update(g);
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: "grant_type=" + encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") + "&assertion=" + g + "." + s.sign(sa.private_key, "base64url") });
  const j = await r.json(); if (!j.access_token) throw new Error("jeton: " + (j.error_description || j.error)); return j.access_token;
};
const gun = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
if (process.argv[2] === "hazirla") {
  await db.child("hesap").set(sa.client_email);
  try { const t = await jeton("https://www.googleapis.com/auth/cloud-platform"), r = await fetch(`https://serviceusage.googleapis.com/v1/projects/${sa.project_id}/services/searchconsole.googleapis.com:enable`, { method: "POST", headers: { Authorization: "Bearer " + t, "content-type": "application/json" }, body: "{}" }), j = await r.json(); log(r.ok ? "✅ Search Console bağlantısı açık" : "⚠ bağlantı buradan açılamadı: " + r.status + " " + ((j.error || {}).status || "")); } catch (e) { log("⚠", e.message); }
}
try {
  const T = await jeton("https://www.googleapis.com/auth/webmasters.readonly"), H = { Authorization: "Bearer " + T, "content-type": "application/json" };
  const sor = async (bas, son, boyut, n = 50) => { const r = await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(MULK)}/searchAnalytics/query`, { method: "POST", headers: H, body: JSON.stringify({ startDate: bas, endDate: son, dimensions: boyut, rowLimit: n, dataState: "all" }) }), j = await r.json(); if (!r.ok) throw Object.assign(new Error((j.error || {}).status || r.status), { st: r.status }); return j.rows || []; };
  const sade = x => ({ k: String(x.keys[0]).replace(KOK, "").slice(0, 120), t: x.clicks, g: x.impressions, s: Math.round(x.position * 10) / 10 }), top = R => R.reduce((a, x) => ({ t: a.t + x.clicks, g: a.g + x.impressions }), { t: 0, g: 0 });
  const [b, o, K, S, U] = await Promise.all([sor(gun(28), gun(0), []), sor(gun(57), gun(29), []), sor(gun(28), gun(0), ["query"], 200), sor(gun(28), gun(0), ["page"], 60), sor(gun(28), gun(0), ["country"], 8)]);
  const kel = K.map(sade), marka = /mag\s?amb|magamb|mağ|magpack/i;
  /* fırsat: marka dışı, çok görünüp az tıklanan ya da ilk sayfanın altında kalan aramalar */
  const firsat = kel.filter(x => !marka.test(x.k) && x.g >= 3 && (x.t === 0 || x.s > 8)).sort((x, y) => y.g - x.g).slice(0, 15);
  await db.child("arama").set({ t: Date.now(), bas: gun(28), son: gun(0), top: top(b), once: top(o), kelime: kel.sort((x, y) => y.t - x.t || y.g - x.g).slice(0, 40), firsat, sayfa: S.map(sade).sort((x, y) => y.g - x.g).slice(0, 25), ulke: U.map(sade), yeni: kel.filter(x => !marka.test(x.k)).length });
  /* 🏷 ürün adlarında sıramız: her ürün için, adı geçen aramalardaki ortalama yerimiz (son 7 gün) + gün gün geçmiş */
  const kok = s => s.toLocaleLowerCase("tr").replace(/ş/g, "s").replace(/ı/g, "i").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ö/g, "o").replace(/ü/g, "u").replace(/â/g, "a").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  const KEL = { "rulo-poset": /rulo.*poset|manav.*poset|poset.*rulo/, "atlet-poset": /atlet.*(poset|torba)|^(?!.*rulo).*market poset/, "magaza-poseti": /magaza.*poset|butik.*poset/, torba: /(ambalaj|paket).*torba|^torba/, "bantli-poset": /bantli|yapiskanli.*poset/, "strec-film": /strec film/, "endustriyel-poset": /endustriyel/, "vakum-poset": /vakum/, "poset-imalati": /poset.*(imalat|uretic|uretim|fabrika|firma)|(imalat|uretic).*poset|silivri.*(poset|ambalaj)|(poset|ambalaj).*silivri/, "baskili-poset": /(baskili|logolu).*poset|poset.*baski/, "hisir-poset": /hisir/, "ekmek-poseti": /(ekmek|firin).*poset/, "siyah-poset": /siyah.*(poset|torba)/, "kulplu-poset": /kulplu.*poset/, "el-gecmeli-poset": /el gecme/, "takviyeli-poset": /takviyeli.*poset/, "palet-streci": /palet.*strec|strec.*palet|el strec|jumbo strec/, "gida-streci": /gida.*strec/, "bakliyat-poseti": /bakliyat/, "kasa-torbasi": /(kasa|koli).*(torba|poset|astar)/, "bardak-poseti": /bardak.*(poset|torba)/, "jelatin-poset": /jelatin|opp poset/, "plast-kagit": /plast.*kagi/, "agir-hizmet-torbasi": /agir hizmet|kalin.*(torba|naylon)|sanayi.*torba/, "koruklu-poset": /koruklu/, "durum-poseti": /durum|cig kofte.*poset/, "lavas-poseti": /lavas|yufka/, "cop-torbasi": /cop (torba|poset)/, "naylon-torba": /naylon.*(torba|poset)/, "tek-kullanimlik-onluk": /onluk/ };
  const AD = Object.fromEntries([...Object.entries(EK).map(([y, x]) => [y, x.ad]), ...URUN.map(u => [u.yol, u.ad])]), eksikAd = Object.keys(AD).filter(y => !KEL[y]); if (eksikAd.length) log("⚠ arama sözcüğü tanımsız ürün:", eksikAd.join(", "));
  const topla = (R, re) => { const L = R.filter(x => re.test(kok(x.keys[0]))), g = L.reduce((a, x) => a + x.impressions, 0); if (!g) return null; const en = [...L].sort((a, b) => b.impressions - a.impressions)[0]; return { g, t: L.reduce((a, x) => a + x.clicks, 0), s: Math.round(L.reduce((a, x) => a + x.position * x.impressions, 0) / g * 10) / 10, k: String(en.keys[0]).slice(0, 60) }; };
  const [K7, K28] = await Promise.all([sor(gun(7), gun(0), ["query"], 2000), sor(gun(28), gun(0), ["query"], 2000)]), u7 = {}, u28 = {};
  for (const y of Object.keys(AD)) { const a = topla(K7, KEL[y]), b = topla(K28, KEL[y]); if (a) u7[y] = a; if (b) u28[y] = b; }
  const once_ = (await db.child("sira/gec").once("value")).val() || {}, gec = Object.fromEntries(Object.entries({ ...once_, [gun(0)]: Object.fromEntries(Object.entries(u7).map(([y, x]) => [y, x.s])) }).sort().slice(-120));
  /* Google'a giren ürün ve rehber sayfaları */
  let dizin = null; try {
    const sm = await (await fetch(KOK + "/sitemap-rehber.xml")).text(), L = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]), D = {}; let var_ = 0, hata = 0;
    const kuyruk = [...L]; let dur = false; const isle = async () => { while (kuyruk.length && !dur) { const u = kuyruk.shift(), r = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", { method: "POST", headers: H, body: JSON.stringify({ inspectionUrl: u, siteUrl: MULK, languageCode: "tr" }) }), j = await r.json(); if (!r.ok) { hata = r.status; if (r.status === 403 || r.status === 429) dur = true; continue; } const x = ((j.inspectionResult || {}).indexStatusResult) || {}, ok = x.verdict === "PASS"; if (ok) var_++; else D[u.replace(KOK, "").replace(/[.#$/[\]]/g, "_")] = String(x.coverageState || x.verdict || "?").slice(0, 80); } }; await Promise.all(Array.from({ length: 6 }, isle));
    if (hata) log("⚠ dizin durumu okunamadı:", hata); if (!hata || var_ + Object.keys(D).length > 0) dizin = { n: L.length, var: var_, yok: D }; } catch (e) { log("⚠ dizin durumu:", e.message); }
  await db.child("sira").set({ t: Date.now(), ad: AD, u7, u28, gec, ...(dizin ? { dizin } : {}) }); log(`✅ Ürün adları: ${Object.keys(u28).length}/${Object.keys(AD).length} üründe Google'da çıkıyoruz, ilk sayfada ${Object.values(u28).filter(x => x.s <= 10 && x.g >= 5).length}` + (dizin ? `; Google'a giren sayfa ${dizin.var}/${dizin.n}` : ""));
  await db.child("aramaHata").remove(); log(`✅ Google arama verisi okundu: ${kel.length} kelime, ${S.length} sayfa, ${firsat.length} fırsat`);
} catch (e) { await db.child("aramaHata").set({ t: Date.now(), m: String(e.message).slice(0, 200) }).catch(() => { }); log("⚠ Google arama verisi okunamadı:", e.st || "", e.message); if (process.argv[2] !== "hazirla") process.exitCode = e.st === 403 ? 0 : 1; }
process.exit(process.exitCode || 0);
