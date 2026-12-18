// 🖨 Poşet baskı motoru — yazılar yapay zekâya değil gerçek yazı tipine yazdırılır (Türkçe harfler her zaman doğru).
// Yapay zekâ yalnızca yazısız ikonu çizer; logo burada dizilir ve boş poşet şablonuna baskı gibi (kıvrımlar görünerek) basılır.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.dirname(fileURLToPath(import.meta.url));
const FONT_DIR = path.join(KOK, "fontlar"), FOTO_DIR = path.resolve(KOK, "..", "posetler");

/* Boş şablonlar ve baskı alanları (piksel, 896×1120 şablon üzerinde) */
export const SABLON = {
  atlet: { dosya: "bos_atlet.jpg", alan: { x: 250, y: 430, w: 392, h: 470 } },
  kulplu: { dosya: "bos_kulplu.jpg", alan: { x: 150, y: 575, w: 596, h: 280 } },
  elgecme: { dosya: "bos_elgecme.jpg", alan: { x: 175, y: 300, w: 546, h: 600 } }
};

/* Sektöre göre renk (ana, ikinci), ikon konusu ve yazı tipi */
const RENK = {
  firin: ["#6b3a1e", "#c8902e"], pastane: ["#7a2f4b", "#d4a24c"], kasap: ["#9b1c1c", "#3a3a3a"], balik: ["#1d4e89", "#2a9fd6"],
  kuruyemis: ["#6e4219", "#c98b2b"], sarkuteri: ["#7a1f2b", "#c7a04a"], market: ["#1f7a3a", "#e0a020"], manav: ["#2f7d32", "#e5731e"],
  aktar: ["#6b2d0f", "#c9822b"], bufe: ["#1f3b73", "#e0a020"], durum: ["#b3261e", "#f2a900"], pide: ["#b3261e", "#e08a1e"],
  restoran: ["#8c1d18", "#c9a227"], kafe: ["#4b2e1e", "#b07d48"], dondurma: ["#d6336c", "#2a9fd6"], icecek: ["#0b5394", "#2a9fd6"], pazar: ["#2f7d32", "#e0a020"],
  giyim: ["#111111", "#b8955a"], ayakkabi: ["#2b2b2b", "#a67c52"], kozmetik: ["#3d2b56", "#c79a6b"], hediye: ["#c2185b", "#f2a900"], mobilya: ["#2f4f4f", "#b08d57"],
  cicek: ["#2e7d4f", "#d6619a"], pet: ["#2d5d8a", "#f08c2e"], spor: ["#0d47a1", "#ff6f00"], avm: ["#1a1a1a", "#c9a227"], kuafor: ["#4a1942", "#c79a6b"],
  zuccaciye: ["#1f4e5f", "#d08c2f"], elektronik: ["#0b3d91", "#00a3e0"], kuyumcu: ["#1a1a1a", "#c9a227"], kirtasiye: ["#1f3b73", "#e53935"],
  oto: ["#1a1a1a", "#d32f2f"], hirdavat: ["#263238", "#f9a825"], matbaa: ["#212121", "#e53935"]
};
const IKON = {
  firin: "a round loaf of bread with two wheat ears", pastane: "a cupcake with a cherry", kasap: "a steak with a sprig of rosemary", balik: "a fish",
  kuruyemis: "a hazelnut, an almond and a leaf", sarkuteri: "a wedge of cheese and an olive branch", market: "a shopping basket with fruits", manav: "an apple, a carrot and green leaves",
  aktar: "a jar of spices with leaves", bufe: "a cup and a newspaper", durum: "a wrap sandwich", pide: "a Turkish pide flatbread", restoran: "a plate with a fork and a spoon",
  kafe: "a coffee cup with steam", dondurma: "an ice cream cone", icecek: "a water drop", pazar: "a crate of fruits and vegetables", giyim: "a clothes hanger",
  ayakkabi: "a high heel shoe", kozmetik: "a perfume bottle", hediye: "a gift box with a ribbon", mobilya: "an armchair", cicek: "a tulip", pet: "a paw print",
  spor: "a running shoe", avm: "a shopping bag", kuafor: "a comb and a pair of scissors", zuccaciye: "a teapot", elektronik: "a smartphone", kuyumcu: "a diamond ring",
  kirtasiye: "a pencil and an open book", oto: "a car silhouette", hirdavat: "a wrench and a screw", matbaa: "a printing roller"
};
const ZARIF = new Set(["firin", "pastane", "kafe", "kuyumcu", "giyim", "cicek", "kozmetik", "restoran", "sarkuteri", "mobilya", "kuafor"]);
export const renkleri = sk => RENK[sk] || ["#1f3b73", "#d4a017"];
export const ikonIstemi = sk => `flat vector icon of ${IKON[sk] || "a shopping bag"}, bold simple shapes, single solid dark colour, centred on a plain white background, no text, no letters, no frame`;

/* ---------- yazı tipleri (opentype.js: yazıyı çizgiye çevirir; sistem yazı tipine bağımlı değil) ---------- */
let OT = null; const FONT = {};
async function font(ad) {
  if (!OT) OT = (await import("opentype.js")).default;
  if (!FONT[ad]) { const b = fs.readFileSync(path.join(FONT_DIR, ad)); FONT[ad] = OT.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); }
  return FONT[ad];
}
// Metni harf aralıklı çiz; genişliği ölç. Döndürür: { d (SVG path), w, ust, alt } (boyut px)
function metinYolu(f, metin, boyut, aralik = 0) {
  let x = 0, d = "", ust = 0, alt = 0;
  const gl = f.stringToGlyphs(metin), k = boyut / f.unitsPerEm;
  for (let i = 0; i < gl.length; i++) {
    const g = gl[i], p = g.getPath(x, 0, boyut); d += p.toPathData(2) + " ";
    const bb = p.getBoundingBox(); if (isFinite(bb.y1)) { ust = Math.min(ust, bb.y1); alt = Math.max(alt, bb.y2); }
    x += g.advanceWidth * k + (i < gl.length - 1 ? (f.getKerningValue(g, gl[i + 1]) || 0) * k + aralik : 0);
  }
  return { d, w: x, ust, alt };
}

/* ---------- ikonu tek renge çevir (beyaz arka plan saydam olur) ---------- */
export async function ikonTekRenk(sharp, ikon, renk, boyut = 360) {
  const { data, info } = await sharp(Buffer.from(ikon.data, "base64")).flatten({ background: "#ffffff" }).resize({ width: boyut, height: boyut, fit: "inside" })
    .greyscale().raw().toBuffer({ resolveWithObject: true });
  const [r, g, b] = [1, 3, 5].map(i => parseInt(renk.slice(i, i + 2), 16));
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i], a = v > 235 ? 0 : v < 110 ? 255 : Math.round((235 - v) * 255 / 125);
    out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = a;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
}

/* ---------- logo dizgisi: ikon + firma adı + alt satır ---------- */
// Döndürür: saydam PNG (Buffer). yatay=true: ikon solda, yazılar sağda (kulplu gibi geniş alanlar için)
export async function logoDiz(sharp, { ana, alt = "", tel = "", sk, ikonPng = null, yatay = false, genislik = 1400 }) {
  const [r1, r2] = renkleri(sk);
  const fAna = await font(ZARIF.has(sk) ? "DMSerifDisplay-Regular.ttf" : "Poppins-Bold.ttf"), fAlt = await font("Poppins-Medium.ttf");
  const A = metinYolu(fAna, ana, 300, ZARIF.has(sk) ? 4 : 6);
  const B = alt ? metinYolu(fAlt, alt, 92, 14) : null;
  const T = tel ? metinYolu(await font("Poppins-SemiBold.ttf"), tel, 64, 2) : null;
  const ikonMeta = ikonPng ? await sharp(ikonPng).metadata() : null;
  // yerleşim: ana satır genişliğine göre ölçekle
  const anaW = A.w, altW = B ? B.w : 0;
  let parcalar = [], W, H;
  if (!yatay) {
    const s2 = B && altW > anaW * 1.05 ? (anaW * 1.05) / altW : 1;        // alt satır ana satırdan çok uzunsa küçült
    const iconH = ikonMeta ? Math.round((A.alt - A.ust) * 1.15) : 0, iconW = ikonMeta ? Math.round(iconH * ikonMeta.width / ikonMeta.height) : 0;
    W = Math.ceil(Math.max(anaW, altW * s2, iconW)) + 40;
    let y = 20;
    if (ikonMeta) { parcalar.push({ tip: "ikon", x: (W - iconW) / 2, y, w: iconW, h: iconH }); y += iconH + 30; }
    parcalar.push({ tip: "yol", d: A.d, x: (W - anaW) / 2, y: y - A.ust, renk: r1, s: 1 }); y += A.alt - A.ust + 34;
    if (B) { parcalar.push({ tip: "yol", d: B.d, x: (W - altW * s2) / 2, y: y - B.ust * s2, renk: r2, s: s2 }); y += (B.alt - B.ust) * s2; }
    if (T) { y += 40; const s3 = Math.min(1, (W - 40) / T.w); parcalar.push({ tip: "yol", d: T.d, x: (W - T.w * s3) / 2, y: y - T.ust * s3, renk: r1, s: s3 }); y += (T.alt - T.ust) * s3; }
    H = Math.ceil(y + 24);
  } else {
    const iconH = ikonMeta ? Math.round((A.alt - A.ust) + (B ? (B.alt - B.ust) + 34 : 0)) : 0, iconW = ikonMeta ? Math.round(iconH * ikonMeta.width / ikonMeta.height) : 0;
    const s2 = B && altW > anaW ? anaW / altW : 1, metW = Math.max(anaW, altW * s2), gap = ikonMeta ? 50 : 0;
    W = Math.ceil(iconW + gap + metW) + 40; let y = 20;
    if (ikonMeta) parcalar.push({ tip: "ikon", x: 20, y, w: iconW, h: iconH });
    const mx = 20 + iconW + gap;
    parcalar.push({ tip: "yol", d: A.d, x: mx + (metW - anaW) / 2, y: y - A.ust, renk: r1, s: 1 }); y += A.alt - A.ust + 34;
    if (B) { parcalar.push({ tip: "yol", d: B.d, x: mx + (metW - altW * s2) / 2, y: y - B.ust * s2, renk: r2, s: s2 }); y += (B.alt - B.ust) * s2; }
    if (T) { y += 30; const s3 = Math.min(1, metW / T.w); parcalar.push({ tip: "yol", d: T.d, x: mx + (metW - T.w * s3) / 2, y: y - T.ust * s3, renk: r1, s: s3 }); y += (T.alt - T.ust) * s3; }
    H = Math.ceil(Math.max(y, 20 + iconH) + 24);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">` +
    parcalar.filter(p => p.tip === "yol").map(p => `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${p.s})"><path d="${p.d}" fill="${p.renk}"/></g>`).join("") + `</svg>`;
  const k = genislik / W;
  const katman = [];
  for (const p of parcalar.filter(p => p.tip === "ikon")) katman.push({ input: await sharp(ikonPng).resize({ width: Math.max(1, Math.round(p.w * k)), height: Math.max(1, Math.round(p.h * k)), fit: "inside" }).png().toBuffer(), left: Math.round(p.x * k), top: Math.round(p.y * k) });
  const yazi = await sharp(Buffer.from(svg)).resize({ width: genislik }).png().toBuffer();
  return sharp({ create: { width: genislik, height: Math.round(H * k), channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([...katman, { input: yazi, left: 0, top: 0 }]).png().toBuffer();
}

/* ---------- web sitesinden gelen gerçek logoyu saydam yap (beyaz arka planı kaldır) ---------- */
export async function logoSaydam(sharp, logo) {
  const { data, info } = await sharp(Buffer.from(logo.data, "base64")).ensureAlpha().resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: false }).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) { const m = Math.min(data[i], data[i + 1], data[i + 2]); if (m > 238) data[i + 3] = 0; else if (m > 215) data[i + 3] = Math.min(data[i + 3], Math.round((238 - m) * 255 / 23)); }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
}

/* ---------- poşete bas: logo baskı alanına sığdırılır, "çarp" karışımıyla basılır (poşetin gölge ve kıvrımları görünür) ---------- */
export async function posetBas(sharp, tur, logoPng) {
  const S = SABLON[tur], A = S.alan, sab = path.join(FOTO_DIR, S.dosya);
  const m = await sharp(logoPng).metadata(), k = Math.min(A.w / m.width, A.h / m.height);
  const w = Math.round(m.width * k), h = Math.round(m.height * k);
  const lg = await sharp(logoPng).resize({ width: w, height: h }).png().toBuffer();
  const left = Math.round(A.x + (A.w - w) / 2), top = Math.round(A.y + (A.h - h) / 2);
  const bas = await sharp(sab).composite([{ input: lg, left, top, blend: "multiply" }]).jpeg({ quality: 90 }).toBuffer();
  return { mime: "image/jpeg", data: bas.toString("base64") };
}

/* Logo önizlemesi (e-postadaki "logo çalışması" görseli): beyaz zemin üzerinde */
export async function logoBeyaz(sharp, logoPng, gen = 900) {
  const m = await sharp(logoPng).metadata(), pad = Math.round(Math.max(m.width, m.height) * 0.12);
  const genis = await sharp(logoPng).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
  const b = await sharp(genis).flatten({ background: "#ffffff" }).resize({ width: gen, height: gen, fit: "contain", background: "#ffffff" }).jpeg({ quality: 90 }).toBuffer();
  return { mime: "image/jpeg", data: b.toString("base64") };
}
