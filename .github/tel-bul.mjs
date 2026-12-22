// 📞 Telefon bulucu — telefonu olmayan aday kayıtlarını Google Haritalar'da (Places API, ücretsiz aylık kota) arar,
// eşleşen işletmenin telefonunu, web sitesini, Haritalar bağlantısını ve puanını kayda yazar.
// Kalıcı kapanmış işletmeler "İlgilenmiyor" yapılmaz, yalnız notlanır (kapandi:true). Depo herkese açık: log'a yalnız sayı yazılır.
import fs from "node:fs";
import * as P from "./poset-tasarim.mjs";
const env = k => String(process.env[k] || "").trim();
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const API_KEY = (html.match(/apiKey:"([^"]+)"/) || [])[1], DB = (html.match(/databaseURL:"([^"]+)"/) || [])[1].replace(/\/$/, "");
const r0 = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + API_KEY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: env("FB_EMAIL"), password: env("FB_PASSWORD"), returnSecureToken: true }) });
const j0 = await r0.json(); if (!r0.ok) throw new Error("Firebase girişi: " + (j0.error && j0.error.message));
const tok = j0.idToken, U = p => DB + "/mag_pazar/" + p + ".json?auth=" + encodeURIComponent(tok);
const ayar = await (await fetch(U("ayar"))).json() || {};
if (!ayar.googleKey) { console.log("Google anahtarı yok; ayar alanı:", Object.keys(ayar).length, ayar.error ? "okuma izni yok" : ""); process.exit(1); }
const leads = await (await fetch(U("leads"))).json() || {};
const SINIR = +env("SINIR") || 60, DURUM = new Set(["Yeni", "İletişim kuruldu", "İlgileniyor"]);
const liste = Object.entries(leads).filter(([, x]) => x && DURUM.has(x.durum) && !x.telefon && !x.telDenendi && x.konum).slice(0, SINIR);
const say = { aranan: 0, tel: 0, web: 0, kapali: 0, yok: 0, hata: 0 };
for (const [id, x] of liste) {
  say.aranan++;
  const yama = { telDenendi: Date.now() };
  try {
    const g = await P.googleBilgi(ayar.googleKey, x, { foto: 0 });
    if (!g || g.bulunamadi) say.yok++;
    else {
      if (g.tel) { yama.telefon = P.telBicim(g.tel); say.tel++; }
      if (g.web && !x.web) { yama.web = g.web; say.web++; }
      if (g.harita) yama.gUrl = g.harita;
      if (g.puan) { yama.gPuan = g.puan; yama.gYorum = g.yorum; }
      if (g.adres && !x.adres) yama.adres = g.adres;
      if (g.acik === "CLOSED_PERMANENTLY") { yama.kapandi = true; say.kapali++; }
    }
  } catch (e) { say.hata++; console.log("hata:", String(e.message).slice(0, 120)); if (/quota|429|PERMISSION|API key/i.test(e.message)) break; }
  await fetch(U("leads/" + id), { method: "PATCH", body: JSON.stringify(yama) });
  await new Promise(r => setTimeout(r, 400));
}
console.log("Sonuç:", JSON.stringify(say));
await fetch(U("ajan/telBul"), { method: "PUT", body: JSON.stringify({ t: Date.now(), ...say }) });
