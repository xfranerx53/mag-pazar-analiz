// 🎨 MAG Pazar — müşteriye özel poşet tasarımı
// Akış: firma bilgisini topla (kayıt + Google Haritalar + web sitesi) → logosunu bul, yoksa yapay zekâyla tasarla
//       → sektörüne uygun poşet türünü seç (atlet / kulplu / takviyeli el geçme) → kendi ürün fotoğrafımızı örnek alıp
//       logoyu poşete bas → yapay zekâ ile yazım ve görüntü kontrolü (bozuk harf varsa yeniden üret).
// Rulo poşete özel baskı yapılmıyor: rulo kullanan işletmelere kendi markamız magpack'in fotoğrafları eklenir.
// Hepsi ücretsiz katmanda çalışır (Gemini anahtarı, Google Haritalar ücretsiz kotası, GitHub Actions).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const FOTO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "posetler");
const GA = "https://generativelanguage.googleapis.com/v1beta/";
const REF = "https://xfranerx53.github.io/"; // Google anahtarı web sitesine kısıtlıysa bu adresten geliyormuş gibi istek atılır

/* ---------- poşet türleri ve sektör eşleşmesi ---------- */
export const TUR = {
  atlet: { ad: "Atlet poşet", sablon: ["c_atlet_008.jpg", "c_atlet_002.jpg"],
    tarif: "white HDPE T-shirt (vest-style) carrier bag with two strap handles, the classic bakery / market / butcher bag" },
  kulplu: { ad: "Kulplu mağaza poşeti", sablon: ["c_magaza-poset_007.jpg", "c_magaza-poset_013.jpg", "c_magaza-poset_003.jpg"],
    tarif: "LDPE boutique shopping bag with soft loop handles welded on top" },
  elgecme: { ad: "Takviyeli el geçme poşet", sablon: ["c_magaza-poset_019.jpg", "c_magaza-poset_023.jpg"],
    tarif: "LDPE shopping bag with a reinforced die-cut (punched) handle at the top" }
};
const SEK_TUR = {
  market: "atlet", manav: "atlet", kasap: "atlet", balik: "atlet", firin: "atlet", pastane: "atlet", kuruyemis: "atlet", sarkuteri: "atlet",
  aktar: "atlet", bufe: "atlet", durum: "atlet", pide: "atlet", restoran: "atlet", kafe: "atlet", dondurma: "atlet", icecek: "atlet", pazar: "atlet",
  giyim: "kulplu", ayakkabi: "kulplu", kozmetik: "kulplu", hediye: "kulplu", mobilya: "kulplu", cicek: "kulplu", pet: "kulplu", spor: "kulplu",
  avm: "kulplu", kuafor: "kulplu", zuccaciye: "kulplu",
  elektronik: "elgecme", kuyumcu: "elgecme", kirtasiye: "elgecme", oto: "elgecme", hirdavat: "elgecme", matbaa: "elgecme"
};
const RULO_SEK = new Set(["market", "manav", "kasap", "balik", "firin", "kuruyemis", "sarkuteri", "aktar", "pazar", "bufe", "icecek", "toptan"]);
const SEK_ACIK = { market: "market / süpermarket", manav: "manav", kasap: "kasap", balik: "balıkçı", firin: "fırın ve unlu mamüller", pastane: "pastane",
  kuruyemis: "kuruyemişçi", sarkuteri: "şarküteri", aktar: "aktar / baharatçı", bufe: "büfe", durum: "dürüm / kebap", pide: "pide / pizza", restoran: "restoran",
  kafe: "kafe", dondurma: "dondurmacı", icecek: "su ve içecek bayii", pazar: "hal / pazar", giyim: "giyim butiği", ayakkabi: "ayakkabı ve çanta",
  kozmetik: "kozmetik / parfümeri", hediye: "hediyelik / oyuncak", mobilya: "ev tekstili / mobilya", cicek: "çiçekçi", pet: "pet shop", spor: "spor mağazası",
  avm: "mağaza", kuafor: "kuaför / güzellik", zuccaciye: "züccaciye", elektronik: "elektronik / telefoncu", kuyumcu: "kuyumcu", kirtasiye: "kırtasiye / kitapçı",
  oto: "oto yedek parça", hirdavat: "hırdavat / nalbur", matbaa: "matbaa / reklam" };
const SEK_EN = { market: "grocery store", manav: "greengrocer", kasap: "butcher shop", balik: "fish shop", firin: "bakery", pastane: "patisserie", kuruyemis: "nuts and dried fruit shop",
  sarkuteri: "delicatessen", aktar: "spice shop", bufe: "kiosk", durum: "kebab and wrap restaurant", pide: "pide and pizza restaurant", restoran: "restaurant", kafe: "cafe",
  dondurma: "ice cream shop", icecek: "water and drinks dealer", pazar: "market stall", giyim: "clothing boutique", ayakkabi: "shoe and bag store", kozmetik: "cosmetics and perfume store",
  hediye: "gift and toy shop", mobilya: "home textile store", cicek: "flower shop", pet: "pet shop", spor: "sports store", avm: "store", kuafor: "hair and beauty salon",
  zuccaciye: "houseware store", elektronik: "phone and electronics store", kuyumcu: "jewellery store", kirtasiye: "stationery and book store", oto: "auto parts store",
  hirdavat: "hardware store", matbaa: "print shop" };
// Programdaki sektör adından (ör. "Fırın / Ekmek") anahtara
const AD_KEY = [[/market/i, "market"], [/manav/i, "manav"], [/kasap/i, "kasap"], [/bal[ıi]k/i, "balik"], [/f[ıi]r[ıi]n|ekmek/i, "firin"], [/pastane|tatl/i, "pastane"],
  [/kuruyemi/i, "kuruyemis"], [/şark|sark|peynir/i, "sarkuteri"], [/aktar|baharat/i, "aktar"], [/büfe|bufe|tekel/i, "bufe"], [/dürüm|durum|kebap|çiğköfte/i, "durum"],
  [/pide|lahmacun|pizza/i, "pide"], [/restoran|lokanta/i, "restoran"], [/kafe|kahveci/i, "kafe"], [/dondurma/i, "dondurma"], [/içecek|icecek|su /i, "icecek"],
  [/giyim|butik/i, "giyim"], [/ayakkab/i, "ayakkabi"], [/kozmetik|parf/i, "kozmetik"], [/hediye|oyuncak/i, "hediye"], [/mobilya|tekstil/i, "mobilya"],
  [/çiçek|cicek/i, "cicek"], [/pet/i, "pet"], [/spor/i, "spor"], [/avm/i, "avm"], [/kuaf|güzellik/i, "kuafor"], [/züccaciye|zuccaciye/i, "zuccaciye"],
  [/elektronik|telefon/i, "elektronik"], [/kuyumcu|saat/i, "kuyumcu"], [/kırtasiye|kirtasiye|kitap/i, "kirtasiye"], [/oto|yedek/i, "oto"],
  [/hırdavat|hirdavat|nalbur/i, "hirdavat"], [/matbaa/i, "matbaa"], [/pazar|hal\b/i, "pazar"], [/toptan/i, "toptan"]];
export const sekKey = s => { s = String(s || ""); if (SEK_TUR[s] || RULO_SEK.has(s)) return s; for (const [r, k] of AD_KEY) if (r.test(s)) return k; return ""; };
export const baskiTuru = s => SEK_TUR[sekKey(s)] || null;
export const ruloUygun = s => RULO_SEK.has(sekKey(s));
export const ruloFotolari = () => ["mp_orta.jpg", "mp_eko_orta.jpg"];
export const fotoOku = ad => ({ mime: "image/jpeg", data: fs.readFileSync(path.join(FOTO_DIR, ad)).toString("base64") });

/* ---------- yardımcılar ---------- */
const bekle = ms => new Promise(r => setTimeout(r, ms));
async function getir(url, o = {}, sure = 20000) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), sure);
  try { return await fetch(url, { ...o, signal: ac.signal, redirect: "follow" }); } finally { clearTimeout(t); }
}
const normal = s => String(s || "").toLocaleLowerCase("tr").normalize("NFC").replace(/[^a-zçğıöşü0-9]/g, "");
const kelimeler = s => String(s || "").toLocaleLowerCase("tr").split(/[^a-zçğıöşü0-9]+/).filter(w => w.length > 2);
// "ELİT UNLU MAMÜLLERİ GIDA SAN. TİC. LTD. ŞTİ." → "Elit Unlu Mamülleri"
const HUKUKI = new Set(["san", "sanayi", "tic", "ticaret", "ltd", "limited", "şti", "şirketi", "aş", "anonim", "paz", "pazarlama", "ith", "ithalat", "ihr", "ihracat", "ins", "inş"]);
export function markaAdi(ad) {
  const t = String(ad || "").replace(/\s+/g, " ").trim().split(" "), n = w => w.toLocaleLowerCase("tr").replace(/[.,]/g, "");
  let i = t.findIndex((w, k) => HUKUKI.has(n(w)) && k > 0);           // ilk hukuki ekten sonrası atılır ("X Gıda San. Tic. Ltd. Şti.")
  let o = i > 0 ? t.slice(0, i) : t;
  while (o.length > 1 && /^(gıda|ve|&|-)$/i.test(n(o[o.length - 1]))) o = o.slice(0, -1); // sondaki "Gıda", "ve" atılır
  return o.join(" ").replace(/[\s.,-]+$/, "").trim();
}
function mesafeM(a, b) {
  const R = 6371e3, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h));
}
const konumOf = x => { const k = x && x.konum; if (!k) return null; const lat = +(k.lat ?? k[0]), lng = +(k.lon ?? k.lng ?? k[1]); return isFinite(lat) && isFinite(lng) ? { lat, lng } : null; };

/* ---------- 1) Google Haritalar'dan firma bilgisi + vitrin fotoğrafı (Places API New; ücretsiz aylık kota) ---------- */
export async function googleBilgi(gkey, x, { foto = 2 } = {}) {
  if (!gkey) return null;
  const k = konumOf(x), body = { textQuery: [x.firma, x.il && String(x.il).split("/")[0]].filter(Boolean).join(" "), languageCode: "tr", regionCode: "TR", maxResultCount: 5 };
  if (k) body.locationBias = { circle: { center: { latitude: k.lat, longitude: k.lng }, radius: 800 } };
  const H = { "Content-Type": "application/json", "X-Goog-Api-Key": gkey, Referer: REF,
    "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.shortFormattedAddress,places.nationalPhoneNumber,places.internationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.primaryTypeDisplayName,places.rating,places.userRatingCount,places.photos,places.location,places.businessStatus" };
  const r = await getir("https://places.googleapis.com/v1/places:searchText", { method: "POST", headers: H, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Google Haritalar: " + ((j.error && j.error.message) || r.status));
  const ad = kelimeler(markaAdi(x.firma));
  const puan = p => { const n = kelimeler(p.displayName && p.displayName.text); const ortak = ad.filter(w => n.includes(w)).length / Math.max(1, ad.length);
    const m = k && p.location ? mesafeM(k, { lat: p.location.latitude, lng: p.location.longitude }) : 0; return { p, ortak, m }; };
  const aday = (j.places || []).map(puan).filter(o => o.ortak >= 0.5 && (!k || o.m < 600)).sort((a, b) => b.ortak - a.ortak || a.m - b.m)[0];
  if (!aday) return { bulunamadi: true };
  const p = aday.p, sonuc = { ad: p.displayName && p.displayName.text, adres: p.formattedAddress || "", kisaAdres: p.shortFormattedAddress || "",
    tel: p.nationalPhoneNumber || "", telInt: p.internationalPhoneNumber || "", web: p.websiteUri || "", harita: p.googleMapsUri || "",
    tur: p.primaryTypeDisplayName && p.primaryTypeDisplayName.text || "", puan: p.rating || null, yorum: p.userRatingCount || 0,
    acik: p.businessStatus || "", mesafe: Math.round(aday.m), fotolar: [] };
  for (const f of (p.photos || []).slice(0, foto)) {
    try {
      const fr = await getir(`https://places.googleapis.com/v1/${f.name}/media?maxWidthPx=900&key=${encodeURIComponent(gkey)}`, { headers: { Referer: REF } });
      if (fr.ok && /image/.test(fr.headers.get("content-type") || "")) sonuc.fotolar.push({ mime: fr.headers.get("content-type").split(";")[0], data: Buffer.from(await fr.arrayBuffer()).toString("base64") });
    } catch (e) { }
  }
  return sonuc;
}

/* ---------- 1b) Google anahtarı yoksa: Gemini + Google Arama (ücretsiz kota) ile web araştırması, Geoapify ile adres ---------- */
export async function webArastir(key, x) {
  if (!key) return null;
  const soru = `"${x.firma}" adlı işletmeyi araştır (${x.sektor || ""}, ${x.il || "Silivri / İstanbul"}). ` +
    `Resmî web sitesi, Instagram ve Facebook sayfası, telefon, açık adres, kısa açıklama (ne satıyor, öne çıkan ürünleri), tabelasının/logosunun renkleri ve tarzı. ` +
    `Yalnızca bu işletmeye ait olduğundan emin olduğun bilgileri yaz; emin değilsen boş bırak, uydurma. ` +
    `SADECE JSON: {"web":"","instagram":"","facebook":"","tel":"","adres":"","aciklama":"","renkler":"","eminlik":"yuksek|orta|dusuk"}`;
  let son = null;
  for (const m of (await metinModelleri(key)).slice(0, 2)) {
    try {
      const j = await gPost(key, m, { contents: [{ role: "user", parts: [{ text: soru }] }], tools: [{ google_search: {} }], generationConfig: { temperature: 0 } }, 45000);
      const c = j.candidates && j.candidates[0], t = c && c.content && c.content.parts ? c.content.parts.map(p => p.text || "").join("") : "";
      const js = (t.match(/\{[\s\S]*\}/) || [])[0]; if (!js) { son = new Error(m + ": JSON yok"); continue; }
      const o = JSON.parse(js), gm = c.groundingMetadata || {};
      o.kaynaklar = (gm.groundingChunks || []).map(g => g.web && (g.web.title || g.web.uri)).filter(Boolean).slice(0, 6);
      for (const k of ["web", "instagram", "facebook", "tel", "adres", "aciklama", "renkler"]) o[k] = String(o[k] || "").trim();
      if (o.web && !/^https?:\/\//i.test(o.web)) o.web = "https://" + o.web;
      if (/instagram|facebook/i.test(o.web)) o.web = ""; // sosyal medya web sitesi sayılmaz
      return o;
    } catch (e) { if (e.name === "AbortError") OLU.add(m); son = new Error(m + ": " + String(e.name === "AbortError" ? "zaman aşımı" : e.message).slice(0, 120)); if (e.st === 429) break; } // Google Arama kotası modelden ayrı: modeli ölü sayma
  }
  if (son) throw son;
  return null;
}
export async function geoAdres(geoKey, x) {
  const k = konumOf(x); if (!geoKey || !k) return "";
  try {
    const r = await getir(`https://api.geoapify.com/v1/geocode/reverse?lat=${k.lat}&lon=${k.lng}&lang=tr&apiKey=${encodeURIComponent(geoKey)}`);
    const j = await r.json(); const p = j.features && j.features[0] && j.features[0].properties; return p ? (p.formatted || "") : "";
  } catch (e) { return ""; }
}

/* ---------- 2) Web sitesinden logo ---------- */
export async function siteLogo(web, sharp) {
  if (!web) return null;
  const url = /^https?:/i.test(web) ? web : "https://" + web;
  let html = "";
  try { const r = await getir(url, { headers: { "User-Agent": "Mozilla/5.0 (MAG Ambalaj)" } }, 15000); if (!r.ok) return null; html = (await r.text()).slice(0, 400000); } catch (e) { return null; }
  const at = (tag, a) => { const m = tag.match(new RegExp(a + "\\s*=\\s*[\"']([^\"']+)[\"']", "i")); return m ? m[1] : ""; };
  const aday = [];
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) { const t = m[0]; if (/logo/i.test(t)) aday.push(at(t, "src") || at(t, "data-src")); }
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) { const t = m[0]; if (/apple-touch-icon|icon/i.test(at(t, "rel")) && /(1[5-9]\d|[2-9]\d\d)x/.test(at(t, "sizes") || "") || /apple-touch-icon/i.test(t)) aday.push(at(t, "href")); }
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) { const t = m[0]; if (/og:logo|og:image/i.test(at(t, "property") || at(t, "name"))) aday.push(at(t, "content")); }
  for (const a of aday.filter(Boolean)) {
    try {
      const u = new URL(a, url).href, r = await getir(u, { headers: { "User-Agent": "Mozilla/5.0" } }, 12000);
      const ct = (r.headers.get("content-type") || "").split(";")[0]; if (!r.ok || !/image/.test(ct)) continue;
      let b = Buffer.from(await r.arrayBuffer()); if (b.length < 1500) continue;
      if (sharp) { const im = sharp(b, { density: 300 }); const md = await im.metadata(); if ((md.width || 0) < 96) continue; b = await im.resize({ width: 800, withoutEnlargement: false, fit: "inside" }).png().toBuffer(); return { mime: "image/png", data: b.toString("base64"), kaynak: u }; }
      return { mime: ct, data: b.toString("base64"), kaynak: u };
    } catch (e) { }
  }
  return null;
}

/* ---------- 3) Gemini: görsel üretimi ve kontrol ---------- */
async function gPost(key, model, body, sure = 120000) {
  for (let d = 0; ; d++) {
    const r = await getir(`${GA}models/${model}:generateContent?key=${encodeURIComponent(key)}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }, sure);
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    const m = ((j.error && j.error.message) || "HTTP " + r.status).slice(0, 300);
    if ((r.status === 503 || r.status === 500) && d < 1) { await bekle(5000); continue; }
    throw Object.assign(new Error(m), { st: r.status });
  }
}
export async function resimModelleri(key) {
  const r = await getir(`${GA}models?pageSize=200&key=${encodeURIComponent(key)}`); const j = await r.json().catch(() => ({}));
  const l = (j.models || []).filter(m => /image/i.test(m.name) && !/imagen/i.test(m.name) && (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace(/^models\//, ""));
  const sira = m => (/flash/.test(m) ? 0 : 1) + (/preview|exp/.test(m) ? 0.5 : 0); // ücretsiz kotası daha geniş olan flash önce
  return l.sort((a, b) => sira(a) - sira(b));
}
function resimCikar(j) {
  for (const c of j.candidates || []) for (const p of (c.content && c.content.parts) || []) { const d = p.inlineData || p.inline_data; if (d && d.data) return { mime: d.mimeType || d.mime_type || "image/png", data: d.data }; }
  return null;
}
const parca = img => ({ inlineData: { mimeType: img.mime, data: img.data } });
// Görsel üretici sırası: Gemini (anahtarda görsel kotası varsa) → Cloudflare Workers AI FLUX.2 [klein] 9B → 4B (günlük ücretsiz kota)
export const CF_MODELLER = ["@cf/black-forest-labs/flux-2-klein-4b", "@cf/black-forest-labs/flux-2-klein-9b"]; // 9B daha pahalı ve filtreye sık takılıyor: yedek
const KOTA = new Set(); // bu çalışmada kotası dolan sağlayıcılar
async function cfResim(o, model, resimler, metin) {
  const fd = new FormData();
  fd.append("prompt", metin); fd.append("width", String(o.gen || 1024)); fd.append("height", String(o.yuk || 1024));
  fd.append("seed", String(o.seed || Math.floor(Math.random() * 2e9)));
  for (let i = 0; i < resimler.length && i < 4; i++) {
    const b = await o.sharp(Buffer.from(resimler[i].data, "base64")).flatten({ background: "#ffffff" }).resize({ width: 511, height: 511, fit: "inside" }).png().toBuffer();
    fd.append("input_image_" + i, new Blob([b], { type: "image/png" }), "g" + i + ".png");
  }
  const r = await getir(`https://api.cloudflare.com/client/v4/accounts/${o.cf.acc}/ai/run/${model}`, { method: "POST", headers: { Authorization: "Bearer " + o.cf.token }, body: fd }, 180000);
  const j = await r.json().catch(() => ({}));
  const img = j.result && (j.result.image || (j.result.images && j.result.images[0]));
  if (!r.ok || !img) throw Object.assign(new Error(((j.errors && j.errors.map(e => e.message).join("; ")) || "HTTP " + r.status).slice(0, 250)), { st: r.status });
  return { mime: "image/jpeg", data: String(img).replace(/^data:[^,]+,/, "") };
}
// resimler: [{mime,data}], metin: istem. "first image / second image" diye anılır (iki sağlayıcıda da aynı anlam).
export async function resimUret(o, resimler, metin, gunluk) {
  let son;
  const deneyen = [];
  if (o.key && !KOTA.has("gemini")) for (const m of o.modeller || []) deneyen.push(["gemini", m]);
  if (o.cf && o.cf.token && o.cf.acc) for (const m of o.cfModeller || CF_MODELLER) if (!KOTA.has(m)) deneyen.push(["cf", m]);
  for (const [s, m] of deneyen) {
    if (KOTA.has(s === "gemini" ? "gemini" : m)) continue;
    try {
      if (s === "cf") {
        for (let d = 0; ; d++) { // içerik filtresi bazen yanlış alarm verir: farklı tohumla 2 kez daha dene
          try { return { ...(await cfResim({ ...o, seed: undefined }, m, resimler, metin)), model: m }; }
          catch (e) { if (d < 3 && /flagged/i.test(e.message)) { if (gunluk) gunluk(`  ${m}: filtre işaretledi, yeniden deneniyor`); continue; } throw e; }
        }
      }
      const j = await gPost(o.key, m, { contents: [{ role: "user", parts: [...resimler.map(parca), { text: metin }] }], generationConfig: { responseModalities: ["TEXT", "IMAGE"], temperature: 0.6 } });
      const r = resimCikar(j); if (r) return { ...r, model: m };
      son = new Error("görsel dönmedi (" + ((j.candidates && j.candidates[0] && j.candidates[0].finishReason) || (j.promptFeedback && j.promptFeedback.blockReason) || "?") + ")");
    } catch (e) {
      son = e; if (gunluk) gunluk(`  ${m}: ${e.message.slice(0, 160)}`);
      if (e.st === 429 || /quota|kota|exceeded|limit|allocation|neurons/i.test(e.message)) KOTA.add(s === "gemini" ? "gemini" : m);
    }
  }
  throw son || new Error("kullanılabilir görsel üretici yok (Gemini görsel kotası ya da Cloudflare anahtarı gerekli)");
}
const METIN_YEDEK = ["gemini-flash-latest"];
let METIN_LISTE = null;
const OLU = new Set(); // bu çalışmada kotası olmayan ya da yanıt vermeyen modeller
async function metinModelleri(key) {
  if (METIN_LISTE) return METIN_LISTE.filter(m => !OLU.has(m));
  let aday = METIN_YEDEK;
  try {
    const r = await getir(`${GA}models?pageSize=200&key=${encodeURIComponent(key)}`), j = await r.json();
    const v = n => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
    const l = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace(/^models\//, ""))
      .filter(n => /^gemini-[\d.]+-flash|^gemini-flash/.test(n) && !/image|tts|live|audio|embed|exp/.test(n))
      .sort((a, b) => (/preview/.test(a) - /preview/.test(b)) || v(b) - v(a) || (/lite/.test(a) - /lite/.test(b)));
    if (l.length) aday = l;
  } catch (e) { }
  // Kısa yoklama: ücretsiz kotası olan ve hızlı yanıt veren modeller öne
  const iyi = [];
  for (const m of aday.slice(0, 8)) {
    try { await gPost(key, m, { contents: [{ role: "user", parts: [{ text: "ok" }] }], generationConfig: { maxOutputTokens: 5, temperature: 0 } }, 15000); iyi.push(m); if (iyi.length >= 2) break; }
    catch (e) { OLU.add(m); }
  }
  METIN_LISTE = iyi.length ? iyi : aday.slice(0, 2);
  return METIN_LISTE;
}
export async function metinKontrol(key, img, beklenen, tip = "poset") {
  let j, son;
  const soru = tip === "logo"
    ? `Bu bir logo görseli. 1) Logodaki TÜM yazıları harfi harfine, Türkçe karakterleriyle (İ, ı, Ş, Ğ, Ü, Ö, Ç) ve harf sayısını değiştirmeden aynen oku; tahmin etme, düzeltme. 2) Yazılarda bozuk, eksik ya da fazla harf var mı? SADECE JSON: {"metinler":["..."],"bozukYazi":true|false}`
    : `Bu bir poşet ürün fotoğrafı. 1) Poşetin üzerinde basılı TÜM yazıları harfi harfine, Türkçe karakterleriyle (İ, ı, Ş, Ğ, Ü, Ö, Ç) ve harf sayısını değiştirmeden aynen oku; tahmin etme, düzeltme, okuyamadığını yazma. ` +
      `2) Yazılarda bozuk, anlamsız, eksik ya da fazla harf var mı? 3) Görselde tek bir poşet var mı ve sapları/kenarları doğal mı? 4) Poşetin üzerinde bu firmaya ait olmayan başka bir marka adı ya da eski baskıdan kalan yazı var mı? ` +
      `SADECE JSON: {"metinler":["..."],"bozukYazi":true|false,"posetDuzgun":true|false,"yabanciMarka":true|false}`;
  for (const m of (await metinModelleri(key)).slice(0, 3)) {
    try { j = await gPost(key, m, { contents: [{ role: "user", parts: [parca(img), { text: soru }] }], generationConfig: { responseMimeType: "application/json", temperature: 0 } }, 60000); break; }
    catch (e) { OLU.add(m); son = new Error(m + ": " + String(e.name === "AbortError" ? "zaman aşımı" : e.message).slice(0, 120)); }
  }
  if (!j) throw son || new Error("çalışan Gemini okuma modeli yok (ücretsiz kota dolmuş olabilir)");
  let o = {}; try { o = JSON.parse(String(j.candidates[0].content.parts.map(p => p.text || "").join("")).replace(/^```(?:json)?|```$/g, "").trim()); } catch (e) { }
  // Her beklenen ifade, okunan satırların birinde bitişik ve TAM olarak geçmeli (eksik/fazla harf yakalanır)
  const sat = (o.metinler || []).map(normal), hepsi = sat.join("");
  const eksik = beklenen.filter(b => { const n = normal(b); return n && !sat.some(x => x.includes(n)) && !hepsi.includes(n); });
  const ok = !eksik.length && o.bozukYazi === false && (tip === "logo" || (o.posetDuzgun !== false && o.yabanciMarka !== true));
  return { ok, eksik, metinler: o.metinler || [], bozukYazi: o.bozukYazi, posetDuzgun: o.posetDuzgun, yabanciMarka: o.yabanciMarka };
}

/* ---------- 4) Logo tasarımı (logosu bulunamayan işletme için) ---------- */
export async function logoTasarla(o, { marka, altYazi, sektor, fotolar = [] }, gunluk) {
  // Kısa, sade istem: FLUX'un içerik filtresi uzun/olumsuzluk dolu istemlerde daha sık yanlış alarm veriyor
  const ref = fotolar.slice(0, 2);
  const metin = `flat vector logo for a ${sektor}: the word "${marka}" in bold letters` + (altYazi ? `, below it "${altYazi}" in smaller letters` : "") +
    `, one simple object icon that fits the business (no people), 1-2 colours, plain white background, centred, nothing else` +
    (ref.length ? `; use the colours of the shop sign in the reference photo` : "");
  return resimUret({ ...o, gen: 768, yuk: 768 }, ref, metin, gunluk);
}

/* ---------- 5) Poşete baskı ---------- */
export async function posetUret(o, { tur, logo, satirlar, logoGercek }, gunluk) {
  const T = TUR[tur], sab = fotoOku(T.sablon[0]);
  const metin = (
    `The first image is a studio photo of a ${T.tarif} produced by our factory MAG Ambalaj. The second image is our customer's logo.\n` +
    `Create ONE photorealistic studio product photo of the same type of bag: same shape, handles, film material and thickness look, same soft studio lighting, light grey seamless background, front view, the whole bag visible.\n` +
    `REMOVE every bit of the existing printing on the bag in the first image (its brand name, illustrations, small text) — none of it may remain.\n` +
    `Print the customer's logo (the second image) LARGE and centred on the bag body — about 60% of the bag's width — as realistic 1–2 colour flexographic ink print on plastic, following the film's folds and sheen. ` +
    (logoGercek ? `Reproduce the logo exactly as given — do not redraw, restyle or re-spell it.\n` : `Keep the logo's design, colours and spelling exactly as in the second image.\n`) +
    (satirlar.length ? `Below the logo print these lines in a clean small font, EXACTLY as written, nothing else:\n${satirlar.map(s => `"${s}"`).join("\n")}\n` : "") +
    `Do NOT add any other text, numbers, phone numbers, addresses, websites, QR codes, recycling marks or brand names. Spelling must be perfect, including Turkish letters (İ, ı, Ş, Ğ, Ü, Ö, Ç).`);
  return resimUret({ ...o, gen: 896, yuk: 1120 }, [sab, logo], metin, gunluk);
}

/* ---------- hepsi bir arada ---------- */
// x: programdaki kayıt (firma, sektor, il, konum, telefon, web), o: { key, gkey, sharp, gunluk, deneme:3 }
export async function tasarla(x, o) {
  const log = o.gunluk || (() => { }), rapor = { firma: x.firma, adimlar: [] }, adim = s => { rapor.adimlar.push(s); log("  • " + s); };
  const sk = sekKey(x.sektor || x.sek), tur = SEK_TUR[sk];
  if (!tur) throw new Error("Bu sektöre özel baskılı poşet önerilmiyor (" + (x.sektor || "?") + ")");
  const modeller = o.modeller || (o.key ? await resimModelleri(o.key).catch(() => []) : []);
  o = { ...o, modeller };
  adim("görsel üreticiler: " + [...modeller, ...(o.cf && o.cf.token ? o.cfModeller || CF_MODELLER : [])].join(", "));
  // 1) bilgi
  let g = null; try { g = await googleBilgi(o.gkey, x); } catch (e) { adim("Google Haritalar okunamadı: " + e.message.slice(0, 140)); }
  if (g && !g.bulunamadi) adim(`Google'da bulundu: ${g.ad} • ${g.kisaAdres || g.adres}${g.tel ? " • tel var" : ""}${g.web ? " • web var" : ""} • ${g.fotolar.length} foto`);
  else if (g) adim("Google Haritalar'da eşleşen işletme bulunamadı");
  let w = null;
  if (!g || g.bulunamadi) {
    const t0 = Date.now(); w = await webArastir(o.key, x).catch(e => { adim(`web araştırması yapılamadı (${Math.round((Date.now() - t0) / 1000)} sn): ${e.message}`); return null; });
    if (w) adim(`web araştırması (${w.eminlik || "?"}): ${["web", "instagram", "tel", "adres"].filter(k => w[k]).join(", ") || "bilgi yok"}${w.kaynaklar && w.kaynaklar.length ? " • kaynak: " + w.kaynaklar.join(", ") : ""}`);
  }
  const guvenli = w && w.eminlik === "yuksek"; // poşete basılacak telefon yalnızca güvenilir kaynaktan
  const bilgi = { ad: (g && g.ad) || x.firma, adres: (g && g.adres) || x.adres || (w && w.adres) || await geoAdres(o.geoKey, x), kisaAdres: (g && g.kisaAdres) || "",
    tel: (g && g.tel) || x.telefon || "", telWeb: (w && w.tel) || "", web: (g && g.web) || x.web || (w && w.web) || "", instagram: (w && w.instagram) || "", facebook: (w && w.facebook) || "",
    aciklama: (w && w.aciklama) || "", renkler: (w && w.renkler) || "", kaynaklar: (w && w.kaynaklar) || [],
    harita: (g && g.harita) || "", puan: g && g.puan, yorum: g && g.yorum, gTur: g && g.tur, fotolar: (g && g.fotolar) || [] };
  if (!bilgi.tel && guvenli && bilgi.telWeb) bilgi.tel = bilgi.telWeb;
  // 2) logo
  const marka = markaAdi(bilgi.ad).toLocaleUpperCase("tr");
  let logo = await siteLogo(bilgi.web, o.sharp), logoGercek = !!logo;
  if (logo) adim("logo web sitesinden alındı: " + logo.kaynak);
  const parca2 = marka.split(/\s+/), ana = parca2.length > 2 ? parca2.slice(0, 1).join(" ") : marka;
  const alt = parca2.length > 2 ? parca2.slice(1).join(" ") : "";
  const beklenen = [ana, alt].filter(Boolean);
  if (!logo) {
    let lk = null;
    let ilkHata = null;
    for (let d = 0; d < 4; d++) {
      let aday;
      try { aday = await logoTasarla(o, { marka: ana, altYazi: alt, sektor: SEK_EN[sk] || "local shop", fotolar: bilgi.fotolar }, log); }
      catch (e) { ilkHata = ilkHata || e; adim(`logo deneme ${d + 1}: üretilemedi (${String(e.message).slice(0, 90)})`); if (/görsel üretici yok|Authentication|quota|kota|allocation/i.test(e.message)) break; continue; }
      try { lk = await metinKontrol(o.key, aday, [ana, alt].filter(Boolean), "logo"); } catch (e) { lk = { ok: null, atlandi: String(e && e.message).slice(0, 160) }; }
      adim(`logo deneme ${d + 1} (${aday.model}): ${lk.ok ? "yazım TAMAM" : lk.ok === null ? "kontrol yapılamadı (" + lk.atlandi + ")" : "yazım hatası " + JSON.stringify(lk.eksik)} • okunan: ${(lk.metinler || []).join(" | ").slice(0, 120)}`);
      if (!logo || lk.ok !== false) logo = aday;
      if (lk.ok !== false) break;
    }
    if (!logo) throw ilkHata || new Error("logo üretilemedi");
    if (lk && lk.ok === false) adim("uyarı: logo yazımı 4 denemede düzelmedi, en son deneme kullanıldı");
  }

  // 3) poşet + kontrol (bozuk yazı olursa yeniden üret; en sonda alt satırları bırakıp yalnız logoyla dene)
  const ilce = (String(bilgi.kisaAdres || bilgi.adres).match(/([A-ZÇĞİÖŞÜ][a-zçğıöşü]+)\s*[\/,]\s*İstanbul/) || [])[1] || (String(x.il || "").split("/")[0].trim());
  const satirTam = [bilgi.tel && `Tel: ${bilgi.tel}`].filter(Boolean); void ilce;
  let poset = null, kontrol = null; const deneme = o.deneme || 3;
  for (let d = 0; d < deneme; d++) {
    const satirlar = d < deneme - 1 ? satirTam : [];
    try { poset = await posetUret(o, { tur, logo, satirlar, logoGercek }, log); }
    catch (e) { adim(`poşet üretilemedi (deneme ${d + 1}): ${e.message.slice(0, 160)}`); if (e.st === 429 || e.st === 403) break; continue; }
    try { kontrol = await metinKontrol(o.key, poset, [...beklenen, ...satirlar.map(s => s.replace(/^Tel:\s*/, ""))]); } catch (e) { kontrol = { ok: null, atlandi: String(e && e.message).slice(0, 160) }; }
    adim(`poşet deneme ${d + 1} (${poset.model}): ${kontrol.ok ? "kontrol TAMAM" : kontrol.ok === null ? "kontrol yapılamadı (" + kontrol.atlandi + ")" : "kontrol: " + JSON.stringify({ eksik: kontrol.eksik, bozuk: kontrol.bozukYazi, duzgun: kontrol.posetDuzgun, yabanci: kontrol.yabanciMarka })} • okunan: ${(kontrol.metinler || []).join(" | ").slice(0, 160)}`);
    if (kontrol.ok !== false) break;
  }
  if (!poset) throw Object.assign(new Error(rapor.adimlar.slice(-1)[0] || "poşet üretilemedi"), { rapor });
  const sonuc = { tur, turAd: TUR[tur].ad, sek: sk, marka, logo, logoGercek, poset, kontrol, bilgi: { ...bilgi, fotolar: undefined, fotoSayi: bilgi.fotolar.length }, rulo: ruloUygun(sk) ? ruloFotolari() : [], rapor };
  return sonuc;
}

// Görseli e-posta ve veritabanı için küçült (JPEG)
export async function kucult(sharp, img, gen = 1000, q = 82) {
  const b = await sharp(Buffer.from(img.data, "base64")).flatten({ background: "#ffffff" }).resize({ width: gen, height: gen, fit: "inside", withoutEnlargement: true }).jpeg({ quality: q, mozjpeg: true }).toBuffer();
  return { mime: "image/jpeg", data: b.toString("base64") };
}
