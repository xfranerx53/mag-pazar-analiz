/* 📅 Sosyal medya: takvimdeki paylaşımı Instagram ve Facebook'a yayınlar, sonuçları toplar.
   node sosyal/yayin.mjs dene     → anahtar gerekmez: takvim, metin ve dosya denetimi
   node sosyal/yayin.mjs calis    → günü gelen paylaşım + istatistik (ayar.durum "acik" değilse hiçbir şey yayınlanmaz)
   Kayıt: ajan/sosyal/{ayar,hesap,yayin,yorum,durum}. Depo ve kayıt (log) herkese açık: müşteri adı, yorum metni, anahtar YAZILMAZ. */
import fs from "node:fs";
const oku = f => JSON.parse(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8")), log = (...a) => console.log(...a), E = process.env, IS = process.argv[2] || "calis";
const KOK = E.ICERIK || "https://xfranerx53.github.io/mag-pazar-analiz/paylasim/", G = (E.GRAPH || "https://graph.facebook.com/v27.0").replace(/\/$/, ""), BEKLE = +(E.BEKLE || 15000), JETON = (E.META_TOKEN || "").trim();
const T = oku("sosyal/takvim.json").liste, GRS = Object.fromEntries(oku("paylasim/liste.json").map(x => [x.id, x])), FLM = Object.fromEntries(oku("paylasim/video.json").map(x => [x.id, x]));
const uyu = ms => new Promise(r => setTimeout(r, ms)), an = E.AN ? new Date(E.AN) : new Date(), tr = d => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map(x => [x.type, x.value])); return { g: `${p.year}-${p.month}-${p.day}`, s: `${p.hour}:${p.minute}` }; };
const anahtar = p => p.g + "_" + p.id, kaynak = p => (p.t === "film" ? FLM : GRS)[p.id], metin = p => { const k = kaynak(p); return (p.m || k.m).replace("https://magambalaj.com/urunler", "magambalaj.com/urunler").replace("\nhttps://magambalaj.com", "\nmagambalaj.com") + k.e; };
const dosya = p => p.t === "film" ? { video: KOK + `video/${p.id}.mp4`, kapak: KOK + `video/${p.id}-kapak.jpg` } : { gorsel: KOK + p.id + ".jpg", hikaye: KOK + `hikaye/${p.id}.jpg` };

/* ---- denetim: yayına girmeden yakalanacak her şey ---- */
async function denetle() {
  const H = [], gor = new Set();
  for (const p of T) {
    const a = anahtar(p), k = kaynak(p); if (!/^\d{4}-\d\d-\d\d$/.test(p.g) || !/^\d\d:\d\d$/.test(p.s)) H.push(a + ": tarih/saat"); if (gor.has(p.g + p.t)) H.push(a + ": aynı güne iki " + p.t); gor.add(p.g + p.t); if (gor.has(a)) H.push(a + ": aynı içerik iki kez"); gor.add(a);
    if (!k) { H.push(a + ": içerik yok"); continue; }
    const m = metin(p); if (m.length > 2200) H.push(a + ": metin uzun"); if ((m.match(/#/g) || []).length > 30) H.push(a + ": etiket çok"); if (!m.includes("212 652 66 45") || !m.includes("530 695 97 67")) H.push(a + ": iki numara eksik"); if (/üretenden|fabrikadan|aracısız|doğada|en ucuz|numune|₺/i.test(m)) H.push(a + ": yasak ifade");
    if (E.DOSYA !== "0") for (const [t, u] of Object.entries(dosya(p))) { if (gor.has(u)) continue; gor.add(u); const r = await fetch(u, { method: "HEAD" }).catch(e => ({ ok: false, status: e.message, headers: new Map() })), tip = r.headers.get("content-type") || "", b = +r.headers.get("content-length") || 0; if (!r.ok) H.push(`${a}: ${t} ${r.status}`); else if (t === "video" ? !/mp4/.test(tip) : !/jpe?g/.test(tip)) H.push(`${a}: ${t} türü ${tip}`); else if (t !== "video" && b > 8e6) H.push(`${a}: ${t} 8 MB'tan büyük`); }
  }
  return H;
}
if (IS === "dene") { const H = await denetle(); H.forEach(h => log("❌", h)); log(H.length ? `${H.length} sorun` : `✅ ${T.length} paylaşım yayına hazır (${T[0].g} – ${T[T.length - 1].g})`); process.exit(H.length ? 1 : 0); }

/* ---- veritabanı (sınamada dosya) ---- */
let db; if (E.SAHTE_DB) { const f = E.SAHTE_DB, al = () => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return {}; } }; db = { al: async y => y.split("/").reduce((o, k) => (o || {})[k], al()) ?? null, yaz: async (y, v) => { const d = al(), k = y.split("/"), s = k.pop(); let o = d; for (const x of k) o = o[x] ||= {}; if (v == null) delete o[s]; else o[s] = v; fs.writeFileSync(f, JSON.stringify(d)); } }; }
else { const admin = (await import("firebase-admin")).default; admin.initializeApp({ credential: admin.credential.cert(JSON.parse(E.SA)), databaseURL: E.DB_URL }); const r = admin.database().ref("mag_pazar/ajan/sosyal"); db = { al: async y => (await r.child(y).once("value")).val(), yaz: async (y, v) => r.child(y).set(v ?? null) }; }
const gizle = s => String(s).split(JETON || "\u0000").join("***").replace(/EAA[\w-]{20,}/g, "***").slice(0, 220), durum = (o) => db.yaz("durum", { t: Date.now(), ...o }), bit = k => process.exit(k || 0);

/* ---- Meta ---- */
let PJ = JETON; // sayfa anahtarı
const meta = async (y, o = {}, yon = "GET", j = PJ) => { const q = new URLSearchParams(yon === "GET" ? { ...o } : {}), u = `${G}/${y}${[...q].length ? "?" + q : ""}`; for (let i = 0; ; i++) { let r, b; try { r = await fetch(u, { method: yon, headers: { Authorization: "Bearer " + j, ...(yon === "GET" ? {} : { "content-type": "application/json" }) }, ...(yon === "GET" ? {} : { body: JSON.stringify(o) }) }); b = await r.json().catch(() => ({})); } catch (e) { if (yon === "GET" && i < 2) { await uyu(BEKLE / 3); continue; } throw new Error("bağlantı: " + e.message); } if (r.ok && !b.error) return b; const x = b.error || {}; if (yon === "GET" && (r.status >= 500 || x.is_transient) && i < 2) { await uyu(BEKLE / 3); continue; } throw Object.assign(new Error(gizle(`${x.code || r.status} ${x.error_user_msg || x.message || ""}`)), { kod: x.code, alt: x.error_subcode }); } };

const ayar = (await db.al("ayar")) || {}, simdi = tr(an);
if (!JETON) { await durum({ ok: true, bagli: false, m: "Hesaplar henüz bağlanmadı" }); log("ℹ Hesaplar bağlı değil; yayın yok."); bit(); }

/* hesaplar: sayfa anahtarı ve bağlı Instagram hesabı kendiliğinden bulunur */
let S, IG; try {
  const L = (await meta("me/accounts", { fields: "id,name,link,followers_count,access_token,instagram_business_account{id,username,followers_count,media_count}", limit: 50 }, "GET", JETON)).data || [];
  S = L.find(x => x.id === E.META_PAGE_ID) || L.find(x => /mag\s*ambalaj/i.test(x.name)); if (!S) throw new Error("Mag Ambalaj sayfası bu anahtarla görünmüyor");
  PJ = S.access_token || JETON; IG = S.instagram_business_account || null; let son = 0; try { son = ((await meta("debug_token", { input_token: JETON }, "GET", JETON)).data || {}).expires_at || 0; } catch { }
  const eski = (await db.al("hesap")) || {}, gec = Object.fromEntries(Object.entries({ ...(eski.gec || {}), [simdi.g]: { f: S.followers_count || 0, i: IG ? IG.followers_count || 0 : 0 } }).sort().slice(-180));
  await db.yaz("hesap", { t: Date.now(), fb: { id: S.id, ad: S.name, link: S.link || "", takipci: S.followers_count || 0 }, ig: IG ? { id: IG.id, ad: IG.username, takipci: IG.followers_count || 0, gonderi: IG.media_count || 0 } : null, jetonBitis: son ? son * 1000 : 0, gec });
  log("✅ Hesaplar bağlı:", "Facebook", IG ? "ve Instagram" : "(Instagram bağlı değil)"); if (son && son * 1000 - Date.now() < 10 * 864e5) log("⚠ Meta anahtarının süresi 10 günden az");
} catch (e) { await durum({ ok: false, bagli: false, m: "Hesaba ulaşılamadı: " + e.message }); log("❌ Hesaba ulaşılamadı:", e.message); bit(1); }

/* ---- yayın ---- */
const ayniMi = (a, b) => String(a || "").replace(/\s+/g, " ").trim().slice(0, 80) === b.replace(/\s+/g, " ").trim().slice(0, 80);
const hazir = async id => { for (let i = 0; i < 24; i++) { const s = (await meta(id, { fields: "status_code,status" })).status_code; if (s === "FINISHED") return; if (s === "ERROR" || s === "EXPIRED") throw new Error("Instagram dosyayı işleyemedi: " + s); await uyu(BEKLE); } throw new Error("Instagram dosyayı zamanında hazırlamadı"); };
const igKoy = async govde => { const k = await meta(IG.id + "/media", govde, "POST"); await hazir(k.id); return (await meta(IG.id + "/media_publish", { creation_id: k.id }, "POST")).id; };
const KANAL = {
  ig: { ad: "Instagram", var_: () => !!IG, bul: async m => ((await meta(IG.id + "/media", { fields: "id,caption,permalink", limit: 25 })).data || []).filter(x => ayniMi(x.caption, m)).map(x => ({ id: x.id, link: x.permalink }))[0], koy: async (p, m) => { const d = dosya(p), id = await igKoy(p.t === "film" ? { media_type: "REELS", video_url: d.video, cover_url: d.kapak, caption: m, share_to_feed: true } : { image_url: d.gorsel, caption: m, alt_text: kaynak(p).alt || kaynak(p).ad }); return { id, link: (await meta(id, { fields: "permalink" })).permalink || "" }; } },
  fb: { ad: "Facebook", var_: () => true, bul: async m => ((await meta(S.id + "/posts", { fields: "id,message,permalink_url", limit: 25 })).data || []).filter(x => ayniMi(x.message, m)).map(x => ({ id: x.id, link: x.permalink_url }))[0], koy: async (p, m) => { const d = dosya(p); if (p.t === "film") { const v = await meta(S.id + "/videos", { file_url: d.video, title: kaynak(p).ad.slice(0, 100), description: m }, "POST"); return { id: v.id, link: `https://www.facebook.com/${v.id}`, film: 1 }; } const f = await meta(S.id + "/photos", { url: d.gorsel, message: m, alt_text_custom: kaynak(p).alt || kaynak(p).ad }, "POST"), id = f.post_id || f.id; return { id, link: `https://www.facebook.com/${id}` }; } },
  ih: { ad: "Instagram hikâyesi", yan: 1, var_: () => !!IG, koy: async p => { const d = dosya(p); return { id: await igKoy({ media_type: "STORIES", ...(p.t === "film" ? { video_url: d.video } : { image_url: d.hikaye }) }) }; } },
  fh: { ad: "Facebook hikâyesi", yan: 1, var_: () => true, koy: async p => { if (p.t === "film") return { id: "-" }; const f = await meta(S.id + "/photos", { url: dosya(p).hikaye, published: false }, "POST"), h = await meta(S.id + "/photo_stories", { photo_id: f.id }, "POST"); return { id: String(h.post_id || f.id) }; } } };
const Y = (await db.al("yayin")) || {}, gunFark = g => Math.round((new Date(simdi.g) - new Date(g)) / 864e5), tamam = p => { if (p.bs) return true; const y = Y[anahtar(p)] || {}; return Object.entries(KANAL).every(([k, c]) => c.yan || !c.var_() || (y[k] && y[k].id)); };
/* günü gelen: bugünkü ya da en çok 1 gün kaçmış (her gün yeni paylaşım var, birikmesin); özel gün yalnız kendi gününde; her çalışmada en çok 2 paylaşım (gönderi + film) */
const siradakiler = T.filter(p => { const f = gunFark(p.g); return f >= 0 && f <= (p.ozel ? 0 : 1) && (f > 0 || simdi.s >= p.s) && !tamam(p); }).sort((a, b) => b.g.localeCompare(a.g) || a.s.localeCompare(b.s)).slice(0, 2); let sorun = "", ne = "";
if (ayar.durum !== "acik") log("⏸ Yayın kapalı (sahip onayı bekliyor); yalnız sonuçlar okunur.");
else if (!siradakiler.length) log("ℹ Bugün için paylaşım yok.");
else for (const sirada of siradakiler) {
  const a = anahtar(sirada), m = metin(sirada), y = Y[a] ||= {}; ne += (ne ? ", " : "") + kaynak(sirada).ad; log("📤", sirada.g, sirada.id);
  for (const [k, c] of Object.entries(KANAL)) {
    if (!c.var_() || (y[k] && y[k].id)) continue; if (c.yan && (y[k] || ayar.hikaye === false || !(y[k === "ih" ? "ig" : "fb"] || {}).id)) continue;
    try { let r = y[k] && y[k].basla && c.bul ? await c.bul(m) : null; // yarım kalmış deneme: çift paylaşma
      if (!r) { y[k] = { ...(y[k] || {}), basla: Date.now() }; await db.yaz(`yayin/${a}/${k}`, y[k]); r = await c.koy(sirada, m); }
      y[k] = { ...r, t: Date.now() }; await db.yaz(`yayin/${a}/${k}`, y[k]); log("  ✅", c.ad); }
    catch (e) { y[k] = { ...(y[k] || {}), hata: gizle(e.message), ht: Date.now(), n: ((y[k] || {}).n || 0) + 1 }; await db.yaz(`yayin/${a}/${k}`, y[k]); if (!c.yan) sorun = `${c.ad}: ${gizle(e.message)}`; log("  ❌", c.ad, gizle(e.message)); }
  }
}

/* Business Suite'ten elle planlananlar (bs): burada yayınlanmaz; yayınlandıysa metninden bulunup sonucu izlenir */
for (const p of T.filter(p => p.bs && gunFark(p.g) >= 0 && gunFark(p.g) <= 30 && !(gunFark(p.g) === 0 && simdi.s < p.s))) {
  const a = anahtar(p), y = Y[a] ||= {}, m = metin(p); let yeni = 0;
  for (const k of ["ig", "fb"]) if (KANAL[k].var_() && !(y[k] && y[k].id)) try { const r = await KANAL[k].bul(m); if (r) { y[k] = { ...r, bs: 1, t: Date.now(), ...(k === "fb" && p.t === "film" ? { film: 1 } : {}) }; yeni = 1; } } catch (e) { log("  ⚠", KANAL[k].ad, gizle(e.message)); }
  if (yeni) await db.yaz(`yayin/${a}`, y); if (!y.ig && !y.fb) { delete Y[a]; if (gunFark(p.g) <= 2) log("⚠ Business Suite planı görünmüyor:", a); }
}

/* ---- sonuçlar: son 40 paylaşım ---- */
const say = o => (o && o.summary && o.summary.total_count) || 0, yeniYorum = {}, son30 = Object.entries(Y).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 40);
for (const [a, y] of son30) {
  const o = { t: Date.now() };
  if (y.ig && y.ig.id) try { const x = await meta(y.ig.id, { fields: "like_count,comments_count,comments.limit(20){id,text,username,timestamp,replies{username}}" }); Object.assign(o, { ib: x.like_count || 0, iy: x.comments_count || 0 }); try { for (const z of (await meta(y.ig.id + "/insights", { metric: "reach,saved,shares" })).data || []) o[{ reach: "ie", saved: "ik", shares: "ip" }[z.name]] = ((z.values || [])[0] || {}).value ?? (z.total_value || {}).value ?? 0; } catch { } for (const c of (x.comments || {}).data || []) if (IG && c.username !== IG.username && !((c.replies || {}).data || []).some(r => r.username === IG.username)) yeniYorum["i" + c.id] = { k: "Instagram", kim: c.username || "", m: String(c.text || "").slice(0, 300), t: Date.parse(c.timestamp) || Date.now(), link: y.ig.link || "", p: a }; } catch (e) { log("  ⚠ Instagram sonucu:", gizle(e.message)); }
  if (y.fb && y.fb.id) try { const x = await meta(y.fb.id, { fields: (y.fb.film ? "likes" : "reactions") + ".summary(true).limit(0),comments.summary(true).limit(20){id,message,created_time,from,permalink_url}" + (y.fb.film ? "" : ",shares") }); Object.assign(o, { fb: say(x.reactions || x.likes), fy: say(x.comments), fp: (x.shares || {}).count || 0 }); for (const c of (x.comments || {}).data || []) if ((c.from || {}).id !== S.id) yeniYorum["f" + c.id] = { k: "Facebook", kim: (c.from || {}).name || "", m: String(c.message || "").slice(0, 300), t: Date.parse(c.created_time) || Date.now(), link: c.permalink_url || y.fb.link || "", p: a }; } catch (e) { log("  ⚠ Facebook sonucu:", gizle(e.message)); }
  await db.yaz(`yayin/${a}/o`, o);
}
const eskiY = (await db.al("yorum")) || {}, yeniler = Object.keys(yeniYorum).filter(k => !eskiY[k.replace(/[.#$/[\]]/g, "_")]).length;
await db.yaz("yorum", Object.fromEntries(Object.entries(yeniYorum).sort((a, b) => b[1].t - a[1].t).slice(0, 40).map(([k, v]) => { k = k.replace(/[.#$/[\]]/g, "_"); return [k, { ...v, ...(eskiY[k] && eskiY[k].bak ? { bak: eskiY[k].bak } : {}) }]; })));
if (yeniler) log(`💬 ${yeniler} yeni yorum`);
const sonraki = T.find(p => p.g >= simdi.g && !tamam(p) && !siradakiler.includes(p)), kalan = T.filter(p => p.g > simdi.g).length;
await durum({ ok: !sorun, bagli: true, ig: !!IG, m: sorun || (ne ? "Yayınlandı: " + ne : ""), sonraki: sonraki ? { g: sonraki.g, id: sonraki.id, t: sonraki.t } : null, kalan }); if (kalan < 20) log(`⚠ Takvimde ${kalan} paylaşım kaldı; yenisi hazırlanmalı.`);
bit(sorun ? 1 : 0);
