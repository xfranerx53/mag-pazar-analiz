/* 📅 Günlük plan: her güne 1 gönderi (görsel, 11:30) + 1 Reels/Shorts (film, 21:00). Takvimin SONUNA ekler, eskiyi değiştirmez.
   node sosyal/planla.mjs [bitiş YYYY-AA-GG]   (boşsa bugünden 120 gün sonrasına kadar; yayın işi her çalıştığında takvim 45 günün altına inerse kendisi uzatır)
   Seçim: en uzun süredir paylaşılmayan içerik; aynı ürün ailesi arka arkaya ya da aynı günde iki kez gelmez; İngilizce içerik haftada en çok 1–2. */
import fs from "node:fs";
const P = f => new URL("../" + f, import.meta.url), J = f => JSON.parse(fs.readFileSync(P(f), "utf8"));
const gun = (g, n) => { const d = new Date(g + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }, fark = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
/* yalnız kendi gününde paylaşılanlar ve artık kullanılmayanlar */
export const OZEL = { "2027-04-23": "nisan23", "2027-05-01": "mayis1", "2027-05-16": "kurban", "2027-05-19": "mayis19" };
const HARIC = new Set(["numune", "kurumsal-yatay", "yilbasi", "ramazan", "bayram", ...Object.values(OZEL)]);
const AILE = { magpack: "rulo", manav: "rulo", eko: "rulo", mpbuyuk: "rulo", mpkucuk: "rulo", magpackseri: "rulo", markaniz: "magaza", renk: "magaza", tasarim: "magaza", baski: "magaza", baskili: "magaza", vakumet: "vakum", vakum: "vakum", vakumcesit: "vakum", strec: "strec", paletrulo: "strec", paletstreci: "strec", makine: "strec", gidastreci: "gidastreci", bantli: "bantli", tekstil: "bantli", atlet: "atlet", bakliyat: "endustriyel", kasa: "endustriyel", bardak: "endustriyel", agir: "endustriyel", koruklu: "endustriyel", endustriyel: "endustriyel" };
export function planla(T, GRS, FLM, bas, bit) {
  const L = { gorsel: GRS, film: FLM }, liste = [...T], aile = x => x.aile || AILE[x.id] || "kurumsal", A = { gorsel: Object.fromEntries(GRS.map(x => [x.id, aile(x)])), film: Object.fromEntries(FLM.map(x => [x.id, aile(x)])) };
  const havuz = Object.fromEntries(["gorsel", "film"].map(t => [t, L[t].filter(x => !HARIC.has(x.id) && !/numune/i.test(x.m)).map(x => x.id)])), bul = (g, t) => liste.find(x => x.g === g && x.t === t);
  /* sıra: aileler karışsın diye her aileden birer birer alınır; görseller yarım tur kaydırılır ki aynı konu iki yerde aynı hafta çıkmasın */
  const sira = t => { const K = {}; for (const id of havuz[t]) (K[A[t][id]] ||= []).push(id); const o = [], k = Object.values(K).sort((a, b) => b.length - a.length); for (let i = 0; k.some(x => x[i]); i++) for (const x of k) if (x[i]) o.push(x[i]); const y = t === "gorsel" ? o.length >> 1 : 0; return [...o.slice(y), ...o.slice(0, y)]; };
  const SR = { gorsel: sira("gorsel"), film: sira("film") };
  for (let g = bas; g <= bit; g = gun(g, 1)) for (const t of ["film", "gorsel"]) {
    if (bul(g, t)) continue;
    if (t === "gorsel" && OZEL[g]) { if (GRS.some(x => x.id === OZEL[g])) liste.push({ g, s: "09:30", t, id: OZEL[g], ozel: 1 }); continue; }
    const ob = bul(g, t === "film" ? "gorsel" : "film"), dun = bul(gun(g, -1), t), yarin = bul(gun(g, 1), t), son = {}, yakin = new Set();
    for (const x of liste) { const f = fark(x.g, g); if (x.t === t) { if (f < 0) son[x.id] = Math.max(son[x.id] ?? -999, f); if (Math.abs(f) < 21) yakin.add(x.id); } if (Math.abs(f) < 6) yakin.add(x.id); }
    const eng = liste.some(x => Math.abs(fark(x.g, g)) < (x.t === t ? 6 : 2) && A[x.t][x.id] === "ingilizce");
    const uy = (id, kat) => { const a = A[t][id]; if (yakin.has(id)) return false; if (a === "ingilizce" && eng) return false; if (kat) return true; return ![ob, dun, yarin].some(x => x && A[x.t][x.id] === a); };
    const sec = k => SR[t].filter(id => uy(id, k)).sort((a, b) => (son[a] ?? -9999) - (son[b] ?? -9999))[0], id = sec(false) || sec(true); if (!id) throw new Error(`${g} ${t}: içerik kalmadı`);
    liste.push({ g, s: t === "film" ? "21:00" : "11:30", t, id });
  }
  return liste.sort((a, b) => a.g.localeCompare(b.g) || a.s.localeCompare(b.s));
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const K = J("sosyal/takvim.json"), bugun = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), son = K.liste.filter(x => x.t === "film").at(-1)?.g || bugun, enAz = process.argv[2] === "gerekirse";
  if (enAz && fark(K.liste.at(-1).g, bugun) >= 45) { console.log("takvim yeterli:", K.liste.at(-1).g); process.exit(0); }
  const bas = process.env.BAS || gun(K.liste.at(-1).g, 1), bit = process.argv[2] && !enAz ? process.argv[2] : gun(bugun, 120);
  K.liste = planla(K.liste, J("paylasim/liste.json"), J("paylasim/video.json"), bas, bit); fs.writeFileSync(P("sosyal/takvim.json"), `{"not":${JSON.stringify(K.not)},\n"liste":[\n${K.liste.map(x => JSON.stringify(x)).join(",\n")}\n]}\n`); console.log(`✅ ${K.liste.length} paylaşım, ${K.liste[0].g} – ${K.liste.at(-1).g}`);
}
