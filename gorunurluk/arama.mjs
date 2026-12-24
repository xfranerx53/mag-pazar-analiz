/* 🔎 Google'da bizi hangi kelimelerle arıyorlar? Search Console'dan yalnız OKUR, özetini ajan/gorunurluk/arama'ya yazar.
   Yetki: hizmet hesabı Search Console'da magambalaj.com mülküne "Kısıtlı" kullanıcı olarak eklidir. Kayda (log) arama kelimesi yazılmaz. */
import admin from "firebase-admin";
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
  await db.child("aramaHata").remove(); log(`✅ Google arama verisi okundu: ${kel.length} kelime, ${S.length} sayfa, ${firsat.length} fırsat`);
} catch (e) { await db.child("aramaHata").set({ t: Date.now(), m: String(e.message).slice(0, 200) }).catch(() => { }); log("⚠ Google arama verisi okunamadı:", e.st || "", e.message); if (process.argv[2] !== "hazirla") process.exitCode = e.st === 403 ? 0 : 1; }
process.exit(process.exitCode || 0);
