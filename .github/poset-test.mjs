// 🎨 Özel poşet tasarımı — tek firma için deneme. Sonuç görselleri özel depo mag-yonetim/tasarim-test/ klasörüne yazılır.
// Çalıştırma: Actions → "Özel poşet tasarımı" → Run workflow (firma adı / sektör / konum ya da kayıt no).
import fs from "node:fs";
import sharp from "sharp";
import * as P from "./poset-tasarim.mjs";

const env = k => String(process.env[k] || "").trim();
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const API_KEY = (html.match(/apiKey:"([^"]+)"/) || [])[1], DB = (html.match(/databaseURL:"([^"]+)"/) || [])[1];
const log = (...a) => console.log(...a);

async function giris() {
  const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + API_KEY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: env("FB_EMAIL"), password: env("FB_PASSWORD"), returnSecureToken: true }) });
  const j = await r.json(); if (!r.ok) throw new Error("Firebase girişi: " + (j.error && j.error.message)); return j.idToken;
}
const oku = async (p, tok) => { const r = await fetch(DB.replace(/\/$/, "") + "/mag_pazar/" + p + ".json?auth=" + encodeURIComponent(tok)); return r.ok ? r.json() : null; };

async function depoyaYaz(yol, b64, mesaj) {
  const T = env("YONETIM_TOKEN"); if (!T) return log("YONETIM_TOKEN yok, kaydedilmedi:", yol);
  const r = await fetch("https://api.github.com/repos/xfranerx53/mag-yonetim/contents/" + yol, { method: "PUT", headers: { Authorization: "Bearer " + T, "User-Agent": "mag-tasarim", Accept: "application/vnd.github+json" }, body: JSON.stringify({ message: mesaj, content: b64 }) });
  log(r.ok ? "  kaydedildi: " + yol : "  kaydedilemedi " + yol + " " + r.status);
}

const tok = await giris();
const ayar = (await oku("ayar", tok)) || {};
if (env("VARYANT") === "goster") {
  const G = await oku("ajan/gorsel/" + env("KAYIT"), tok); if (!G) { log("görsel yok"); process.exit(1); }
  await depoyaYaz(`tasarim-test/goster-${env("KAYIT")}-${Date.now()}/poset.jpg`, G.poset, "görsel göster"); await depoyaYaz(`tasarim-test/goster-${env("KAYIT")}-${Date.now()}/logo.jpg`, G.logo, "görsel göster");
  log("tamam", G.turAd, G.kontrol && G.kontrol.ok); process.exit(0);
}
let x;
if (env("KAYIT")) { x = await oku("leads/" + env("KAYIT"), tok); if (!x) throw new Error("kayıt yok: " + env("KAYIT")); }
else x = { firma: env("FIRMA"), sektor: env("SEK"), il: env("IL") || "Silivri / İstanbul", konum: env("LAT") ? { lat: +env("LAT"), lon: +env("LON") } : null, web: env("WEB") };
log("Firma:", x.firma, "•", x.sektor, "→ poşet türü:", P.baskiTuru(x.sektor), "• rulo:", P.ruloUygun(x.sektor));

const modeller = await P.resimModelleri(env("GEMINI_KEY")).catch(() => []);
log("Gemini görsel modelleri:", modeller.join(", ") || "YOK", "• Google anahtarı:", ayar.googleKey ? "var (" + String(ayar.googleKey).length + " krk)" : "YOK", "• Cloudflare:", env("CF_TOKEN") ? "var" : "YOK");
log("ayar alanları:", Object.keys(ayar).length, "• google benzeri:", Object.keys(ayar).filter(k => /goog|geo|key/i.test(k)).map(k => k + "=" + (ayar[k] ? String(ayar[k]).slice(0, 4) + "…(" + String(ayar[k]).length + ")" : "boş")).join(", "));
const zaman = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19), kok = `tasarim-test/${zaman}-${P.markaAdi(x.firma).replace(/[^\wçğıöşüÇĞİÖŞÜ]+/g, "_").slice(0, 30)}`;
if (env("VARYANT") === "cfid") {
  const r = await fetch("https://api.cloudflare.com/client/v4/user/tokens/verify", { headers: { Authorization: "Bearer " + env("CF_TOKEN") } });
  const j = await r.json(); log("Cloudflare anahtar kimliği:", j.result && j.result.id, "durum:", j.result && j.result.status, "hesap:", env("CF_ACCOUNT").slice(0, 6) + "…");
  process.exit(0);
}
if (env("VARYANT") === "sablon") {
  const cfo = { cf: { token: env("CF_TOKEN"), acc: env("CF_ACCOUNT") }, sharp, modeller: [], cfModeller: ["@cf/black-forest-labs/flux-2-klein-4b"], gen: 896, yuk: 1120 };
  const isler = [["atlet", "c_atlet_008.jpg", "white plastic T-shirt carrier bag"], ["kulplu", "c_magaza-poset_013.jpg", "white plastic shopping bag with orange soft loop handles"],
    ["kulplu2", "c_magaza-poset_007.jpg", "white plastic shopping bag with soft loop handles"], ["elgecme", "c_magaza-poset_019.jpg", "white plastic shopping bag with a die-cut handle hole"]];
  for (const [ad, f, tarif] of isler) for (const n of [1, 2]) {
    try {
      const g = await P.resimUret(cfo, [P.fotoOku(f)], `the same ${tarif} as in the first image, same shape, handles, lighting, angle and light grey studio background, but with absolutely all printing, logos, text and graphics removed: a completely plain blank bag`);
      await depoyaYaz(`${kok}/bos-${ad}-${n}.jpg`, (await P.kucult(sharp, g, 1120, 90)).data, "boş şablon"); log("✅", ad, n);
    } catch (e) { log("❌", ad, n, e.message.slice(0, 100)); }
  }
  process.exit(0);
}
if (env("VARYANT") === "teshis2") {
  const cfo = { cf: { token: env("CF_TOKEN"), acc: env("CF_ACCOUNT") }, sharp, modeller: [], cfModeller: ["@cf/black-forest-labs/flux-2-klein-4b"], gen: 768, yuk: 768 };
  const tam = (ad, alt, tur, neg) => `Design an original, professional logo for a small Turkish business.\nBusiness name (main word, write EXACTLY like this, keep Turkish letters such as İ with a dot): "${ad}"\nSecondary line under or around the name, EXACTLY: "${alt}"\nBusiness type: ${tur}.\nRequirements: flat vector style suitable for 1–2 colour flexographic printing on plastic bags; one simple, relevant object icon or emblem (for example wheat ears, a loaf of bread, a basket, a leaf${neg ? " — objects only, no people, no faces, no hands" : ""}); strong readable lettering; plain pure white background; square composition with generous margin; ${neg ? "NO other words, numbers, phone numbers, addresses, slogans, watermarks or mock-up — only the logo itself." : "only the logo itself."}`;
  const denemeler = [
    ["tam", tam("ELİT", "UNLU MAMÜLLERİ", "fırın ve unlu mamüller", true)],
    ["ascii", tam("ELIT", "UNLU MAMULLERI", "bakery and pastry shop", true)],
    ["negsiz", tam("ELİT", "UNLU MAMÜLLERİ", "fırın ve unlu mamüller", false)],
    ["sade-tr", "flat vector logo for a bakery: the word \"ELİT\" in bold brown letters, below it \"UNLU MAMÜLLERİ\" in smaller letters, a wheat ear icon, white background"]];
  for (const [ad, m] of denemeler) {
    try { const g = await P.resimUret(cfo, [], m); await depoyaYaz(`${kok}/t2-${ad}.jpg`, (await P.kucult(sharp, g, 600, 80)).data, "teşhis"); log("✅", ad); }
    catch (e) { log("❌", ad, e.message.slice(0, 100)); }
  }
  process.exit(0);
}
if (env("VARYANT") === "teshis") {
  const cfo = { cf: { token: env("CF_TOKEN"), acc: env("CF_ACCOUNT") }, sharp, modeller: [], cfModeller: ["@cf/black-forest-labs/flux-2-klein-4b"], gen: 768, yuk: 768 };
  const at = P.fotoOku("c_atlet_008.jpg");
  const denemeler = [
    ["manzara", [], "a sunset over green hills, photo"],
    ["ikon", [], "flat vector icon of two wheat ears, brown on white background"],
    ["yazi", [], "a simple flat logo with the word BAKERY in brown letters and a small loaf of bread icon, white background"],
    ["yazi-tr", [], "a simple flat logo with the word ELIT in brown letters and a small loaf of bread icon, white background"],
    ["poset-bos", [at], "the same white plastic carrier bag as in the first image, but with all printing removed, plain white bag, studio photo"],
    ["poset-yazi", [at], "the same white plastic carrier bag as in the first image, but replace the printing with the brown word ELIT and a small bread icon, studio photo"]];
  for (const [ad, r, m] of denemeler) {
    try { const g = await P.resimUret(cfo, r, m); await depoyaYaz(`${kok}/teshis-${ad}.jpg`, (await P.kucult(sharp, g, 600, 80)).data, "teşhis"); log("✅", ad); }
    catch (e) { log("❌", ad, e.message.slice(0, 120)); }
  }
  process.exit(0);
}
if (env("VARYANT") === "bilgi") {
  try { const g = await P.googleBilgi(ayar.googleKey, x); log("Google:", JSON.stringify({ ...g, fotolar: g && g.fotolar && g.fotolar.length })); } catch (e) { log("Google hata:", e.message); }
  process.exit(0);
}
const VARYANT = (env("VARYANT") || "9b,4b").split(",").map(v => v.trim()).filter(Boolean);
for (const v of VARYANT) {
  const yol = kok + "/" + v;
  log("\n===== Varyant:", v);
  try {
    const s = await P.tasarla(x, { key: env("GEMINI_KEY"), gkey: ayar.googleKey || "", sharp, gunluk: log, modeller: v === "gemini" ? modeller : [],
      cf: { token: env("CF_TOKEN"), acc: env("CF_ACCOUNT") }, cfModeller: v === "gemini" ? [] : v === "cf" ? undefined : ["@cf/black-forest-labs/flux-2-klein-" + v] });
    const poset = await P.kucult(sharp, s.poset), logo = await P.kucult(sharp, s.logo, 800, 88);
    await depoyaYaz(yol + "/poset.jpg", poset.data, "tasarım denemesi: poşet");
    await depoyaYaz(yol + "/logo.jpg", logo.data, "tasarım denemesi: logo");
    await depoyaYaz(yol + "/rapor.json", Buffer.from(JSON.stringify({ ...s, poset: undefined, logo: undefined }, null, 1)).toString("base64"), "tasarım denemesi: rapor");
    log("✅", v, ":", s.turAd, "• logo", s.logoGercek ? "sitesinden" : "tasarlandı", "• kontrol", s.kontrol && s.kontrol.ok ? "TAMAM" : "UYARI");
  } catch (e) {
    log("❌", v, ":", e.message);
    await depoyaYaz(yol + "/hata.json", Buffer.from(JSON.stringify({ hata: e.message, rapor: e.rapor || null }, null, 1)).toString("base64"), "tasarım denemesi: hata");
    process.exitCode = 1;
  }
}
