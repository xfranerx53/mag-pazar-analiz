/* magambalaj.com/urunler — ürün adıyla arayanlar için içerik.
   EK   : sitedeki 8 ürün sayfasına ve ürün listesine eklenen bölümler (sayfanın kendisi sitede durur, worker yolda ekler)
   URUN : adıyla aranan ürünlerin kendi sayfaları (yalnız bu worker'da vardır)
   Yalnız onaylı bilgi yazılır (kaynak: mag-yonetim/katalog/OKU.md + katalog v29 + sitedeki tablolar).
   KURALLAR: magpack ruloda cm / kilo yok • rulo poşet baskısız • fiyat yok • "doğada çözünür" yok • müşteri adı yok • "doğru boyu / kalınlığı seçin" gibi öğretici dil yok
             • "üretenden alın" yok; kurumsal dil: "Siz isteyin, biz üretelim." • her sayfada iki numara da görünür. */
const p = (...a) => a.map(x => `<p>${x}</p>`).join(""), m = (...a) => `<div class="metin">${a.join("")}</div>`;
const ul = (...a) => `<ul class="duz">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const tb = (bas, sat, ad = "Tablo") => `<div class="tb" tabindex="0" role="region" aria-label="${ad}"><table><thead><tr>${bas.map(b => `<th scope="col">${b}</th>`).join("")}</tr></thead><tbody>${sat.map(s => `<tr>${s.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const L = (y, t) => `<a class="lk" href="${y.startsWith("/") ? y : "/urunler/" + y + "/"}">${t}</a>`;
const FIYAT = "Ölçü, kalınlık, malzeme, baskı rengi sayısı ve sipariş miktarına göre hesaplanır.";
const ULAS = "0212 652 66 45 numaralı telefondan ya da 0530 695 97 67 numaralı WhatsApp hattından bize ulaşabilirsiniz.";

/* fotoğraflar: aranabilir dosya adı → sitedeki görsel (g) ya da bu depodaki dosya (d) */
export const FOTO = {
  "manav-poseti": { d: 1, w: 1200, h: 900 }, "magpack-rulo-poset": { g: "rs3", w: 720, h: 720 }, "rulo-poset-koparma": { g: "rulok", w: 720, h: 720 }, "eko-rulo-poset": { g: "re2", w: 720, h: 720 },
  "hisir-poset-beyaz-atlet": { g: "a01" }, "baskili-atlet-poset": { g: "a08" }, "ekmek-poseti-ince-form": { g: "a14" }, "siyah-poset": { g: "t_siyah" }, "baskili-siyah-poset": { g: "t_siyahatlet" },
  "baskili-poset": { g: "m25" }, "kulplu-poset": { d: 1 }, "el-gecmeli-poset": { d: 1 }, "takviyeli-poset": { d: 1 },
  "palet-streci": { g: "s2" }, "el-streci": { g: "s1" }, "jumbo-palet-streci": { g: "s3" }, "gida-streci": { g: "s4" }, "endustriyel-gida-streci": { g: "s5" },
  "bakliyat-poseti": { g: "e1" }, "plast-kagit": { g: "e2" }, "kasa-torbasi": { g: "e3" }, "kasa-torbasi-firin": { g: "e9", w: 720, h: 720 }, "bardak-poseti": { g: "e4" }, "jelatin-poset": { g: "e5" }, "seffaf-jelatin-poset": { g: "e8", w: 720, h: 720 }, "agir-hizmet-torbasi": { g: "e6" },
  "koruklu-poset": { g: "t_koruklu" }, "durum-poseti": { g: "t_durum" }, "lavas-poseti": { g: "t_lavas" }, "cop-torbasi": { g: "t_cop" }, "tek-kullanimlik-onluk": { g: "t_onluk" },
  "naylon-torba": { d: 1 }, "kasap-vakum-poseti": { g: "v2p" }, "poset-imalati-silivri": { g: "tesis", genis: 1, w: 1600, h: 810 }
};
/* filmler: kendi YouTube kanalımız */
export const FILM = {
  kurumsal: { id: "y52Dn4k5Gpc", ad: "Mag Ambalaj tanıtım filmi", sn: 35, yatay: 1, p: "kurumsal-yatay" }, magpack: { id: "vFET0tndkTo", ad: "magpack rulo poşet filmi", sn: 20 }, baskili: { id: "RfgfOghjQpw", ad: "Markanıza özel baskılı poşet filmi", sn: 23 },
  vakum: { id: "RRzl1WBQogU", ad: "Gıda için vakum poşet filmi", sn: 17 }, strec: { id: "vi0L21Q5EmE", ad: "Palet ve gıda streci filmi", sn: 17 }, endustriyel: { id: "vgiVMZrAoUw", ad: "Endüstriyel poşet filmi", sn: 23 },
  atlet: { id: "lY7CJmKcrG4", ad: "Atlet poşet filmi", sn: 14, t: "2026-12-28T22:30:00+03:00" },
  bakliyat: { id: "PAaEdKaxOeg", ad: "Bakliyat ve kuruyemiş poşeti filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" },
  bantli: { id: "Sw5q34ofa2M", ad: "Bantlı poşet filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" },
  paletstreci: { id: "3qe-NNE-DAE", ad: "Palet streci filmi", sn: 15, t: "2026-12-28T22:30:00+03:00" },
  gidastreci: { id: "7-1HmuGPf7M", ad: "Gıda streci filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" },
  kasa: { id: "syX2ufs9vro", ad: "Kasa torbası filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" },
  bardak: { id: "5Y3I9LsKFsM", ad: "Bardak poşeti filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" },
  agir: { id: "hxDPphLSVAI", ad: "Ağır hizmet torbası filmi", sn: 13, t: "2026-12-28T22:30:00+03:00" }
};

/* ---------- sitedeki sayfalara eklenenler ---------- */
export const EK = {
"rulo-poset": {
  ad: "Rulo poşet", form: "Rulo poşet", baslik: "Rulo Poşet (Manav Poşeti) Toptan Üretim | Mag Ambalaj",
  aciklama: "magpack rulo poşet: market, manav, şarküteri ve fırın reyonları için HDPE rulo poşet. Standart ve EKO seri, üç boy, kolide 20 rulo. Siz isteyin, biz üretelim.",
  alt: { rs3: "magpack rulo poşet, Standart seri büyük boy, 20 ruloluk koli", rs2: "magpack rulo poşet, Standart seri orta boy, 20 ruloluk koli", rs1: "magpack rulo poşet, Standart seri küçük boy, 20 ruloluk koli", re3: "magpack EKO rulo poşet, büyük boy koli", re2: "magpack EKO rulo poşet, orta boy koli", re1: "magpack EKO rulo poşet, küçük boy koli", rulok: "Rulodan koparılan şeffaf manav poşeti" },
  foto: ["manav-poseti", "Manav tezgâhında rulo poşet ve içi sebze dolu manav poşeti"], film: "magpack", filmMetin: "Rulo poşetin reyondaki kullanımı ve magpack koli düzeni 20 saniyede.",
  bolum: [
    ["Rulo poşet nedir?", m(p("Rulo poşet, perfore çizgisinden tek tek koparılarak kullanılan ince market poşetidir. Reyonda rulo hâlinde durur, müşteri ihtiyacı kadar koparır, ürününü koyar ve aynı poşetle eve götürür. Sebze ve meyve reyonlarında kullanıldığı için <b>manav poşeti</b> adıyla da bilinir."), p("Mag Ambalaj rulo poşeti kendi markası <b>magpack</b> ile üretir. HDPE filmi kendi hatlarımızda çeker, Silivri’deki tesisimizde rulo hâline getirir ve kolileriz."))],
    ["Manav ve market reyonunda neden rulo poşet?", m(ul("<b>Az yer kaplar.</b> Tek rulo tezgâhın kenarında durur, dağılmaz.", "<b>Sıra hızlı ilerler.</b> Poşetler tek tek gelir, birbirine karışmaz.", "<b>İki kulpludur.</b> Müşteri ürünü aynı poşetle taşır.", "<b>Depoda düzenlidir.</b> Bütün boylarda her kolide 20 rulo bulunur."))],
    ["Rulo poşet çeşitlerimiz", tb(["Çeşit", "Malzeme", "Nerede kullanılır?"], [["magpack Standart (küçük, orta, büyük)", "HDPE", "Market ve manav reyonu, günlük tezgâh kullanımı"], ["magpack EKO (küçük, orta, büyük)", "HDPE", "Yoğun tüketimi olan market ve pazarlar için ekonomik seri"], ["Şarküteri rulo poşet", "PE", "Peynir, zeytin ve kuruyemiş tezgâhı"], ["Fırıncı rulo poşet", "HDPE, LDPE", "Ekmek ve unlu mamul"], ["Renkli rulo poşet", "HDPE, LDPE", "Oranj, krem ve mavi seçenekleriyle reyon ayrımı"]], "Rulo poşet çeşitleri")],
    ["Toptan rulo poşet siparişi nasıl verilir?", m(p("Seri, boy ve koli sayısını yazmanız yeterlidir. Kullandığınız rulonun fotoğrafını gönderirseniz magpack karşılığını söyleriz."), p("Marketler, toptancılar ve ambalaj bayileri koli bazında sipariş verebilir. " + ULAS))]
  ],
  sss: [["Rulo poşet ile manav poşeti aynı şey mi?", "Evet. Reyonda rulodan koparılan ince poşete iki ad da verilir."], ["Bir kolide kaç rulo var?", "magpack’in bütün boylarında her kolide 20 rulo bulunur."], ["Rulo poşet fiyatı neye göre belirlenir?", "Seri, boy ve koli sayısına göre teklif veriyoruz. Telefon, WhatsApp ya da bu sayfadaki form üzerinden isteyebilirsiniz."], ["Rulo poşete logo basılıyor mu?", "Rulo poşet baskısız üretilir. Logolu poşet için " + L("atlet-poset", "atlet poşet") + " ve " + L("baskili-poset", "baskılı poşet") + " sayfalarımıza bakabilirsiniz."], ["Manav reyonundaki poşet ücretli mi?", "Açık gıda için kullanılan, çift kat kalınlığı 15 mikronu geçmeyen ve 500×350 mm’den küçük poşet ücretsiz verilir. Ayrıntısı " + L("/rehber/poset-ucreti-2027/", "2027 poşet ücreti") + " sayfamızda."]],
  ilgili: ["hisir-poset", "ekmek-poseti", "bakliyat-poseti", "cop-torbasi"]
},
"atlet-poset": {
  ad: "Atlet poşet", form: "Atlet poşet", baslik: "Atlet Poşet: Baskılı ve Baskısız Market Poşeti | Mag Ambalaj",
  aciklama: "Baskılı ve baskısız atlet poşet üretimi. Hazır ölçüler 24×40, 27×50 ve 30×60 cm, özel ölçü yapılır. Market, fırın ve restoranlar için. Siz isteyin, biz üretelim.",
  alt: { a04: "Baskılı atlet poşet, restoran için yuvarlak logolu", a02: "Baskılı market poşeti, iki renk logolu", a06: "Baskılı atlet poşet, fırın için çok renkli", a08: "Baskılı atlet poşet, restoran için yeşil logolu", a12: "Baskılı atlet poşet, altın tonlu logolu", a01: "Baskısız beyaz atlet poşet, düz ağızlı", a10: "İhracat için baskılı atlet poşet", a14: "İnce form atlet poşet, fırınlar için baskılı ekmek poşeti", t_siyahatlet: "Baskılı siyah atlet poşet", a03: "Baskısız beyaz atlet poşet, dilli ağızlı", t_siyah: "Baskısız siyah atlet poşet" },
  film: "atlet", filmMetin: "Market, fırın ve lokantalar için; beyaz, siyah ya da renkli.",
  bolum: [
    ["Atlet poşet nedir?", m(p("Atlet poşet, iki sapı ve yan körükleriyle atlet biçiminde kesilen taşıma poşetidir. Marketten restorana kasada en çok kullanılan <b>market poşeti</b> budur. HDPE’den üretilen ince ve hışırtılı türüne " + L("hisir-poset", "hışır poşet") + " denir; LDPE olanı daha yumuşak ve parlaktır."))],
    ["Atlet poşet ölçüleri", tb(["Ölçü", "Sık kullanıldığı yer"], [["24×40 cm", "Eczane, büfe, tatlıcı, küçük paket"], ["27×50 cm", "Fırın, manav, bakkal, paket servis"], ["30×60 cm", "Süpermarket ve restoran"], ["20×35, 22×50, 24×45, 28×55, 42×57 cm", "Ürettiğimiz diğer örnek ölçüler"], ["Size özel", "En, körük, boy ve kalınlık siparişe göre belirlenir"]], "Atlet poşet ölçüleri")],
    ["Baskılı ya da baskısız atlet poşet", m(p("Baskılı siparişte işletme adınızı, logonuzu ve iletişim bilginizi 4 renge kadar basıyoruz. Zemin beyaz, siyah ya da kurumsal renginizde olabilir."), ul("<b>Baskılı atlet poşet:</b> en az 200 kg", "<b>Baskısız atlet poşet:</b> en az 20 kg", "<b>Teslim:</b> baskı onayından sonra ortalama 10–15 iş günü"))],
    ["Toptan atlet poşet siparişi", m(p("Ölçüyü, rengi, baskılı mı baskısız mı istediğinizi ve kilo miktarını iletin; size özel fiyatı ve teslim süresini yazalım. " + ULAS))]
  ],
  sss: [["Atlet poşetin kilosunda kaç adet çıkar?", "Ölçüye, kalınlığa ve malzemeye göre değişir. " + L("/rehber/kac-kilo-poset-lazim/", "Kilo ve adet hesaplayıcımızla") + " kendi ölçünüzü hesaplayabilirsiniz."], ["Atlet poşet fiyatı neye göre belirlenir?", FIYAT], ["En az kaç kilo sipariş verebilirim?", "Baskılı atlet poşette 200 kg, baskısızda 20 kg."], ["Market poşeti kaç mikron olmalı?", "Ücrete tabi taşıma poşetinde çift kat kalınlık en az 40 mikrondur. Kurallar " + L("/rehber/poset-ucreti-2027/", "2027 poşet ücreti") + " sayfamızda."], ["Baskıyı üretimden önce görüyor muyum?", "Evet. Tasarım poşete yerleştirilir, onayınız alınmadan baskıya geçilmez."]],
  ilgili: ["hisir-poset", "baskili-poset", "siyah-poset", "ekmek-poseti"]
},
"magaza-poseti": {
  ad: "Mağaza poşeti", form: "Mağaza poşeti", baslik: "Mağaza Poşeti: Baskılı Kulplu ve El Geçmeli | Mag Ambalaj",
  aciklama: "Baskılı mağaza poşeti üretimi: kulplu, el geçmeli ve takviyeli poşet. 4 renge kadar baskı, size özel ölçü ve renk. Siz isteyin, biz üretelim.",
  alt: { m11: "Baskılı kulplu mağaza poşeti, turuncu zeminli", m05: "Baskılı kulplu mağaza poşeti, gri", m07: "Baskılı kulplu mağaza poşeti, beyaz ve altın tonlu", m01: "Baskılı kulplu mağaza poşeti, siyah, kırmızı kulplu", m15: "Baskılı takviyeli mağaza poşeti, beyaz", m25: "Baskılı el geçmeli poşet, çok renkli desenli", m03: "Baskılı kulplu butik poşeti, krem desenli", m09: "Baskılı kulplu poşet, beyaz, kırmızı kulplu", m13: "Baskılı yatay kulplu poşet, turuncu kulplu", m21: "Baskılı yatay kulplu poşet, siyah kulplu", m17: "Baskılı el geçmeli poşet, kırmızı" },
  film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.",
  bolum: [
    ["Mağaza poşeti çeşitleri", tb(["Model", "Malzeme", "Örnek ölçüler (cm)", "Özelliği"], [[L("kulplu-poset", "Kulplu poşet"), "HDPE, LDPE, MDPE", "40×32, 45×43, 50×38, 55×46, 60×48, 68×50", "Ağza kaynaklı kulp, elde ve kolda taşınır"], [L("el-gecmeli-poset", "El geçmeli poşet"), "HDPE", "22,5×30, 33×40, 40×50", "Kulp yeri kesilmiş, düz ve sade"], [L("takviyeli-poset", "Takviyeli poşet"), "LDPE", "40×50", "El yeri ek film katıyla güçlendirilmiş"], ["Büzgü ipli ve şeritli poşet", "Siparişe göre", "Size özel", "Ağzı iple kapanan ya da şeritli modeller"]], "Mağaza poşeti çeşitleri")],
    ["Butik ve mağazalar için baskılı poşet", m(p("Mağaza poşeti müşterinin elinde sokağa çıkar ve defalarca kullanılır. Zemin rengini, kulp rengini, mat ya da parlak görünümü ve baskıyı markanızın kimliğine göre üretiyoruz."), ul("4 renge kadar baskı; altın ve gümüş yaldız dahil", "Pantone koduna göre kurumsal renk", "Baskıdan önce tasarım onayı", "Baskılı siparişte en az 200 kg"))],
    ["Sipariş için neler gerekir?", m(p("Model, en ve boy, zemin rengi, logonuz ve yaklaşık miktar yeterlidir. Logonun vektörel dosyası (AI, EPS ya da PDF) en net sonucu verir. " + ULAS))]
  ],
  sss: [["Mağaza poşeti fiyatı neye göre belirlenir?", FIYAT], ["En az sipariş miktarı nedir?", "Baskılı mağaza poşetinde 200 kg’dır. Adet karşılığı ölçüye ve kalınlığa göre değişir."], ["Kaç günde teslim ediyorsunuz?", "Tasarım onayından sonra ortalama 10–15 iş günü."], ["Baskısız mağaza poşeti var mı?", "Takviyeli poşet baskısız da üretilir. Kulplu ve el geçmeli modeller baskılıdır."]],
  ilgili: ["kulplu-poset", "el-gecmeli-poset", "takviyeli-poset", "baskili-poset"]
},
"torba": {
  ad: "Torba", form: "Torba", baslik: "Ambalaj Torbası: Körüklü, Dürüm, Lavaş, Çöp | Mag Ambalaj",
  aciklama: "Düz ve körüklü ambalaj torbası, dürüm poşeti, bantlı lavaş poşeti, OPP ve CPP torba, çöp torbası üretimi. Ölçünüzü yazın, siz isteyin, biz üretelim.",
  alt: { t_durum: "Baskılı dürüm poşeti", t_lavas: "Bantlı lavaş poşeti, baskılı", t_koruklu: "Şeffaf yan körüklü torba", t_cop: "Siyah çöp torbası rulosu", t_onluk: "Tek kullanımlık plastik önlük", t_siyahatlet: "Baskılı siyah atlet torba", t_siyah: "Baskısız siyah torba" },
  bolum: [
    ["Torba çeşitleri ve malzemeleri", tb(["Torba", "Malzeme", "Kullanım"], [[L("naylon-torba", "Düz naylon torba"), "HDPE, LDPE, MDPE", "Ürün, yedek parça, tekstil"], [L("koruklu-poset", "Körüklü torba"), "HDPE, LDPE, MDPE", "Hacimli ürün, koli içi"], [L("durum-poseti", "Dürüm poşeti"), "HDPE", "Dürüm, tantuni, çiğ köfte"], [L("lavas-poseti", "Bantlı lavaş poşeti"), "HDPE", "Lavaş ve yufka"], [L("cop-torbasi", "Çöp torbası"), "PE", "Atık toplama"], [L("jelatin-poset", "OPP torba"), "OPP", "Cam gibi berrak vitrin paketi"], ["CPP torba", "CPP", "Baskılı gıda ve tekstil paketi"], [L("tek-kullanimlik-onluk", "Tek kullanımlık önlük"), "Plastik film", "Mutfak ve hijyen"]], "Torba çeşitleri")],
    ["Ölçünüze göre torba üretimi", m(p("Torbayı ürününüzün enine, körüğüne ve boyuna göre kesiyoruz. Film şeffaf, beyaz, siyah ya da renkli olabilir. Körüklü torbada 42+15+15×42, 55+10+10×55, 62+20+20×50 ve 74+14+14×110 cm ürettiğimiz örnek ölçülerdir."), p("Elinizde örnek bir torba varsa yanına cetvel koyup fotoğrafını göndermeniz yeterlidir. " + ULAS))]
  ],
  sss: [["Naylon torba ile poşet arasında ne fark var?", "Torba, sapı olmayan düz ya da körüklü pakettir; ürün koymak ve paketlemek için kullanılır. Poşet saplı ya da kulplu olur, elde taşınır."], ["Torba fiyatı neye göre belirlenir?", FIYAT], ["Torbaya baskı yapılıyor mu?", "Düz ve körüklü torba, dürüm poşeti, lavaş poşeti ve CPP torba baskılı üretilebilir. OPP torba ve kasa torbası baskısızdır."]],
  ilgili: ["naylon-torba", "koruklu-poset", "durum-poseti", "lavas-poseti", "cop-torbasi", "tek-kullanimlik-onluk"]
},
"bantli-poset": {
  film: "bantli", filmMetin: "Tekstil ve e-ticaret için, makine gerekmeden kapanan poşet.",
  ad: "Bantlı poşet", form: "Bantlı poşet", baslik: "Bantlı Poşet: Yapışkanlı Şeffaf Tekstil Poşeti | Mag Ambalaj",
  aciklama: "Yapışkan bantlı kapaklı poşet: şeffaf ya da markanızın deseniyle baskılı. Tişört, iç giyim, aksesuar ve e-ticaret paketlemesi için. Siz isteyin, biz üretelim.",
  alt: { b1: "Baskılı bantlı poşet, tüm yüzey desenli", b2: "Şeffaf bantlı poşet, yapışkan kapaklı", e5: "Yapışkanlı jelatin poşet, tekstil paketinde", e8: "Şeffaf jelatin poşet, küçük üründe" },
  bolum: [
    ["Bantlı poşet nedir?", m(p("Bantlı poşet, kapağında yapışkan şerit bulunan pakettir. Ürün içine konur, koruyucu şerit kaldırılır, kapak katlanıp bastırılır. Kapatmak için makine ya da ayrıca bant gerekmez."), p("Yapışkanlı poşet, bantlı tekstil poşeti ve bantlı naylon poşet aynı ürünün farklı adlarıdır."))],
    ["Nerelerde kullanılır?", m(ul("<b>Tekstil:</b> tişört, gömlek, iç giyim, çorap", "<b>Aksesuar:</b> atkı, şal, takı, küçük ürün", "<b>Kırtasiye:</b> basılı malzeme, kartpostal, defter", "<b>E-ticaret:</b> koli içinde ürün koruma ve düzen"))],
    ["Malzeme ve ölçü", tb(["Seçenek", "Açıklama"], [["HDPE", "Baskılı ya da baskısız, hafif ve dayanıklı"], ["OPP", "Cam gibi berrak; ürün olduğu gibi görünür (" + L("jelatin-poset", "jelatin poşet") + ")"], ["Örnek ölçü", "33×45 cm, 5 cm kapak"], ["Özel ölçü", "En, boy ve kapak payı ürününüze göre belirlenir"]], "Bantlı poşet malzeme ve ölçü")]
  ],
  sss: [["Bantlı poşette ölçü nasıl yazılır?", "En × boy + kapak olarak yazılır. Örnek: 33×45+5 cm."], ["Bantlı poşete logo basılıyor mu?", "Evet. Markanızın deseni bütün yüzeye basılabilir."], ["Bantlı poşet fiyatı neye göre belirlenir?", FIYAT]],
  ilgili: ["jelatin-poset", "lavas-poseti", "naylon-torba", "baskili-poset"]
},
"strec-film": {
  ad: "Streç film", form: "Streç film", baslik: "Streç Film: Palet Streci ve Gıda Streci | Mag Ambalaj",
  aciklama: "Palet streci 17 ve 23 mikron, 300 m rulo; gıda streci 8 ve 9 mikron, 45 cm × 1500 m. El, makine ve jumbo streç üretimi. Siz isteyin, biz üretelim.",
  alt: { s1: "El streci, elle palet sarma için", s2: "Süperpower makine streci, palet üzerinde", s3: "Jumbo palet streci rulosu", s4: "Rulo gıda streci, çoklu paket", s5: "Endüstriyel gıda streci, 45 cm × 1500 m" },
  film: "strec", filmMetin: "Palet ve gıda streci 17 saniyede.",
  bolum: [
    ["Streç film nedir?", m(p("Streç film, gerildiğinde uzayan ve kendi üzerine tutunan ince PE filmdir. Ayrıca bant ya da yapıştırıcı istemez. İki ana türü vardır: yükü sabitleyen " + L("palet-streci", "palet streci") + " ve yiyeceği kapatan " + L("gida-streci", "gıda streci") + "."))],
    ["Streç film çeşitlerimiz", tb(["Çeşit", "Kalınlık", "Rulo", "Kullanım"], [["Palet streci", "17 mikron", "300 m", "Hafif ve orta yükler; elle ya da makineyle"], ["Süperpower palet streci", "23 mikron", "300 m", "Ağır, köşeli ve yüksek paletler"], ["Jumbo streç", "Siparişe göre", "Jumbo", "Gün boyu paketleme yapan tesisler"], ["Gıda streci", "8 ve 9 mikron", "45 cm × 1500 m", "Market, kasap, şarküteri ve mutfak"]], "Streç film çeşitleri")],
    ["Depo, sevkiyat ve gıda işletmeleri için", m(p("Palet streci kolileri bir arada tutar, sevkiyatta toz ve nemden korur. Gıda streci tabak ve tepsiyi kapatır, ürünü görünür tutar. Farklı en, kalınlık ve metre için siparişe göre üretim yapıyoruz. " + ULAS))]
  ],
  sss: [["Streç film kaç mikron?", "Palet strecimiz 17 ve 23 mikron, gıda strecimiz 8 ve 9 mikrondur. Farklı kalınlıklar siparişe göre üretilir."], ["Streç film fiyatı neye göre belirlenir?", "Türü, kalınlığı, rulo ölçüsü ve sipariş miktarına göre teklif veriyoruz."], ["Streç film kaç metre?", "Palet streci 300 metre, gıda streci 1500 metre rulodur."]],
  ilgili: ["palet-streci", "gida-streci", "agir-hizmet-torbasi", "kasa-torbasi"]
},
"endustriyel-poset": {
  ad: "Endüstriyel poşet", form: "Endüstriyel poşet", baslik: "Endüstriyel Poşet: Bakliyat, Kasa, Bardak | Mag Ambalaj",
  aciklama: "Bakliyat poşeti, kasa torbası, bardak poşeti, jelatin poşet, plast kağıt ve ağır hizmet torbası. İstediğiniz ölçüde. Siz isteyin, biz üretelim.",
  alt: { e1: "Şeffaf bakliyat poşeti, yan körüklü", e2: "Plast kağıt, düz kesim şeffaf PE tabaka", e3: "Kasa torbası, plastik kasa içi astar", e4: "Bardak poşeti, karton bardak paketi", e5: "Yapışkanlı jelatin poşet", e6: "Ağır hizmet torbası, kalın PE, yan körüklü", e9: "Fırın kasasında kasa torbası", e7: "Bardak poşeti, baskılı bardak paketi", e8: "Şeffaf jelatin poşet, küçük üründe", e10: "İstiflenmiş plast kağıt" },
  film: "endustriyel", filmMetin: "Malzemesini, biçimini ve ölçüsünü işinize göre belirliyoruz.",
  bolum: [
    ["Ne paketliyorsunuz?", tb(["Ürününüz", "Poşet", "Özelliği"], [["Bakliyat, makarna, kuruyemiş", L("bakliyat-poseti", "Bakliyat poşeti"), "Yan körüklü, dik durur, şeffaf"], ["Meyve, sebze, ekmek, parça kasası", L("kasa-torbasi", "Kasa torbası"), "Kasa ve koli içini temiz tutar"], ["Karton ve plastik bardak", L("bardak-poseti", "Bardak poşeti"), "Bardak ve kapak kolonuna göre"], ["Et, balık, peynir arası", L("plast-kagit", "Plast kağıt"), "Düz kesim şeffaf tabaka"], ["Tekstil, hediyelik, kırtasiye", L("jelatin-poset", "Jelatin poşet"), "Berrak PP, bantlı"], ["Ağır ve hacimli yük", L("agir-hizmet-torbasi", "Ağır hizmet torbası"), "Kalın PE, yan körüklü"]], "Ürüne göre endüstriyel poşet")],
    ["Paketleme hattınıza göre üretim", m(p("Endüstriyel poşette ölçü, ürünün kendisinden çıkar. En, körük, boy ve kalınlığı paketleme şeklinize göre belirliyor, aynı ölçüyü sonraki siparişlerinizde aynen üretiyoruz."), p("Ürün örneğinizi ya da kullandığınız poşetin fotoğrafını gönderin. " + ULAS))]
  ],
  sss: [["Endüstriyel poşet hangi ölçülerde üretilir?", "Sabit ölçü listesi yoktur; en, körük, boy ve kalınlık siparişe göre belirlenir."], ["Endüstriyel poşet fiyatı neye göre belirlenir?", FIYAT]],
  ilgili: ["bakliyat-poseti", "kasa-torbasi", "bardak-poseti", "jelatin-poset", "plast-kagit", "agir-hizmet-torbasi"]
},
"vakum-poset": {
  ad: "Vakum poşet", form: "Vakum poşet", baslik: "Vakum Poşeti: PA/PE Gıda Vakum Poşeti Toptan | Mag Ambalaj",
  aciklama: "Şeffaf PA/PE vakum poşeti: 18×22 cm’den 45×70 cm’ye hazır ölçüler ve özel ölçü. Et, şarküteri, peynir ve kuru gıda için. Siz isteyin, biz üretelim.",
  alt: { v2p: "Et için şeffaf vakum poşeti", v1p: "Kuruyemiş ve şarküteri için vakum poşeti", v3p: "Sebze ve hazır karışım için vakum poşeti" },
  film: "vakum", filmMetin: "Et, şarküteri ve kuru gıda için vakum poşeti.",
  bolum: [
    ["Vakum poşeti nedir?", m(p("Vakum poşeti, içindeki hava alındıktan sonra ağzı kaynatılarak kapatılan çok katlı gıda poşetidir. PA (poliamid) katmanı hava geçişini azaltır ve delinmeye direnç verir, PE katmanı kaynağın tutmasını sağlar. Film şeffaftır, ürün olduğu gibi görünür."))],
    ["Vakum poşeti ölçüleri", tb(["Kullanım", "Hazır ölçüler (cm)"], [["Dilimli şarküteri, peynir, kuruyemiş", "18×22, 20×25, 20×30"], ["Parça et, tavuk, balık", "25×35, 27×37, 30×40, 30×45"], ["Büyük parça ve toplu paket", "35×50, 40×60, 45×45, 45×65, 45×70"], ["Uzun ürün (sucuk, pastırma, fileto)", "30×70"], ["Listede olmayan ölçü", "En × boy, kalınlık ve adet yazmanız yeterli"]], "Vakum poşeti ölçüleri")],
    ["Nasıl kullanılır?", m(ul("<b>Doldurun.</b> Ağızda kaynak payı bırakın.", "<b>Havasını alın.</b> Vakum makinesi havayı boşaltır.", "<b>Kaynatın.</b> Ağız kapanır, ürün sıkı ve düzgün durur."), p("Vakum paket soğuk zincirin yerini tutmaz; ürün kendi saklama sıcaklığında muhafaza edilir."))],
    ["Kasap, şarküteri ve gıda üreticileri için", m(p("Vakum poşetini adet bazında, istediğiniz ölçüde üretiyoruz. Tesisimiz ISO 22000 gıda güvenliği yönetim sistemi belgelidir. " + ULAS))]
  ],
  sss: [["Vakum poşeti kaç mikron?", "Standart kalınlığımız 80 mikrondur; farklı kalınlıklar siparişe göre üretilir. Malzeme PA/PE çok katlı filmdir."], ["Vakum poşeti fiyatı neye göre belirlenir?", "Ölçü, kalınlık ve adede göre teklif veriyoruz."], ["Özel ölçü vakum poşeti yapıyor musunuz?", "Evet. En ve boyu yazmanız yeterli."], ["Vakum poşetine baskı yapılıyor mu?", "Vakum poşetimiz şeffaf ve baskısızdır; etiketinizi üzerine yapıştırabilirsiniz."]],
  ilgili: ["gida-streci", "plast-kagit", "bakliyat-poseti", "jelatin-poset"]
}
};

/* ---------- adıyla aranan ürünler ---------- */
export const URUN = [
{ yol: "poset-imalati", ust: "", ad: "Poşet imalatı", ozet: "Film, baskı, kesim ve sevkiyat tek tesiste", form: "Diğer", film: "kurumsal", filmMetin: "Tesisimiz ve ürünlerimiz 35 saniyede.",
  baslik: "Poşet İmalatı: İstanbul’da Toptan Poşet Üretimi | Mag Ambalaj", h1: "Poşet imalatı",
  aciklama: "1993’ten beri poşet imalatı: HDPE ve LDPE film, 4 renge kadar baskı, kesim ve sevkiyat Silivri’deki tesisimizde. Yurt içine ve ihracata üretim.",
  lead: "1993’ten beri plastik sektöründeyiz. Filmi çekiyor, baskıyı yapıyor, poşeti kesiyor ve kolileyip gönderiyoruz; hepsi Silivri’deki tesisimizde.",
  foto: "poset-imalati-silivri", alt: "Mag Ambalaj poşet imalat tesisi, Silivri İstanbul",
  spec: [["Tesis", "4.000 m² kapalı, 3.000 m² açık alan"], ["Yer", "Silivri, İstanbul"], ["Belgeler", "ISO 9001, ISO 14001, ISO 22000"], ["Baskı", "4 renge kadar"], ["Pazar", "Yurt içi ve başta Avrupa olmak üzere ihracat"]],
  bolum: [
    ["Poşet nasıl üretiliyor?", `<ol class="steps"><li><h3>Film</h3><p>HDPE ve LDPE filmini istenen en, renk ve kalınlıkta kendi hatlarımızda çekiyoruz.</p></li><li><h3>Baskı</h3><p>Onayladığınız tasarımı 4 renge kadar basıyoruz.</p></li><li><h3>Kesim</h3><p>Rulo, atlet, kulplu poşet ve torba olarak kesiyoruz.</p></li><li><h3>Sevkiyat</h3><p>Kolileyip yurt içine ve yurt dışına gönderiyoruz.</p></li></ol>`],
    ["Ürettiğimiz poşet ve torbalar", tb(["Grup", "Ürünler"], [["Market ve manav", L("rulo-poset", "rulo poşet") + ", " + L("atlet-poset", "atlet poşet") + ", " + L("hisir-poset", "hışır poşet") + ", " + L("ekmek-poseti", "ekmek poşeti")], ["Mağaza", L("kulplu-poset", "kulplu poşet") + ", " + L("el-gecmeli-poset", "el geçmeli poşet") + ", " + L("takviyeli-poset", "takviyeli poşet") + ", " + L("bantli-poset", "bantlı poşet")], ["Gıda", L("vakum-poset", "vakum poşeti") + ", " + L("bakliyat-poseti", "bakliyat poşeti") + ", " + L("durum-poseti", "dürüm poşeti") + ", " + L("lavas-poseti", "lavaş poşeti") + ", " + L("gida-streci", "gıda streci")], ["Sanayi ve depo", L("palet-streci", "palet streci") + ", " + L("kasa-torbasi", "kasa torbası") + ", " + L("agir-hizmet-torbasi", "ağır hizmet torbası") + ", " + L("koruklu-poset", "körüklü torba")]], "Ürettiğimiz poşet ve torbalar")],
    ["Toptancı, market zinciri ve markalarla çalışma", m(p("Ambalaj toptancıları, zincir marketler, gıda üreticileri ve kendi markasıyla poşet satan firmalar için üretim yapıyoruz. Tekrar siparişte aynı ölçü, film rengi ve baskı esas alınır."), p(ULAS))]
  ],
  sss: [["En az kaç kilo poşet ürettirebilirim?", "Baskılı siparişte 200 kg, baskısız atlet poşette 20 kg. Diğer ürünlerde miktar ölçüye göre belirlenir."], ["Üretim kaç gün sürüyor?", "Tasarım onayından sonra ortalama 10–15 iş günü."], ["İstanbul dışına gönderiyor musunuz?", "Evet. Yurt içine ve yurt dışına sevkiyat yapıyoruz."], ["Poşet imalathaneniz nerede?", "Cumhuriyet Mah. Meclis Cad. No:62, Silivri / İstanbul. Pazartesi–Cuma 08:30–18:00 arasında çalışıyoruz; gelmeden önce aramanızı rica ederiz."]],
  ilgili: ["baskili-poset", "hisir-poset", "palet-streci", "naylon-torba"] },

{ yol: "baskili-poset", ust: "magaza-poseti", ad: "Baskılı poşet", ozet: "Logonuz, renginiz ve ölçünüzle", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.",
  baslik: "Baskılı Poşet İmalatı: Logolu Poşet Üretimi | Mag Ambalaj", h1: "Baskılı poşet",
  aciklama: "Logolu ve baskılı poşet imalatı: atlet, kulplu, el geçmeli, takviyeli, bantlı. 4 renge kadar baskı, 200 kg’dan başlayan sipariş, üretimden önce tasarım onayı.",
  lead: "İşletmenizin adı, logosu ve renkleri poşetinizde. Siz tasarımınızı gönderin, biz filmi çekip basalım ve ölçünüze göre keselim.",
  foto: "baskili-poset", alt: "Çok renkli baskılı poşet örneği",
  spec: [["Baskı", "En fazla 4 renk; altın ve gümüş yaldız dahil"], ["Film rengi", "Beyaz, siyah, krem, kırmızı, mavi, sarı ve kurumsal renginiz"], ["En az sipariş", "200 kg"], ["Teslim", "Onaydan sonra ortalama 10–15 iş günü"], ["Onay", "Tasarım baskıdan önce onayınıza sunulur"]],
  bolum: [
    ["Hangi poşetlere baskı yapıyoruz?", tb(["Poşet", "Kimler kullanıyor?"], [[L("atlet-poset", "Baskılı atlet poşet"), "Market, fırın, restoran, eczane"], [L("kulplu-poset", "Baskılı kulplu poşet"), "Giyim, ayakkabı ve ev ürünleri mağazaları"], [L("el-gecmeli-poset", "Baskılı el geçmeli poşet"), "Butik, eczane, kitap ve hediyelik"], [L("takviyeli-poset", "Baskılı takviyeli poşet"), "Mağaza ve fuar"], [L("bantli-poset", "Baskılı bantlı poşet"), "Tekstil markaları ve e-ticaret"], [L("durum-poseti", "Baskılı dürüm") + " ve " + L("lavas-poseti", "lavaş poşeti"), "Dürümcü, çiğ köfteci ve unlu mamul üreticileri"]], "Baskı yapılan poşetler")],
    ["Baskı dosyası nasıl olmalı?", m(ul("Vektörel dosya en net sonucu verir: AI, EPS ya da PDF.", "Yazılar çizgiye çevrilmiş olmalıdır.", "Kurumsal renk için Pantone kodunu ekleyin.", "Vektörel dosyanız yoksa elinizdeki en büyük görseli gönderin; birlikte bakalım."))],
    ["Siparişten teslimata", m(p("Ürünü, ölçüyü, renk sayısını ve miktarı iletirsiniz. Fiyatı ve teslim süresini yazarız. Tasarımı poşete yerleştirip onayınıza sunarız. Onaydan sonra film, baskı ve kesim tesisimizde tamamlanır."), p("Adım adım anlatım için " + L("/rehber/baskili-poset-nasil-yaptirilir/", "baskılı poşet yaptırma rehberine") + " bakabilirsiniz. " + ULAS))]
  ],
  sss: [["Baskılı poşet fiyatı neye göre belirlenir?", FIYAT], ["200 kilo poşet kaç adet eder?", "Ölçüye ve kalınlığa göre değişir; " + L("/rehber/kac-kilo-poset-lazim/", "hesaplayıcımızla") + " kendi ölçünüzü görebilirsiniz."], ["Rulo poşete baskı yapılıyor mu?", "Hayır, rulo poşet baskısız üretilir."], ["Poşetin iki yüzüne farklı baskı olur mu?", "Olur. Ücrete tabi poşette bir yüze Sıfır Atık logosu ve slogan, diğer yüze markanız gelebilir."]],
  ilgili: ["kulplu-poset", "el-gecmeli-poset", "takviyeli-poset", "durum-poseti"] },

{ guncel: "2026-12-28", film: "atlet", filmMetin: "Market, fırın ve lokantalar için atlet poşet.", yol: "hisir-poset", ust: "atlet-poset", ad: "Hışır poşet", ozet: "HDPE, ince ve sağlam", form: "Atlet poşet",
  baslik: "Hışır Poşet: Toptan HDPE Atlet Poşet Üretimi | Mag Ambalaj", h1: "Hışır poşet",
  aciklama: "Hışır poşet üretimi: HDPE atlet poşet, beyaz, siyah ve renkli. 24×40, 27×50, 30×60 cm ve özel ölçü. Baskısız 20 kg, baskılı 200 kg’dan başlayan sipariş.",
  lead: "Dokununca hışırdadığı için bu adı alan HDPE atlet poşet. İncedir, hafiftir ve ağırlığına göre yüksek yük taşır.",
  foto: "hisir-poset-beyaz-atlet", alt: "Beyaz hışır poşet, baskısız HDPE atlet poşet",
  spec: [["Malzeme", "HDPE (yüksek yoğunluklu polietilen)"], ["Hazır ölçüler", "24×40, 27×50 ve 30×60 cm"], ["Renk", "Beyaz, siyah ve renkli"], ["Baskı", "Baskılı veya baskısız"], ["En az sipariş", "Baskısız 20 kg, baskılı 200 kg"]],
  bolum: [
    ["Hışır poşet nedir?", m(p("Hışır poşet, HDPE filmden kesilen saplı market poşetidir. Mat görünümlü ve hışırtılıdır. Aynı yükü daha ince filmle taşıdığı için kilo başına daha çok adet çıkar; bu yüzden market, pazar, manav ve paket serviste en çok tercih edilen poşettir."), p("Daha yumuşak ve parlak doku isteyen işletmeler için aynı ölçüler LDPE filmden de üretilir."))],
    ["Hışır poşet boyları", tb(["Boy", "Ölçü", "Örnek kullanım"], [["Küçük boy", "24×40 cm", "Bakkal, büfe, eczane"], ["Orta boy", "27×50 cm", "Fırın, manav, paket servis"], ["Büyük boy", "30×60 cm", "Süpermarket, toptan gıda"], ["Özel boy", "Siparişe göre", "En, körük, boy ve kalınlık size göre"]], "Hışır poşet boyları")],
    ["Toptan hışır poşet", m(p("Filmi kendi hatlarımızda çektiğimiz için ölçü, renk ve kalınlık siparişe göre belirlenir. Baskısız siparişte 20 kg, baskılı siparişte 200 kg ile başlayabilirsiniz. " + ULAS))]
  ],
  sss: [["Hışır poşet ile naylon poşet farkı nedir?", "Hışır poşet HDPE’dir; ince, mat ve hışırtılıdır. Naylon poşet denince genellikle LDPE anlaşılır; daha yumuşak, parlak ve esnektir. Ayrıntısı " + L("/rehber/hdpe-ldpe-farki/", "HDPE ve LDPE farkı") + " yazımızda."], ["Hışır poşet kilo fiyatı neye göre değişir?", "Ölçü, kalınlık, renk, baskı ve sipariş miktarına göre değişir."], ["1 kilo hışır poşet kaç adettir?", "24×40 cm ince poşette kiloda yüzlerce adet çıkar; kesin sayı kalınlığa bağlıdır. " + L("/rehber/kac-kilo-poset-lazim/", "Hesaplayıcıyla") + " kendi ölçünüze bakabilirsiniz."]],
  ilgili: ["siyah-poset", "ekmek-poseti", "baskili-poset", "naylon-torba"] },

{ guncel: "2026-12-28", film: "atlet", filmMetin: "Fırın, market ve lokantalar için atlet poşet.", yol: "ekmek-poseti", ust: "atlet-poset", ad: "Ekmek poşeti", ozet: "Fırınlar için ince form ve rulo", form: "Atlet poşet",
  baslik: "Ekmek Poşeti: Fırınlar için Baskılı ve Rulo | Mag Ambalaj", h1: "Ekmek poşeti",
  aciklama: "Fırın ve unlu mamul işletmeleri için ekmek poşeti: ince form atlet, fırıncı rulo ve fırın kasası torbası. Baskılı ya da düz, size özel ölçüde.",
  lead: "Ekmek ve simit için ince ve uzun kesilen saplı poşet, tezgâh için fırıncı rulo ve kasa için iç torba. Fırınınızın üç poşeti tek yerden.",
  foto: "ekmek-poseti-ince-form", alt: "Fırınlar için ince form baskılı ekmek poşeti",
  spec: [["Biçim", "İnce form atlet, rulo ya da kasa torbası"], ["Malzeme", "HDPE, LDPE"], ["Örnek ölçüler", "20×35, 22×50 ve 24×45 cm"], ["Baskı", "4 renge kadar ya da baskısız"], ["En az sipariş", "Baskısız 20 kg, baskılı 200 kg"]],
  bolum: [
    ["Fırınlar için poşet çeşitleri", tb(["Poşet", "Kullanım"], [["İnce form atlet poşet", "Ekmek, baget ve simit; ürün poşetin içinde dik durur"], ["Fırıncı rulo poşet", "Tezgâhta tek tek koparılır, poğaça ve kurabiye için"], [L("kasa-torbasi", "Fırın kasası torbası"), "Kasanın içine serilir; ekmek kasaya değmez, kırıntı torbada kalır"]], "Fırın poşetleri")],
    ["Fırınınızın adı poşette", m(p("Mahallenizde her gün elden ele dolaşan poşete fırınınızın adını, telefonunu ve logosunu basıyoruz. Baskıdan önce tasarımı görür, onaylarsınız."), p(ULAS))]
  ],
  sss: [["Ekmek poşeti hangi ölçüde olur?", "22×50 cm sık çalıştığımız ince formdur. Ekmeğinizin boyunu yazarsanız ölçüyü ona göre üretiriz."], ["Ekmek poşeti fiyatı neye göre belirlenir?", FIYAT], ["Bu poşetler fırında pişirme için mi?", "Hayır. Ekmeği taşımak ve korumak içindir; fırında pişirmeye uygun değildir."]],
  ilgili: ["hisir-poset", "kasa-torbasi", "baskili-poset", "lavas-poseti"] },

{ guncel: "2026-12-28", film: "atlet", filmMetin: "Beyaz, siyah ya da renkli atlet poşet.", yol: "siyah-poset", ust: "atlet-poset", ad: "Siyah poşet", ozet: "İçini göstermeyen atlet poşet ve torba", form: "Atlet poşet",
  baslik: "Siyah Poşet: Atlet, Torba ve Kulplu, Toptan | Mag Ambalaj", h1: "Siyah poşet",
  aciklama: "Siyah poşet üretimi: içini göstermeyen siyah atlet poşet, siyah torba ve siyah kulplu mağaza poşeti. Baskısız ya da altın tonlu baskılı, size özel ölçüde.",
  lead: "İçindekini göstermeyen siyah film; baskısız atlet poşet ve torbada sade, yaldız baskılı mağaza poşetinde şık durur.",
  foto: "siyah-poset", alt: "Baskısız siyah poşet", foto2: ["baskili-siyah-poset", "Altın tonlu baskılı siyah atlet poşet"],
  spec: [["Çeşitler", "Atlet poşet, düz torba, kulplu poşet, çöp torbası"], ["Malzeme", "HDPE, LDPE"], ["Görünüm", "İçini göstermez"], ["Baskı", "Baskısız; altın, gümüş ve beyaz baskı seçeneği"], ["Ölçü", "Hazır ölçüler ve size özel"]],
  bolum: [
    ["Siyah poşet nerede kullanılır?", m(ul("<b>Market ve eczane:</b> ürünün görünmemesi istenen satışlar", "<b>Mağaza ve butik:</b> siyah zemin üzerine altın ya da gümüş yaldız logo", "<b>Depo ve sanayi:</b> ışık almaması gereken parça ve ürünler", "<b>Atık:</b> " + L("cop-torbasi", "siyah çöp torbası") + " rulo hâlinde"))],
    ["Siyah poşet çeşitleri", tb(["Çeşit", "Baskı", "Not"], [[L("atlet-poset", "Siyah atlet poşet"), "Baskılı veya baskısız", "24×40, 27×50, 30×60 cm ve özel ölçü"], [L("naylon-torba", "Siyah torba"), "Baskılı veya baskısız", "Düz ya da körüklü, sapsız"], [L("kulplu-poset", "Siyah kulplu poşet"), "Baskılı", "Kulp rengi ayrıca belirlenir"]], "Siyah poşet çeşitleri")],
    ["Toptan sipariş", m(p("Baskısız siyah atlet poşette 20 kg, baskılı siparişte 200 kg ile üretime başlıyoruz. " + ULAS))]
  ],
  sss: [["Siyah poşet geri dönüştürülmüş malzemeden mi?", "Geri dönüştürülebilir malzeme seçeneklerimiz var; kullanım yerinizi yazın, uygun filmi birlikte belirleyelim."], ["Siyah poşete hangi renk baskı yapılır?", "Altın ve gümüş yaldız ile beyaz siyah zeminde en belirgin renklerdir."], ["Büyük boy siyah poşet yapıyor musunuz?", "Evet. En, körük ve boyu yazmanız yeterlidir."]],
  ilgili: ["hisir-poset", "cop-torbasi", "kulplu-poset", "naylon-torba"] },

{ yol: "kulplu-poset", ust: "magaza-poseti", ad: "Kulplu poşet", ozet: "Kaynaklı kulplu mağaza poşeti", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.",
  baslik: "Kulplu Poşet: Baskılı Kulplu Mağaza Poşeti | Mag Ambalaj", h1: "Kulplu poşet",
  aciklama: "Baskılı kulplu poşet üretimi: HDPE, LDPE ve MDPE, mat ya da parlak, 4 renge kadar baskı. 40×32’den 68×50 cm’ye örnek ölçüler, kulp rengi seçenekleri.",
  lead: "Ağzına kaynaklı iki kulpuyla elde ve kolda rahat taşınan mağaza poşeti. Zemin, kulp ve baskı rengi markanıza göre üretilir.",
  foto: "kulplu-poset", alt: "Gri kulplu poşet, siyah kulplu mağaza poşeti",
  spec: [["Malzeme", "HDPE, LDPE, MDPE"], ["Örnek ölçüler", "40×32, 45×43, 50×38, 55×46, 60×48, 68×50 cm"], ["Görünüm", "Mat veya parlak"], ["Baskı", "4 renge kadar"], ["En az sipariş", "200 kg"]],
  bolum: [
    ["Kulplu poşetin özellikleri", m(p("Kulp ayrı bir film şerididir ve poşetin ağzına içten kaynaklanır. Bu yüzden kulp rengi zeminden farklı olabilir: gri poşete siyah, beyaz poşete turuncu ya da kırmızı kulp gibi."), p("Dik ve yatay kesim yapılır. Yatay model ayakkabı kutusu ve ev ürünleri, dik model giyim için kullanılır."))],
    ["Hangi malzeme nasıl durur?", tb(["Malzeme", "Dokusu"], [["LDPE", "Yumuşak, parlak ve tok; baskı canlı görünür"], ["MDPE", "HDPE kadar sağlam, daha yumuşak"], ["HDPE", "Hafif, hışırtılı ve ekonomik"]], "Kulplu poşet malzemeleri")],
    ["Kulplu poşet siparişi", m(p("En, boy, zemin ve kulp rengini, logonuzu ve miktarı gönderin. Ölçü yazarken kulp hariç poşet gövdesi esas alınır; örnek: 50×38 cm. " + ULAS))]
  ],
  sss: [["Kulplu poşet fiyatı neye göre belirlenir?", FIYAT], ["Kulplu poşet kaç kilo taşır?", "Ölçü ve kalınlığa göre değişir. Taşıyacağı ürünü ve ağırlığını yazarsanız filmi ona göre üretiriz."], ["Baskısız kulplu poşet var mı?", "Kulplu poşet markaya özel, baskılı üretilir."]],
  ilgili: ["el-gecmeli-poset", "takviyeli-poset", "baskili-poset", "siyah-poset"] },

{ yol: "el-gecmeli-poset", ust: "magaza-poseti", ad: "El geçmeli poşet", ozet: "Kulp yeri kesilmiş, sade ve düz", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Baskılı mağaza poşetlerimizden örnekler.",
  baslik: "El Geçmeli Poşet: Baskılı Butik ve Mağaza | Mag Ambalaj", h1: "El geçmeli poşet",
  aciklama: "Baskılı el geçmeli poşet üretimi: HDPE, 22,5×30, 33×40, 40×50 cm ve size özel ölçü. Butik, eczane, kitap ve hediyelik için 4 renge kadar baskı.",
  lead: "Kulp yeri poşetin kendi üzerinde oval kesilen, düz ve sade mağaza poşeti. Baskı alanı geniştir, katlanınca az yer kaplar.",
  foto: "el-gecmeli-poset", alt: "Kırmızı el geçmeli poşet",
  spec: [["Malzeme", "HDPE"], ["Örnek ölçüler", "22,5×30, 33×40 ve 40×50 cm"], ["Baskı", "4 renge kadar, tüm yüzey baskı seçeneği"], ["Zemin", "Beyaz, kırmızı ve kurumsal renginiz"], ["En az sipariş", "200 kg"]],
  bolum: [
    ["El geçmeli poşet kimler için?", m(ul("<b>Butik ve giyim:</b> tek ya da iki parça ürün", "<b>Eczane ve kozmetik:</b> küçük kutu ve şişe", "<b>Kitabevi ve kırtasiye:</b> düz, köşeli ürünler", "<b>Fuar ve tanıtım:</b> katalog ve broşür dağıtımı"))],
    ["Ölçüye göre kullanım", tb(["Ölçü", "Ürün"], [["22,5×30 cm", "Takı, kozmetik, ilaç, küçük hediyelik"], ["33×40 cm", "Tişört, kitap, aksesuar"], ["40×50 cm", "Pantolon, kazak, çoklu ürün"], ["Özel ölçü", "En × boy siparişe göre"]], "El geçmeli poşet ölçüleri")],
    ["Daha ağır ürünler için", m(p("El yerinin esnemesini istemediğiniz ürünlerde " + L("takviyeli-poset", "takviyeli poşet") + " üretiyoruz: aynı kesim, el yerinde ek film katı. " + ULAS))]
  ],
  sss: [["El geçmeli poşet fiyatı neye göre belirlenir?", FIYAT], ["Tüm yüzeye baskı yapılabilir mi?", "Evet. Desen poşetin bütün yüzeyine basılabilir."], ["El geçmeli poşet ile kulplu poşet farkı nedir?", "El geçmelide tutma yeri poşetin üzerine kesilir. Kulpluda ağza ayrı kulp kaynaklanır, kolda da taşınır."]],
  ilgili: ["takviyeli-poset", "kulplu-poset", "baskili-poset", "jelatin-poset"] },

{ guncel: "2026-12-28", film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.", yol: "takviyeli-poset", ust: "magaza-poseti", ad: "Takviyeli poşet", ozet: "El yeri güçlendirilmiş", form: "Mağaza poşeti",
  baslik: "Takviyeli Poşet: Baskılı ve Baskısız, Toptan | Mag Ambalaj", h1: "Takviyeli poşet",
  aciklama: "Takviyeli poşet üretimi: el yeri ek film katıyla güçlendirilmiş LDPE poşet. Baskılı ve baskısız, 40×50 cm ve size özel ölçülerde toptan sipariş.",
  lead: "El yeri ikinci bir film katıyla güçlendirilmiş, yumuşak ve tok LDPE poşet. Baskılı da baskısız da üretiliyor.",
  foto: "takviyeli-poset", alt: "Beyaz takviyeli poşet, el yeri güçlendirilmiş",
  spec: [["Malzeme", "LDPE"], ["Örnek ölçü", "40×50 cm"], ["Özel ölçü", "Yapılır"], ["Baskı", "4 renge kadar ya da baskısız"], ["Teslim", "Baskılıda onaydan sonra ortalama 10–15 iş günü"]],
  bolum: [
    ["Takviyeli poşet ne demek?", m(p("Takviyeli poşette elin geçtiği bölgeye içeriden ek bir film parçası kaynaklanır. Yük bu bölgeye bindiğinde poşet esnemeye ve yırtılmaya karşı daha dayanıklıdır. Dışarıdan bakıldığında el geçmeli poşet gibi düz ve sade durur."))],
    ["Baskılı ve baskısız takviyeli poşet", tb(["Seçenek", "Kullanım"], [["Baskısız", "Mağaza açılışı, sezonluk ihtiyaç, toptan satış"], ["Baskılı", "Kurumsal mağaza, fuar, markalı satış"], ["Gümüş ya da renkli zemin", "Kozmetik, takı ve hediyelik"]], "Takviyeli poşet seçenekleri")],
    ["Toptan takviyeli poşet", m(p("Piyasada numarayla anılan boyların cm karşılığını yazmanız ya da elinizdeki poşeti cetvelle birlikte fotoğraflamanız yeterlidir; aynı ölçüde üretiriz. " + ULAS))]
  ],
  sss: [["Takviyeli poşet numaraları ne anlama gelir?", "Numara boyu gösterir, ancak üreticiden üreticiye değişir. Bu yüzden siparişte en × boy ölçüsünü cm olarak alıyoruz."], ["Takviyeli poşet fiyatı neye göre belirlenir?", FIYAT], ["Takviyeli poşet neden LDPE?", "LDPE yumuşak ve esnektir; ek kat bu film üzerinde düzgün kaynar, poşet tok durur."]],
  ilgili: ["el-gecmeli-poset", "kulplu-poset", "baskili-poset", "bantli-poset"] },

{ guncel: "2026-12-28", yol: "palet-streci", ust: "strec-film", ad: "Palet streci", ozet: "17 ve 23 mikron, 300 m rulo", form: "Streç film", film: "paletstreci", filmMetin: "Deponuzun günlük ihtiyacı, elle ve makineyle sarım için.",
  baslik: "Palet Streci: 17 ve 23 Mikron, 300 Metre | Mag Ambalaj", h1: "Palet streci",
  aciklama: "Palet streci üretimi: 17 mikron ve 23 mikron Süperpower, 300 metre rulo. El streci, makine streci ve jumbo rulo. Depo, fabrika ve lojistik için toptan.",
  lead: "Kolileri palete sabitleyen, toz ve neme karşı saran streç film. Elle sarım, makine ve yoğun kullanım için üç ayrı rulo.",
  foto: "palet-streci", alt: "Süperpower palet streci, makine rulosu", foto2: ["el-streci", "Elle palet sarma için el streci"],
  spec: [["Malzeme", "PE"], ["Kalınlık", "17 ve 23 mikron"], ["Rulo", "300 m; jumbo rulo seçeneği"], ["Sarım", "Elle veya makineyle"], ["Farklı ebat", "Siparişe göre"]],
  bolum: [
    ["17 mikron ve 23 mikron palet streci", tb(["", "17 mikron", "23 mikron Süperpower"], [["Yük", "Hafif ve orta yük", "Ağır yük"], ["Koli", "Düzgün, köşesiz koliler", "Köşeli ve çıkıntılı yük"], ["Palet", "Standart yükseklik", "Yüksek palet, uzun yol"], ["Rulo", "300 m", "300 m"]], "Palet streci kalınlıkları")],
    ["El streci, makine streci, jumbo rulo", m(ul("<b>El streci:</b> el aparatıyla koli ve palet sarma; günlük birkaç palet çıkaran depolar", "<b>Makine streci:</b> palet sarma makinesinde düzenli gerilim", "<b>Jumbo streç:</b> rulo değişimini azaltır, gün boyu paketleme yapan tesisler için"))],
    ["Lojistik ve üretim tesislerine düzenli sevkiyat", m(p("Aylık tüketiminizi yazın, teslimatı ona göre planlayalım. " + ULAS))]
  ],
  sss: [["Palet streci kaç mikron olur?", "17 ve 23 mikron üretiyoruz. Hafif ve düzgün yükte 17, ağır ve köşeli yükte 23 mikron kullanılır."], ["Bir rulo palet streci kaç metre?", "300 metre."], ["Palet streci fiyatı neye göre belirlenir?", "Kalınlık, rulo ebadı ve rulo adedine göre teklif veriyoruz. Teklifleri karşılaştırırken net kiloya bakılması gerekir."], ["Palet streciyle gıda kapatılır mı?", "Hayır. Gıda için " + L("gida-streci", "gıda streci") + " üretiyoruz."]],
  ilgili: ["gida-streci", "agir-hizmet-torbasi", "kasa-torbasi", "koruklu-poset"] },

{ guncel: "2026-12-28", yol: "gida-streci", ust: "strec-film", ad: "Gıda streci", ozet: "8 ve 9 mikron, 45 cm × 1500 m", form: "Streç film", film: "gidastreci", filmMetin: "Market, kasap ve endüstriyel mutfaklar için gıda streci.",
  baslik: "Gıda Streci: 45 cm × 1500 m Endüstriyel Rulo | Mag Ambalaj", h1: "Gıda streci",
  aciklama: "PE gıda streci üretimi: 8 ve 9 mikron, 45 cm × 1500 m rulo. Market, kasap, şarküteri, restoran ve toplu yemek mutfakları için toptan gıda streci.",
  lead: "Tabak, tepsi ve kabı kapatan ince PE streç. 45 cm genişliğinde, 1500 metrelik rulolarla mutfakta ve reyonda uzun süre yeter.",
  foto: "gida-streci", alt: "Rulo gıda streci, çoklu paket", foto2: ["endustriyel-gida-streci", "Endüstriyel gıda streci, 45 cm × 1500 m"],
  spec: [["Malzeme", "PE"], ["Kalınlık", "8 ve 9 mikron"], ["Rulo", "45 cm × 1500 m"], ["Görünüm", "Şeffaf"], ["Kullanım", "Market, kasap, şarküteri, restoran, toplu yemek"]],
  bolum: [
    ["Nerelerde kullanılır?", m(ul("<b>Market ve kasap reyonu:</b> köpük tabakta et, tavuk ve sebze", "<b>Şarküteri:</b> dilimli peynir ve şarküteri tabağı", "<b>Restoran ve toplu yemek:</b> gastronom kap ve tepsi kapatma", "<b>Pastane:</b> tatlı ve hamur işi tepsileri"))],
    ["Gıda streci seçenekleri", tb(["Kalınlık", "Rulo", "Kullanım"], [["8 mikron", "45 cm × 1500 m", "Günlük tabak ve kap kapatma"], ["9 mikron", "45 cm × 1500 m", "Kenarlı tepsi ve daha sıkı sarma"], ["Farklı ebat", "Siparişe göre", "En, kalınlık ve metreyi yazın"]], "Gıda streci seçenekleri")],
    ["Toptan gıda streci", m(p("Gıda streci PE filmdir; tesisimiz ISO 22000 gıda güvenliği yönetim sistemi belgelidir. " + ULAS))]
  ],
  sss: [["Gıda streci PVC mi PE mi?", "Ürettiğimiz gıda streci PE’dir."], ["Gıda streci kaç metre?", "Rulolarımız 1500 metredir, genişliği 45 cm’dir."], ["Gıda streci fiyatı neye göre belirlenir?", "Kalınlık, rulo ölçüsü ve adede göre teklif veriyoruz."]],
  ilgili: ["palet-streci", "plast-kagit", "vakum-poset", "kasa-torbasi"] },

{ guncel: "2026-12-28", yol: "bakliyat-poseti", ust: "endustriyel-poset", ad: "Bakliyat poşeti", ozet: "Yan körüklü, şeffaf, dik durur", form: "Endüstriyel poşet", film: "bakliyat", filmMetin: "Bakliyat, makarna ve kuruyemiş için yan körüklü şeffaf poşet.",
  baslik: "Bakliyat Poşeti: Şeffaf, Yan Körüklü, Toptan | Mag Ambalaj", h1: "Bakliyat poşeti",
  aciklama: "Şeffaf bakliyat poşeti üretimi: yan körüklü PE poşet; pirinç, mercimek, nohut, makarna ve kuruyemiş için. 1 kg, 2 kg, 5 kg ve istediğiniz gramaja göre ölçü.",
  lead: "Ürünü gösteren şeffaf film ve dolunca dik duran yan körük. Pirinç, mercimek, makarna ve kuruyemiş paketleyen işletmeler için.",
  foto: "bakliyat-poseti", alt: "Şeffaf bakliyat poşeti, makarna, nohut ve fındık dolu",
  spec: [["Malzeme", "PE"], ["Biçim", "Yan körüklü"], ["Görünüm", "Şeffaf"], ["Ölçü", "Ürüne ve gramaja göre"], ["Kullanım", "Bakliyat, makarna, kuruyemiş, kuru meyve, baharat"]],
  bolum: [
    ["Bakliyat poşeti neden körüklü olur?", m(p("Yan körük poşete derinlik verir. Dolan paket yastık gibi şişmez, köşeli ve düzgün durur; rafta yan yana dizilir, kolide az yer kaplar. Şeffaf film sayesinde müşteri ürünün tanesini ve rengini görür."))],
    ["Gramaja göre ölçü", m(p("Aynı 1 kilo, mercimekte ve makarnada farklı hacim tutar. Bu yüzden ölçüyü ürün adına ve gramaja göre çıkarıyoruz. Bize şu üç bilgiyi yazmanız yeterli:"), ul("Ürün: pirinç, nohut, makarna, kuruyemiş…", "Paket ağırlığı: 500 g, 1 kg, 2 kg, 5 kg, 10 kg…", "Kapama şekli: kaynak, klips ya da bağ"))],
    ["Uzun saklanacak ürünler", m(p("Hava ile teması azaltmak istediğiniz kuruyemiş ve kuru meyvede " + L("vakum-poset", "vakum poşeti") + " kullanılabilir. Tezgâhta açık satışta ise " + L("rulo-poset", "rulo poşet") + " pratiktir. " + ULAS))]
  ],
  sss: [["1 kg bakliyat için poşet ölçüsü nedir?", "Ürünün hacmine göre değişir. Ürünü ve gramajı yazın, en + körük × boy olarak ölçüyü verelim."], ["Bakliyat poşeti fiyatı neye göre belirlenir?", FIYAT], ["Bakliyat poşeti kaynakla kapanır mı?", "Evet. PE film ağız kaynak makinesiyle kapatılır."]],
  ilgili: ["koruklu-poset", "naylon-torba", "jelatin-poset", "bardak-poseti"] },

{ guncel: "2026-12-28", yol: "kasa-torbasi", ust: "endustriyel-poset", ad: "Kasa torbası", ozet: "Kasa ve koli içi astar", form: "Endüstriyel poşet", film: "kasa", filmMetin: "Sebze, meyve ve fırın kasaları için, kasanıza uygun ölçüde.",
  baslik: "Kasa Torbası: Kasa ve Koli İçi Poşet | Mag Ambalaj", h1: "Kasa torbası",
  aciklama: "Kasa içi ve koli içi torba üretimi: HDPE kasa torbası; sebze, meyve, ekmek, et ve parça kasaları için. Kasanızın ölçüsüne göre toptan üretim.",
  lead: "Plastik kasanın ve kolinin içine serilen HDPE torba. Ürünü kasadan ayırır, kasayı temiz tutar, ağzı kapatılınca tozdan korur.",
  foto: "kasa-torbasi", alt: "Plastik kasa içine serilmiş kasa torbası", foto2: ["kasa-torbasi-firin", "Fırın kasasında ekmek için kasa torbası"],
  spec: [["Malzeme", "HDPE"], ["Baskı", "Baskısız"], ["Ölçü", "Kasanızın en, boy ve yüksekliğine göre"], ["Diğer adları", "Kasa içi poşet, koli içi torba, koli astarı"], ["Kullanım", "Fırın, sebze-meyve, et, balık, yedek parça"]],
  bolum: [
    ["Kasa torbası kimler için?", tb(["İşletme", "Ne sağlar?"], [["Fırın", "Ekmek ve simit kasaya değmez, kırıntı torbada kalır"], ["Sebze ve meyve hali", "Kasa ıslanmaz, ürün sürtünmeyle zedelenmez"], ["Et ve balık", "Sıvı kasaya akmaz, kasa daha kolay temizlenir"], ["Fabrika ve depo", "Yedek parça ve yarı mamul tozdan korunur"]], "Kasa torbası kullanım yerleri")],
    ["Ölçü nasıl çıkar?", m(p("Kasanın iç enini, boyunu ve yüksekliğini cm olarak yazın. Torbanın ağzının dışa kıvrılacağı ya da üstte kapanacağı payı biz ekleriz. Standart koli ve plastik kasalar için koli ölçüsünü yazmanız yeterlidir."), p(ULAS))]
  ],
  sss: [["Kasa torbası fiyatı neye göre belirlenir?", "Ölçü, kalınlık ve kilo miktarına göre teklif veriyoruz."], ["Koli içi torba da aynı ürün mü?", "Evet. Koli ölçüsüne göre üretildiğinde koli içi torba ya da koli astarı denir."], ["Daha kalın torba gerekiyorsa?", "Ağır yük için " + L("agir-hizmet-torbasi", "ağır hizmet torbası") + " üretiyoruz."]],
  ilgili: ["agir-hizmet-torbasi", "koruklu-poset", "ekmek-poseti", "palet-streci"] },

{ guncel: "2026-12-28", yol: "bardak-poseti", ust: "endustriyel-poset", ad: "Bardak poşeti", ozet: "Karton ve plastik bardak paketleme", form: "Endüstriyel poşet", film: "bardak", filmMetin: "Karton ve plastik bardaklar için, kolon ölçünüze göre.",
  baslik: "Bardak Poşeti: Karton ve Plastik Bardak | Mag Ambalaj", h1: "Bardak poşeti",
  aciklama: "Bardak poşeti üretimi: karton ve plastik bardak, kapak ve kâse paketleme için şeffaf PE poşet. Bardak çapına ve kolon adedine göre ölçü.",
  lead: "İç içe dizilen bardakları kolon hâlinde saran dar ve uzun şeffaf poşet. Bardak, kapak ve kâse üreticileri için.",
  foto: "bardak-poseti", alt: "Şeffaf bardak poşeti, karton bardak kolonu",
  spec: [["Malzeme", "PE"], ["Görünüm", "Şeffaf"], ["Biçim", "Dar ve uzun torba"], ["Ölçü", "Bardak çapına ve paket adedine göre"], ["Kullanım", "Karton bardak, plastik bardak, kapak, kâse"]],
  bolum: [
    ["Bardak poşetinin işi", m(p("Bardaklar sevkiyatta ezilmesin, toz almasın ve sayısı belli olsun diye kolon hâlinde paketlenir. Bardak poşeti kolonu sıkı tutar, şeffaf olduğu için baskı ve renk dışarıdan görünür."))],
    ["Ölçüyü belirleyen üç bilgi", m(ul("<b>Ağız çapı:</b> poşetin eni buna göre çıkar", "<b>Kolon boyu:</b> 25’li, 50’li ya da 100’lü dizilimin uzunluğu", "<b>Kapama:</b> kaynak, bant ya da büküm payı"), p("Bir kolonun fotoğrafını cetvelle birlikte göndermeniz de yeterlidir."))],
    ["Bardak üreticileri ve ambalaj toptancıları için", m(p("Aynı ölçüde düzenli üretim yapıyoruz. " + ULAS))]
  ],
  sss: [["Bardak poşeti taşıma poşeti mi?", "Hayır. Bardakları kolon hâlinde paketlemek içindir."], ["Bardak poşeti fiyatı neye göre belirlenir?", "Ölçü, kalınlık ve miktara göre teklif veriyoruz."], ["Kapak ve kâse için de olur mu?", "Olur. Çapı ve kolon boyunu yazmanız yeterlidir."]],
  ilgili: ["naylon-torba", "jelatin-poset", "bakliyat-poseti", "kasa-torbasi"] },

{ yol: "jelatin-poset", ust: "endustriyel-poset", ad: "Jelatin poşet", ozet: "Cam gibi berrak, bantlı ya da düz", form: "Bantlı poşet", film: "endustriyel", filmMetin: "Endüstriyel poşet çeşitlerimiz.",
  baslik: "Jelatin Poşet: Yapışkanlı ve Bantsız, Toptan | Mag Ambalaj", h1: "Jelatin poşet",
  aciklama: "Jelatin poşet üretimi: cam gibi berrak PP ve OPP poşet, yapışkanlı ya da bantsız. Tekstil, hediyelik, kırtasiye ve gıda için istediğiniz ölçüde toptan.",
  lead: "Ürünü cam gibi gösteren berrak ve gergin poşet. Yapışkan bantlı kapakla ya da düz ağızla, istediğiniz ölçüde üretilir.",
  foto: "jelatin-poset", alt: "Yapışkanlı jelatin poşet, içinde beyaz tişört", foto2: ["seffaf-jelatin-poset", "Şeffaf jelatin poşet, küçük üründe"],
  spec: [["Malzeme", "PP, OPP"], ["Kapama", "Yapışkan bantlı ya da düz ağızlı"], ["Görünüm", "Berrak ve parlak"], ["Baskı", "OPP baskısız; baskılı ihtiyaçta CPP torba"], ["Ölçü", "En × boy + kapak, siparişe göre"]],
  bolum: [
    ["Jelatin poşet nedir?", m(p("Jelatin poşet, polipropilen (PP) filmden yapılan parlak ve şeffaf pakettir. PE poşete göre daha berrak ve gergindir; ürün buğulu değil, olduğu gibi görünür."))],
    ["Yapışkanlı mı, bantsız mı?", tb(["Çeşit", "Kullanım"], [["Yapışkanlı (bantlı) jelatin", "Tişört, çorap, takı, kartpostal; elle kapatılır"], ["Bantsız jelatin", "Kurabiye, şekerleme, hediyelik; kurdele, klips ya da kaynakla kapanır"]], "Jelatin poşet çeşitleri")],
    ["Toptan jelatin poşet", m(p("Ürününüzün en, boy ve kalınlığını yazın; kapak payını ekleyip ölçüyü çıkaralım. Tekstil atölyeleri ve e-ticaret satıcıları için aynı ölçüde düzenli üretim yapıyoruz. " + ULAS))]
  ],
  sss: [["Jelatin poşet ile OPP poşet aynı mı?", "Günlük dilde evet. Jelatin poşetin en yaygın malzemesi OPP’dir."], ["Jelatin poşet fiyatı neye göre belirlenir?", "Ölçü, film kalınlığı, bant ve adet bilgisine göre teklif veriyoruz."], ["Büyük boy jelatin poşet yapıyor musunuz?", "Ölçünüzü yazın; üretim enine göre yanıt verelim."]],
  ilgili: ["bakliyat-poseti", "naylon-torba", "lavas-poseti", "el-gecmeli-poset"] },

{ yol: "plast-kagit", ust: "endustriyel-poset", ad: "Plast kağıt", ozet: "Düz kesim şeffaf PE tabaka", form: "Endüstriyel poşet", film: "endustriyel", filmMetin: "Endüstriyel poşet çeşitlerimiz.",
  baslik: "Plast Kağıt: 35×50, 50×70 ve Özel Ölçü | Mag Ambalaj", h1: "Plast kağıt",
  aciklama: "Plast kağıt üretimi: düz kesim şeffaf PE tabaka; kasap, balıkçı, şarküteri ve peynir dilimi arası için. 35×50, 50×70 cm ve istediğiniz ölçüde kesim.",
  lead: "Et, balık ve peynirin arasına konan, ıslanınca dağılmayan şeffaf PE tabaka. Tezgâhta tek tek alınır, ürün birbirine yapışmaz.",
  foto: "plast-kagit", alt: "İstiflenmiş plast kağıt, şeffaf PE tabaka",
  spec: [["Malzeme", "PE"], ["Biçim", "Düz kesim tabaka"], ["Görünüm", "Şeffaf"], ["Baskı", "Baskısız"], ["Ölçü", "İstediğiniz en ve boyda kesilir"]],
  bolum: [
    ["Plast kağıt nedir?", m(p("Plast kağıt, adında kağıt geçse de PE filmden kesilen ince plastik tabakadır. Kağıt gibi tek tek alınır; suyu ve yağı geçirmez, ıslandığında dağılmaz. Kasap kâğıdının altında ya da dilimlerin arasında kullanılır."))],
    ["Nerelerde kullanılır?", m(ul("<b>Kasap:</b> kıyma, köfte ve biftek arası", "<b>Balıkçı:</b> tezgâhta ve pakette sıvı geçişini önleme", "<b>Şarküteri:</b> peynir, pastırma ve salam dilimi arası", "<b>Fırın ve pastane:</b> hamur ve tepsi arası", "<b>Sanayi:</b> parça ve plaka arası koruma"))],
    ["Ölçü ve sipariş", m(p("35×50 ve 50×70 cm en çok istenen tabaka ölçüleridir. Kendi ölçünüzü yazarsanız ona göre keseriz."), p(ULAS))]
  ],
  sss: [["Plast kağıt gıdaya temas eder mi?", "Et, balık ve peynir arası için kullanılan PE tabakadır. Kullanım yerinizi yazın, filmi ona göre üretelim. Tesisimiz ISO 22000 belgelidir."], ["Plast kağıt fiyatı neye göre belirlenir?", "Tabaka ölçüsü, kalınlık ve kilo miktarına göre teklif veriyoruz."], ["Baskılı plast kağıt var mı?", "Plast kağıt baskısız üretilir."]],
  ilgili: ["gida-streci", "vakum-poset", "kasa-torbasi", "naylon-torba"] },

{ guncel: "2026-12-28", yol: "agir-hizmet-torbasi", ust: "endustriyel-poset", ad: "Ağır hizmet torbası", ozet: "Kalın PE, yan körüklü", form: "Endüstriyel poşet", film: "agir", filmMetin: "Granül, yem, tuz ve hırdavat için kalın filmden torba.",
  baslik: "Ağır Hizmet Torbası: Kalın Naylon Torba | Mag Ambalaj", h1: "Ağır hizmet torbası",
  aciklama: "Ağır hizmet torbası üretimi: kalın PE, yan körüklü naylon torba. Granül, gübre, yem, tuz, hırdavat ve ağır parça için istediğiniz ölçü ve kalınlıkta.",
  lead: "Ağır ve hacimli ürünler için kalın PE filmden üretilen, yan körüklü torba. Dolunca köşeli durur, palete düzgün dizilir.",
  foto: "agir-hizmet-torbasi", alt: "Kalın PE ağır hizmet torbası, yan körüklü",
  spec: [["Malzeme", "Kalın PE"], ["Biçim", "Yan körüklü"], ["Görünüm", "Şeffaf; renkli film için sorun"], ["Ölçü ve kalınlık", "Taşınacak ağırlığa göre"], ["Diğer adları", "Kalın naylon torba, sanayi tipi torba"]],
  bolum: [
    ["Kullanıldığı sektörler", tb(["Sektör", "Ürün"], [["Plastik ve kimya", "Granül, toz ve pul hammadde"], ["Tarım", "Gübre, toprak, yem, tohum"], ["Yapı ve hırdavat", "Bağlantı elemanı, seramik derz, ağır parça"], ["Gıda sanayisi", "Tuz, şeker, buz ve toplu paket"]], "Ağır hizmet torbası sektörleri")],
    ["Kalınlık yüke göre belirlenir", m(p("Torbanın taşıyacağı ağırlığı, ürünün sivri kenarı olup olmadığını ve ağzının nasıl kapanacağını yazın. Film kalınlığını, körüğü ve kaynak yerini buna göre hesaplayıp size önerelim."))],
    ["Paletleme ile birlikte", m(p("Dolu torbaları palete sabitlemek için " + L("palet-streci", "palet streci") + ", kasa ve koli içi için " + L("kasa-torbasi", "kasa torbası") + " de üretiyoruz; tek siparişte birleştirebilirsiniz. " + ULAS))]
  ],
  sss: [["Ağır hizmet torbası kaç kilo taşır?", "Film kalınlığına ve ölçüye göre değişir. Hedef ağırlığı yazın, torbayı ona göre üretelim."], ["Kalın naylon torba fiyatı neye göre belirlenir?", FIYAT], ["Ağır hizmet çöp torbası var mı?", "Evet. " + L("cop-torbasi", "Çöp torbası") + " sayfamıza bakabilirsiniz."]],
  ilgili: ["koruklu-poset", "palet-streci", "kasa-torbasi", "cop-torbasi"] },

{ guncel: "2026-12-28", film: "bakliyat", filmMetin: "Yan körüklü şeffaf poşetin rafta duruşu.", yol: "koruklu-poset", ust: "torba", ad: "Körüklü poşet", ozet: "Yan körüklü torba, geniş hacim", form: "Torba",
  baslik: "Körüklü Poşet ve Körüklü Torba, Toptan | Mag Ambalaj", h1: "Körüklü poşet",
  aciklama: "Yan körüklü poşet ve torba üretimi: HDPE, LDPE, MDPE; şeffaf, beyaz, siyah ve renkli. 42+15+15×42’den 74+14+14×110 cm’ye örnek ölçüler ve özel ölçü.",
  lead: "İki yanındaki katlama açıldığında kutu gibi genişleyen torba. Hacimli ürün, koli içi ve tekstil için.",
  foto: "koruklu-poset", alt: "Şeffaf yan körüklü poşet",
  spec: [["Malzeme", "HDPE, LDPE, MDPE"], ["Örnek ölçüler", "42+15+15×42, 55+10+10×55, 62+20+20×50, 74+14+14×110 cm"], ["Renk", "Şeffaf, beyaz, siyah, renkli"], ["Baskı", "Talebe göre"], ["Kullanım", "Gıda, tekstil, koli içi, ev ürünleri"]],
  bolum: [
    ["Körüklü poşet nedir?", m(p("Körük, poşetin iki yanından içe katlanan paydır. Boşken düz ve dar durur; dolunca açılır, ürünün etrafını kutu gibi sarar. Aynı enle daha çok hacim taşır ve paket köşeli görünür."))],
    ["Körüklü poşette ölçü nasıl yazılır?", m(p("En + körük + körük × boy olarak yazılır. Örneğin 42+15+15×42 cm; ön yüz 42 cm, iki yanda 15’er cm körük, boy 42 cm demektir."), p("Çizimli anlatım " + L("/olcu-rehberi/", "ölçü rehberimizde") + "."))],
    ["Kullanım yerleri", tb(["Kullanım", "Not"], [["Bakliyat ve kuru gıda", L("bakliyat-poseti", "Bakliyat poşeti") + " olarak şeffaf PE"], ["Yorgan, yastık, tekstil", "Geniş körüklü LDPE"], ["Koli ve kasa içi", L("kasa-torbasi", "Kasa torbası") + " olarak HDPE"], ["Ağır yük", L("agir-hizmet-torbasi", "Ağır hizmet torbası") + " olarak kalın PE"]], "Körüklü poşet kullanım yerleri")],
    ["Sipariş", m(p("Ürününüzün en, derinlik ve yüksekliğini yazın, poşet ölçüsünü çıkaralım. " + ULAS))]
  ],
  sss: [["Körüklü poşet fiyatı neye göre belirlenir?", FIYAT], ["Körüklü poşete baskı yapılıyor mu?", "Evet, talebe göre baskılı üretilir."], ["Körük alttan mı yandan mı?", "Torbalarımız yan körüklüdür."]],
  ilgili: ["naylon-torba", "bakliyat-poseti", "agir-hizmet-torbasi", "kasa-torbasi"] },

{ yol: "durum-poseti", ust: "torba", ad: "Dürüm poşeti", ozet: "Baskılı, dürüm ve çiğ köfte için", form: "Torba", baski: "Baskılı",
  baslik: "Dürüm Poşeti: Baskılı Dürüm ve Çiğ Köfte | Mag Ambalaj", h1: "Dürüm poşeti",
  aciklama: "Baskılı dürüm poşeti üretimi: dürüm, tantuni, çiğ köfte ve döner için HDPE poşet. Örnek ölçü 12,5×27 cm, özel ölçü ve logonuzla baskı.",
  lead: "Dürümü saran, sosu elde tutmayan ince ve uzun poşet. Üzerinde sizin logonuz ve telefonunuz.",
  foto: "durum-poseti", alt: "Baskılı dürüm poşeti",
  spec: [["Malzeme", "HDPE"], ["Örnek ölçü", "12,5×27 cm"], ["Özel ölçü", "Yapılır"], ["Baskı", "Baskılı; logo, telefon, sipariş hattı"], ["Kullanım", "Dürüm, tantuni, çiğ köfte, döner, sandviç"]],
  bolum: [
    ["Paket serviste küçük poşet, büyük görünürlük", m(p("Dürüm poşeti müşterinin elinde en uzun kalan pakettir. İşletme adınızı, sipariş telefonunuzu ve karekodunuzu yazabileceğiniz hazır bir alandır. Her satış aynı zamanda bir tanıtımdır."))],
    ["Ölçü ve baskı", tb(["Konu", "Bilgi"], [["Standart örnek", "12,5×27 cm"], ["Uzun dürüm ya da çift lavaş", "En ve boyu yazın, ona göre üretelim"], ["Baskı", "Logo, desen, telefon, karekod"], ["Tasarım", "Baskıdan önce onayınıza sunulur"]], "Dürüm poşeti ölçü ve baskı")],
    ["Restoran ve zincirler için birlikte sipariş", m(p("Dürüm poşeti, " + L("atlet-poset", "baskılı atlet poşet") + " ve " + L("lavas-poseti", "lavaş poşeti") + " aynı tasarım çizgisiyle birlikte üretilebilir. " + ULAS))]
  ],
  sss: [["Dürüm poşeti ölçüsü nedir?", "Sık çalıştığımız ölçü 12,5×27 cm’dir; farklı ölçü üretilir."], ["Dürüm poşeti fiyatı neye göre belirlenir?", FIYAT], ["Dürüm poşeti baskısız olur mu?", "Dürüm poşetini işletmeye özel, baskılı üretiyoruz."]],
  ilgili: ["lavas-poseti", "baskili-poset", "hisir-poset", "ekmek-poseti"] },

{ yol: "lavas-poseti", ust: "torba", ad: "Lavaş poşeti", ozet: "Bantlı kapaklı, bilgi baskılı", form: "Torba", baski: "Baskılı",
  baslik: "Lavaş Poşeti: Bantlı ve Baskılı | Mag Ambalaj", h1: "Lavaş poşeti",
  aciklama: "Bantlı lavaş poşeti üretimi: lavaş, yufka ve tortilla için HDPE poşet. Yapışkan kapak, içindekiler ve üretici bilgisi baskısı, istediğiniz ölçüde.",
  lead: "Yapışkan kapağıyla makinesiz kapanan, üretici bilgisi üzerinde basılı lavaş ve yufka poşeti.",
  foto: "lavas-poseti", alt: "Bantlı lavaş poşeti, baskılı",
  spec: [["Malzeme", "HDPE"], ["Kapama", "Yapışkan bantlı kapak"], ["Baskı", "Marka, içindekiler, barkod ve tarih alanı"], ["Ölçü", "Lavaş çapına ve paket adedine göre"], ["Kullanım", "Lavaş, yufka, tortilla, bazlama"]],
  bolum: [
    ["Lavaş neden bantlı poşette satılır?", m(p("Lavaş hava aldığında kurur. Bantlı kapak paketi sıkı kapatır; üretim hattında ayrıca klips ya da kaynak gerekmez, paketleme hızlanır."))],
    ["Baskıda yer verilebilecek bilgiler", m(ul("Marka, logo ve ürün adı", "İçindekiler, besin değeri ve saklama koşulu", "Barkod ve parti / tarih için boş alan", "İşletme adı, adresi ve kayıt numarası"), p("Etiket metninin mevzuata uygunluğu ürün sahibinin sorumluluğundadır; biz metni gönderdiğiniz şekilde yerleştirir, onayınıza sunarız."))],
    ["Lavaş ve unlu mamul üreticileri için", m(p("Paketteki adet ve lavaş çapını yazın, poşet ölçüsünü ve kapak payını çıkaralım. " + ULAS))]
  ],
  sss: [["Lavaş poşeti hangi ölçüde olur?", "Lavaşın katlanmış boyuna ve paketteki adede göre belirlenir."], ["Lavaş poşeti fiyatı neye göre belirlenir?", FIYAT], ["Yufka ve tortilla için de üretiyor musunuz?", "Evet. Ölçü ve baskı ürüne göre düzenlenir."]],
  ilgili: ["durum-poseti", "ekmek-poseti", "jelatin-poset", "bakliyat-poseti"] },

{ yol: "cop-torbasi", ust: "torba", ad: "Çöp torbası", ozet: "Siyah, rulo, büyük boy", form: "Torba",
  baslik: "Çöp Torbası: Toptan Büyük Boy Rulo Çöp Poşeti | Mag Ambalaj", h1: "Çöp torbası",
  aciklama: "Toptan çöp torbası üretimi: siyah, rulo hâlinde PE çöp poşeti. 80×110 ve 100×150 cm büyük boy, özel ölçü ve kalınlık. Site, otel, okul ve fabrikalar için.",
  lead: "Rulodan tek tek koparılan siyah çöp torbası. Büyük boy konteyner ve iş yeri kovaları için, dayanıklı PE filmden.",
  foto: "cop-torbasi", alt: "Siyah rulo çöp torbası",
  spec: [["Malzeme", "PE"], ["Örnek ölçüler", "80×110 ve 100×150 cm"], ["Renk", "Siyah; diğer renkler için sorun"], ["Sunum", "Rulo"], ["Özel ölçü", "Yapılır"]],
  bolum: [
    ["Kullanım yerleri", tb(["Yer", "Örnek ölçü"], [["Site ve apartman yönetimi", "80×110 cm"], ["Otel, restoran, hastane", "80×110 cm"], ["Fabrika, depo, konteyner", "100×150 cm"], ["Belediye ve temizlik firması", "Siparişe göre ölçü ve kalınlık"]], "Çöp torbası kullanım yerleri")],
    ["Kalınlık ve dayanım", m(p("Islak ve ağır atık için kalın, hafif kuru atık için ince film kullanılır. Atık türünü ve günlük tüketiminizi yazın; torba ağırlığını ve rulo adedini buna göre belirleyelim."))],
    ["Toptan çöp poşeti", m(p("Temizlik firmaları, site yönetimleri ve ambalaj toptancılarına kilo bazında üretim yapıyoruz. " + ULAS))]
  ],
  sss: [["Büyük boy çöp torbası kaç cm?", "80×110 cm ve 100×150 cm sık çalıştığımız büyük boylardır."], ["Çöp torbası fiyatı neye göre belirlenir?", "Ölçü, kalınlık, renk ve kilo miktarına göre teklif veriyoruz."], ["Ağır atık için torba var mı?", "Evet. Kalın filmle üretiyoruz; yükü yazmanız yeterlidir."]],
  ilgili: ["agir-hizmet-torbasi", "siyah-poset", "naylon-torba", "kasa-torbasi"] },

{ yol: "naylon-torba", ust: "torba", ad: "Naylon torba", ozet: "Düz, şeffaf ya da renkli", form: "Torba",
  baslik: "Naylon Torba: 40×60, 50×70, 60×90 ve Özel Ölçü | Mag Ambalaj", h1: "Naylon torba",
  aciklama: "Naylon torba üretimi: LDPE, HDPE ve MDPE düz torba; şeffaf, beyaz, siyah ve renkli. 40×60, 50×70, 60×90 cm gibi ölçüler ve size özel kesim, toptan.",
  lead: "Ürün koymak ve paketlemek için sapsız düz torba. Şeffaf, beyaz, siyah ya da renkli; ölçüsü ve kalınlığı size göre.",
  foto: "naylon-torba", alt: "Beyaz düz naylon torba",
  spec: [["Malzeme", "LDPE, HDPE, MDPE"], ["Biçim", "Düz ya da yan körüklü"], ["Renk", "Şeffaf, beyaz, siyah, renkli"], ["Baskı", "Baskılı veya baskısız"], ["Ölçü", "40×60, 50×70, 60×90 cm ve istediğiniz ölçü"]],
  bolum: [
    ["Naylon torba çeşitleri", tb(["Çeşit", "Dokusu", "Kullanım"], [["LDPE torba", "Yumuşak, parlak, esnek", "Tekstil, yedek parça, mobilya aksesuarı"], ["HDPE torba", "İnce, mat, hışırtılı", "Kuru gıda, koli içi, hafif ürün"], ["MDPE torba", "Sağlam ve daha yumuşak", "Mağaza ve kargo içi paketleme"], [L("koruklu-poset", "Körüklü torba"), "İstenen malzemede", "Hacimli ürün"]], "Naylon torba çeşitleri")],
    ["Ölçünüze göre kesim", m(p("Hazır listeye bağlı kalmadan en, boy ve kalınlığı siz yazarsınız. Film kendi hatlarımızda çekildiği için aynı ölçü tekrar siparişte aynı şekilde üretilir. Ağzı bağlanacak, kaynatılacak ya da bantlanacaksa payı ona göre bırakılır."))],
    ["Sanayi ve toptan için", m(p("Aylık tüketimi olan üretim tesisleri, tekstil atölyeleri ve ambalaj toptancıları için kilo bazında çalışıyoruz. " + ULAS))]
  ],
  sss: [["Naylon torba kilo fiyatı neye göre değişir?", "Malzeme, ölçü, kalınlık, renk ve sipariş miktarına göre değişir."], ["1 kiloda kaç naylon torba çıkar?", "Ölçü ve kalınlığa bağlıdır; " + L("/rehber/kac-kilo-poset-lazim/", "hesaplayıcımız") + " sonucu hemen gösterir."], ["Naylon torba aslında naylon mu?", "Hayır. Günlük dilde naylon denir, malzemesi polietilendir (PE)."]],
  ilgili: ["koruklu-poset", "agir-hizmet-torbasi", "jelatin-poset", "hisir-poset"] },

{ yol: "tek-kullanimlik-onluk", ust: "torba", ad: "Tek kullanımlık önlük", ozet: "Boyundan geçmeli plastik önlük", form: "Torba",
  baslik: "Tek Kullanımlık Önlük: Naylon Önlük Toptan | Mag Ambalaj", h1: "Tek kullanımlık önlük",
  aciklama: "Tek kullanımlık plastik önlük üretimi: mutfak, gıda hazırlama, kuaför ve temizlik için hafif naylon önlük. Boyundan geçmeli, uzun boy, toptan.",
  lead: "Boyundan geçen, uzun boylu hafif plastik önlük. Kıyafeti sıvıdan ve kirden korur, kullanımdan sonra atılır.",
  foto: "tek-kullanimlik-onluk", alt: "Tek kullanımlık plastik önlük, boyundan geçmeli",
  spec: [["Malzeme", "Şeffaf plastik film"], ["Biçim", "Boyundan geçmeli, uzun boy"], ["Kullanım", "Tek kullanımlık"], ["Yer", "Mutfak, gıda hazırlama, kuaför, temizlik"], ["Sipariş", "Toptan"]],
  bolum: [
    ["Nerelerde kullanılır?", m(ul("<b>Mutfak ve toplu yemek:</b> hazırlık, yıkama ve servis", "<b>Et ve balık işleme:</b> sıvıdan koruma", "<b>Kuaför ve güzellik:</b> boya ve bakım uygulamaları", "<b>Okul ve atölye:</b> boya ve el işi çalışmaları", "<b>Temizlik:</b> ıslak zemin ve bulaşık"))],
    ["Hijyen kullanımına dair", m(p("Ürün genel hijyen ve kıyafet koruma içindir; tıbbi koruyucu donanım değildir. İki farklı iş arasında değiştirilmesi bulaşmayı azaltır."))],
    ["Toptan önlük siparişi", m(p("Aylık kullanım adedinizi ve istediğiniz ölçüyü yazın. Yanında " + L("cop-torbasi", "çöp torbası") + " ve " + L("gida-streci", "gıda streci") + " ihtiyacınızı da aynı siparişte toplayabilirsiniz. " + ULAS))]
  ],
  sss: [["Tek kullanımlık önlük fiyatı neye göre belirlenir?", "Ölçü, kalınlık ve adede göre teklif veriyoruz."], ["Renk seçeneği var mı?", "Standart ürün şeffaftır; diğer renkler için miktarla birlikte sorabilirsiniz."]],
  ilgili: ["cop-torbasi", "gida-streci", "plast-kagit", "naylon-torba"] },

/* ---------- 29.12.2026: işletme türüyle arayanlar için (Search Console: "pastane poşeti", "toptan poşet" görünüyor ama sayfası yoktu) ---------- */
{ guncel: "2026-12-29", yol: "toptan-poset", ust: "", ad: "Toptan poşet", ozet: "Koliyle ya da kiloyla, düzenli sevkiyat", form: "Diğer", film: "kurumsal", filmMetin: "Silivri’deki tesisimizden kısa bir tur.",
  baslik: "Toptan Poşet: Rulo, Atlet, Baskılı, Streç | Mag Ambalaj", h1: "Toptan poşet",
  aciklama: "Toptan poşet üretimi ve satışı: rulo, atlet, mağaza, vakum poşet, torba ve streç film. Baskısız atlet poşette 20 kg, baskılı siparişte 200 kg’dan başlar.",
  lead: "Market, toptancı, ambalaj bayisi ve fabrikaların poşet, torba ve streç ihtiyacını Silivri’deki tesisimizde üretiyoruz. Siz isteyin, biz üretelim.",
  foto: "magpack-rulo-poset", alt: "Toptan rulo poşet, 20 ruloluk magpack kolisi",
  spec: [["Baskısız atlet poşet", "20 kg’dan başlar"], ["Baskılı poşet", "200 kg’dan başlar, en fazla 4 renk"], ["Rulo poşet", "Koliyle; her kolide 20 rulo"], ["Teslim", "Baskılıda onaydan sonra ortalama 10–15 iş günü"], ["Satış", "Yurt içi ve ihracat"]],
  bolum: [
    ["Toptan poşet çeşitlerimiz", tb(["Ürün", "Sipariş birimi", "Kimler alıyor?"], [[L("rulo-poset", "Rulo poşet"), "Koli", "Market, manav, pazarcı, ambalaj toptancısı"], [L("atlet-poset", "Atlet poşet"), "Kilo", "Market, fırın, restoran"], [L("magaza-poseti", "Mağaza poşeti"), "Kilo", "Giyim, ayakkabı, hediyelik"], [L("vakum-poset", "Vakum poşet"), "Adet ya da kilo", "Kasap, şarküteri, gıda üreticisi"], [L("bantli-poset", "Bantlı poşet") + ", " + L("jelatin-poset", "jelatin"), "Adet ya da kilo", "Tekstil, kırtasiye, e-ticaret"], [L("endustriyel-poset", "Endüstriyel poşet"), "Kilo", "Fabrika, depo, gıda paketleme"], [L("palet-streci", "Palet streci") + ", " + L("gida-streci", "gıda streci"), "Rulo", "Lojistik, market, toplu yemek"]], "Toptan poşet çeşitleri")],
    ["Toptancılar ve ambalaj bayileri için", m(p("Kendi markamız <b>magpack</b> rulo poşeti standart ve EKO seride, üçer boyda koliyle veriyoruz. Kendi markanızla ürettirmek isterseniz baskılı atlet ve mağaza poşetinde logonuzu basıyoruz."), p("Aylık tüketiminizi yazarsanız üretimi ve sevkiyatı ona göre planlarız; tekrar siparişte ölçünüz ve baskınız kayıtlı kalır."))],
    ["Teklif için gereken bilgi", m(ul("Ürün ve kullanım yeri", "Ölçü ya da kullandığınız poşetin fotoğrafı", "Aylık miktar: kilo, koli ya da adet", "Baskı istiyorsanız logonuz ve renk sayısı"), p("Kaç kiloya ihtiyacınız olduğunu " + L("/rehber/kac-kilo-poset-lazim/", "poşet hesaplayıcımızda") + " görebilirsiniz. " + ULAS))]
  ],
  sss: [], ilgili: ["rulo-poset", "atlet-poset", "baskili-poset", "palet-streci"] },

{ guncel: "2026-12-29", yol: "market-poseti", ust: "atlet-poset", ad: "Market poşeti", ozet: "Kasa için atlet, reyon için rulo", form: "Atlet poşet", film: "magpack", filmMetin: "Rulo poşetin reyondaki kullanımı ve magpack koli düzeni.",
  baslik: "Market Poşeti: Kasa ve Reyon için Toptan | Mag Ambalaj", h1: "Market poşeti",
  aciklama: "Market poşeti üretimi: kasa için baskılı ya da baskısız atlet poşet, reyon için rulo poşet, kasa içi torba ve gıda streci. Marketler için toptan sipariş.",
  lead: "Kasada taşıma, reyonda ürün koyma, depoda sevkiyat: marketin bütün poşet ihtiyacını tek yerden karşılıyoruz.",
  foto: "hisir-poset-beyaz-atlet", alt: "Beyaz market poşeti, saplı atlet poşet", foto2: ["manav-poseti", "Market reyonunda rulo poşet ve sebze dolu poşet"],
  spec: [["Kasa poşeti", "Atlet poşet, HDPE veya LDPE"], ["Hazır ölçüler", "24×40, 27×50 ve 30×60 cm; özel ölçü yapılır"], ["Reyon poşeti", "magpack rulo poşet, üç boy"], ["Baskı", "4 renge kadar, market adınız ve logonuzla"], ["En az sipariş", "Baskısız 20 kg, baskılı 200 kg"]],
  bolum: [
    ["Marketin hangi noktasında hangi poşet?", tb(["Nokta", "Ürün"], [["Kasa", L("atlet-poset", "Atlet poşet") + ", baskılı ya da düz"], ["Sebze ve meyve reyonu", L("rulo-poset", "magpack rulo poşet")], ["Kasap ve şarküteri", L("vakum-poset", "Vakum poşet") + ", " + L("gida-streci", "gıda streci") + ", " + L("plast-kagit", "plast kağıt")], ["Unlu mamul", L("ekmek-poseti", "Ekmek poşeti") + " ve fırıncı rulo"], ["Depo ve sevkiyat", L("kasa-torbasi", "Kasa torbası") + ", " + L("palet-streci", "palet streci")]], "Market poşetleri")],
    ["Market adınız poşetinizde", m(p("Atlet poşette market adınızı, logonuzu ve iletişim bilginizi 4 renge kadar basıyoruz. Baskıdan önce tasarımı onayınıza sunuyoruz. Zincir marketlerde bütün şubeler için aynı ölçü ve renkte üretim yapılır."))],
    ["Ücretli poşet ve baskı bilgisi", m(p("Kasada verilen taşıma poşetinin ücreti ve üzerindeki zorunlu bilgiler yönetmelikle belirleniyor. Güncel ücret ve kurallar " + L("/rehber/poset-ucreti-2027/", "2027 poşet ücreti") + " sayfamızda. Baskı tasarımını bu bilgilere göre hazırlıyoruz. " + ULAS))]
  ],
  sss: [], ilgili: ["rulo-poset", "hisir-poset", "kasa-torbasi", "baskili-poset"] },

{ guncel: "2026-12-29", yol: "pastane-poseti", ust: "magaza-poseti", ad: "Pastane poşeti", ozet: "Kutu ve paket servis için baskılı", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.",
  baslik: "Pastane Poşeti: Baskılı, Kutuya Göre Ölçü | Mag Ambalaj", h1: "Pastane poşeti",
  aciklama: "Pastane poşeti üretimi: pasta ve kurabiye kutusuna göre baskılı atlet, el geçmeli ve kulplu poşet. 4 renge kadar baskı, 200 kg’dan başlayan sipariş.",
  lead: "Pasta, baklava ve kurabiye kutusunu dik taşıyan, üzerinde pastanenizin adı olan poşet. Ölçüyü kutunuza göre üretiyoruz.",
  foto: "baskili-atlet-poset", alt: "Baskılı pastane poşeti, saplı atlet model",
  spec: [["Modeller", "Atlet, el geçmeli, kulplu"], ["Malzeme", "HDPE, LDPE"], ["Ölçü", "Kutunuzun en, boy ve yüksekliğine göre"], ["Baskı", "4 renge kadar; altın ve gümüş yaldız dahil"], ["En az sipariş", "Baskılı 200 kg"]],
  bolum: [
    ["Pastanede kullanılan poşet ve ambalajlar", tb(["İhtiyaç", "Ürün"], [["Yaş pasta ve baklava kutusu", "Geniş körüklü " + L("atlet-poset", "atlet poşet")], ["Kurabiye ve çikolata kutusu", L("el-gecmeli-poset", "El geçmeli poşet")], ["Hediyelik ve özel gün", L("kulplu-poset", "Kulplu poşet") + ", yaldız baskı seçeneğiyle"], ["Tek tek kurabiye ve şekerleme", L("jelatin-poset", "Jelatin poşet")], ["Ekmek ve simit", L("ekmek-poseti", "İnce form ekmek poşeti")], ["Tepsi ve tabak kapatma", L("gida-streci", "Gıda streci")]], "Pastane ambalajları")],
    ["Kutu poşette dik dursun", m(p("Atlet poşetin yan körüğü kutunun derinliğine göre belirlenir; kutu yatmadan, kreması bozulmadan taşınır. Bize kutunuzun ölçüsünü ya da cetvelle çekilmiş bir fotoğrafını göndermeniz yeterli."))],
    ["Pastaneniz için baskı", m(p("Adınız, logonuz, telefonunuz ve sosyal medya hesabınız poşette yer alabilir. Tasarımı üretimden önce onayınıza sunuyoruz. Fırın ve pastanelerin poşetleri hakkında daha fazlası " + L("/rehber/firin-pastane-poseti/", "fırın ve pastane sayfamızda") + ". " + ULAS))]
  ],
  sss: [], ilgili: ["ekmek-poseti", "baskili-poset", "jelatin-poset", "el-gecmeli-poset"] },

{ guncel: "2026-12-29", yol: "kasap-poseti", ust: "vakum-poset", ad: "Kasap poşeti", ozet: "Vakum, rulo, plast kağıt ve streç", form: "Vakum poşet", film: "vakum", filmMetin: "Et, şarküteri ve kuru gıda için vakum poşet.",
  baslik: "Kasap Poşeti: Vakum, Rulo ve Taşıma Poşeti | Mag Ambalaj", h1: "Kasap poşeti",
  aciklama: "Kasap ve et marketler için poşet: PA/PE vakum poşet, rulo poşet, plast kağıt, gıda streci ve baskılı atlet poşet. Hazır ve özel ölçüde toptan üretim.",
  lead: "Etin saklanması, tezgâhta sunumu ve müşteriye teslimi için gereken poşetlerin hepsini üretiyoruz.",
  foto: "kasap-vakum-poseti", alt: "Kasap için vakum poşet içinde et",
  spec: [["Vakum poşet", "PA/PE, standart 80 mikron"], ["Vakum ölçüleri", "18×22’den 45×70 cm’ye 13 hazır ölçü"], ["Gıda streci", "8 ve 9 mikron, 45 cm × 1500 m"], ["Taşıma poşeti", "Beyaz, siyah ya da baskılı atlet"], ["Belge", "ISO 22000 ve gıda işletme kaydı"]],
  bolum: [
    ["Kasapta kullanılan poşetler", tb(["Ürün", "Kullanım"], [[L("vakum-poset", "Vakum poşet"), "Parça et, kıyma, köfte, sucuk; dolap ve dondurucu"], [L("plast-kagit", "Plast kağıt"), "Dilimlenen etin arasına"], [L("gida-streci", "Gıda streci"), "Tabaklı et ve tavuk"], [L("rulo-poset", "Rulo poşet"), "Tezgâhta ilk poşet"], [L("atlet-poset", "Atlet poşet"), "Müşteriye taşıma poşeti; baskılı ya da baskısız"], [L("kasa-torbasi", "Kasa torbası"), "Et kasasının içine"]], "Kasap poşetleri")],
    ["Hazır ve özel ölçü", m(p("Vakum poşette on üç hazır ölçümüz var; ürününüz farklıysa istediğiniz ölçü ve kalınlıkta üretiyoruz. Ölçülerin tamamı " + L("/rehber/kasap-sarkuteri-vakum-poset/", "kasap ve şarküteri sayfamızda") + "."))],
    ["Kasabınızın adı poşetinizde", m(p("Taşıma poşetine adınızı, logonuzu ve telefonunuzu 4 renge kadar basıyoruz; baskılı siparişte en az miktar 200 kg’dır. " + ULAS))]
  ],
  sss: [], ilgili: ["plast-kagit", "gida-streci", "siyah-poset", "rulo-poset"] },

{ guncel: "2026-12-29", yol: "butik-poseti", ust: "magaza-poseti", ad: "Butik poşeti", ozet: "Butik, ayakkabı ve çanta mağazaları için", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Mağazanızdan çıkan her poşet markanızı taşır.",
  baslik: "Butik Poşeti: Logolu, Yaldız Baskılı Üretim | Mag Ambalaj", h1: "Butik poşeti",
  aciklama: "Butik poşeti üretimi: logolu el geçmeli, takviyeli ve kulplu poşet. Mat ya da parlak zemin, altın ve gümüş yaldız dahil 4 renge kadar baskı, özel ölçü.",
  lead: "Müşteriniz mağazadan çıktığında markanız yanında yürür. Zemin rengi, kulp ve baskı butiğinizin görünümüne göre üretilir.",
  foto: "el-gecmeli-poset", alt: "Kırmızı butik poşeti, el geçmeli model",
  spec: [["Modeller", "El geçmeli, takviyeli, kulplu"], ["Örnek ölçüler", "22,5×30, 33×40, 40×50, 50×38 ve 60×48 cm"], ["Görünüm", "Mat veya parlak; beyaz, siyah, krem ya da kurumsal renginiz"], ["Baskı", "4 renge kadar; altın ve gümüş yaldız dahil"], ["En az sipariş", "Baskılı 200 kg"]],
  bolum: [
    ["Butik için poşet modelleri", tb(["Model", "Uygun ürün", "Duruşu"], [[L("el-gecmeli-poset", "El geçmeli"), "Takı, aksesuar, tişört", "Düz ve sade, geniş baskı alanı"], [L("takviyeli-poset", "Takviyeli"), "Pantolon, kazak, birden çok parça", "El yeri güçlendirilmiş, tok"], [L("kulplu-poset", "Kulplu"), "Ayakkabı kutusu, çanta, mont", "Kolda taşınır, kulp rengi seçilir"], [L("siyah-poset", "Siyah zemin"), "Kozmetik, takı, özel koleksiyon", "Altın ya da gümüş yaldız logo ile"]], "Butik poşeti modelleri")],
    ["Tasarımdan teslimata", m(p("Logonuzu gönderin, poşete yerleştirip onayınıza sunalım. Onaydan sonra üretim ortalama 10–15 iş günü sürer. Aynı baskı kalıbı, tasarım değişmediği sürece sonraki siparişlerinizde yeniden kullanılır."))],
    ["Farklı boylar bir arada", m(p("Küçük aksesuar poşetinden mont poşetine kadar aynı tasarımın farklı boylarını üretiyoruz. Hangi ürünler için istediğinizi yazın, boyları birlikte belirleyelim. " + ULAS))]
  ],
  sss: [], ilgili: ["kulplu-poset", "takviyeli-poset", "tekstil-poseti", "baskili-poset"] },

{ guncel: "2026-12-29", yol: "eczane-poseti", ust: "magaza-poseti", ad: "Eczane poşeti", ozet: "Küçük boy, eczane adı baskılı", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Baskılı poşetlerimizden örnekler.",
  baslik: "Eczane Poşeti: Baskılı, Küçük Boy, Toptan | Mag Ambalaj", h1: "Eczane poşeti",
  aciklama: "Eczane poşeti üretimi: eczane adı, adres ve telefon baskılı küçük boy el geçmeli ve atlet poşet. 22,5×30, 24×40 cm ve özel ölçü, 4 renge kadar baskı.",
  lead: "İlaç kutusu, şişe ve kozmetik için küçük boy poşet. Eczanenizin adı, adresi ve telefonu üzerinde.",
  foto: "takviyeli-poset", alt: "Beyaz eczane poşeti, takviyeli model",
  spec: [["Modeller", "El geçmeli, atlet, takviyeli"], ["Örnek ölçüler", "22,5×30, 24×40 ve 33×40 cm"], ["Zemin", "Beyaz, siyah ya da istediğiniz renk"], ["Baskı", "4 renge kadar"], ["En az sipariş", "Baskılı 200 kg"]],
  bolum: [
    ["Eczanede kullanılan poşetler", tb(["Poşet", "Kullanım"], [[L("el-gecmeli-poset", "Küçük el geçmeli"), "Reçeteli ilaç, birkaç kutu"], [L("atlet-poset", "Atlet poşet"), "Çok kutulu alışveriş, mama ve bez gibi hacimli ürün"], [L("siyah-poset", "Siyah poşet"), "İçinin görünmemesi istenen ürünler"], [L("takviyeli-poset", "Takviyeli poşet"), "Kozmetik ve hediye paketi"]], "Eczane poşetleri")],
    ["Baskıda neler yer alabilir?", m(ul("Eczane adı ve logonuz", "Adres, telefon ve WhatsApp hattı", "Karekod: konum ya da internet sayfanız"), p("Tasarımı üretimden önce onayınıza sunuyoruz."))],
    ["Eczane grupları ve ecza depoları", m(p("Birden çok eczane için aynı ölçüde, farklı baskıyla üretim yapabiliriz; her baskının en az miktarı ayrı hesaplanır. " + ULAS))]
  ],
  sss: [], ilgili: ["el-gecmeli-poset", "siyah-poset", "baskili-poset", "butik-poseti"] },

{ guncel: "2026-12-29", yol: "fuar-poseti", ust: "magaza-poseti", ad: "Fuar ve promosyon poşeti", ozet: "Katalog ve tanıtım dağıtımı için", form: "Mağaza poşeti", baski: "Baskılı", film: "baskili", filmMetin: "Baskılı poşetlerimizden örnekler.",
  baslik: "Fuar Poşeti ve Promosyon Poşeti, Baskılı | Mag Ambalaj", h1: "Fuar ve promosyon poşeti",
  aciklama: "Fuar poşeti ve promosyon poşeti üretimi: katalog, broşür ve hediye dağıtımı için logolu el geçmeli ve takviyeli poşet. Tüm yüzey baskı, 200 kg’dan başlar.",
  lead: "Ziyaretçiniz kataloğunuzu taşırken bütün fuar firmanızın adını görür. Logonuz, web adresiniz ve stant numaranız poşette.",
  foto: "kulplu-poset", alt: "Kulplu fuar ve promosyon poşeti",
  spec: [["Modeller", "El geçmeli, takviyeli, kulplu"], ["Örnek ölçüler", "33×40 ve 40×50 cm; özel ölçü yapılır"], ["Baskı", "4 renge kadar, tüm yüzey seçeneği"], ["Teslim", "Onaydan sonra ortalama 10–15 iş günü"], ["En az sipariş", "200 kg"]],
  bolum: [
    ["Nerede kullanılıyor?", m(ul("<b>Fuar ve kongre:</b> katalog, broşür ve hediye dağıtımı", "<b>Açılış ve kampanya:</b> mağaza açılışı, sezon kampanyası", "<b>Kurum ve belediye:</b> etkinlik ve bilgilendirme dağıtımı", "<b>Bayi toplantısı:</b> tanıtım seti ve hediye"))],
    ["Katalog için poşet", tb(["Ölçü", "Alır"], [["33×40 cm", "A4 katalog, broşür ve küçük hediye"], ["40×50 cm", "Birden çok katalog, tişört, ajanda"], ["Özel ölçü", "Tanıtım setinize göre"]], "Fuar poşeti ölçüleri")],
    ["Fuar tarihinizi yazın", m(p("Baskılı üretim, tasarım onayından sonra ortalama 10–15 iş günü sürer. Fuar tarihinizi teklif isteğinize ekleyin, üretimi ona göre planlayalım. " + ULAS))]
  ],
  sss: [], ilgili: ["el-gecmeli-poset", "takviyeli-poset", "baskili-poset", "kulplu-poset"] },

{ guncel: "2026-12-29", yol: "tekstil-poseti", ust: "bantli-poset", ad: "Tekstil poşeti", ozet: "Tişört, gömlek ve iç giyim paketi", form: "Bantlı poşet", film: "bantli", filmMetin: "Tekstil, kırtasiye ve e-ticaret için bantlı poşet.",
  baslik: "Tekstil Poşeti: Bantlı, Şeffaf, Ölçüye Göre | Mag Ambalaj", h1: "Tekstil poşeti",
  aciklama: "Tekstil poşeti üretimi: tişört, gömlek, iç giyim ve ev tekstili için bantlı şeffaf poşet, jelatin ve koli içi körüklü torba. Baskılı ya da baskısız.",
  lead: "Konfeksiyon atölyeleri, tekstil markaları ve e-ticaret satıcıları için ürünü tozdan koruyan, elle kapanan şeffaf poşet.",
  foto: "jelatin-poset", alt: "Tekstil poşeti içinde katlanmış beyaz tişört",
  spec: [["Modeller", "Bantlı, jelatin, körüklü"], ["Malzeme", "PE, PP, OPP, CPP"], ["Ölçü", "En × boy + kapak; örnek 33×45+5 cm"], ["Baskı", "Baskısız ya da markanıza göre"], ["Kapama", "Yapışkan bant; makine gerekmez"]],
  bolum: [
    ["Tekstilde kullanılan poşetler", tb(["Poşet", "Kullanım"], [[L("bantli-poset", "Bantlı poşet"), "Tişört, gömlek, pijama; tek tek paketleme"], [L("jelatin-poset", "Jelatin poşet"), "Çorap, iç giyim, aksesuar; berrak görünüm"], [L("koruklu-poset", "Körüklü poşet"), "Havlu, nevresim, yastık; hacimli ürün"], [L("kasa-torbasi", "Koli içi torba"), "Koliyi nemden ve tozdan ayırır"], [L("palet-streci", "Palet streci"), "Kolilerin palete sabitlenmesi"]], "Tekstil poşetleri")],
    ["Ölçü ürününüze göre", m(p("Katlanmış ürünün enini, boyunu ve kalınlığını yazın; kapak payını ekleyip ölçüyü çıkaralım. Beden ve ürün çeşidine göre birden çok ölçü aynı siparişte planlanabilir."))],
    ["Marka baskısı", m(p("Poşet üzerine markanızı, beden bilgisini ya da uyarı metnini basabiliyoruz. Mağaza için taşıma poşeti de gerekiyorsa " + L("butik-poseti", "butik poşeti") + " sayfamıza bakabilirsiniz. " + ULAS))]
  ],
  sss: [], ilgili: ["jelatin-poset", "koruklu-poset", "butik-poseti", "kasa-torbasi"] }
];

/* ürün listesi sayfasına (/urunler/) eklenen dizin */
export const DIZIN = [["Market ve manav", ["rulo-poset", "atlet-poset", "hisir-poset", "ekmek-poseti", "siyah-poset", "naylon-torba", "cop-torbasi", "market-poseti", "toptan-poset"]], ["Mağaza ve marka", ["magaza-poseti", "baskili-poset", "kulplu-poset", "el-gecmeli-poset", "takviyeli-poset", "bantli-poset", "jelatin-poset", "butik-poseti", "pastane-poseti", "eczane-poseti", "fuar-poseti", "tekstil-poseti"]], ["Gıda paketleme", ["vakum-poset", "kasap-poseti", "bakliyat-poseti", "gida-streci", "durum-poseti", "lavas-poseti", "plast-kagit", "bardak-poseti", "tek-kullanimlik-onluk"]], ["Sanayi ve depo", ["endustriyel-poset", "strec-film", "palet-streci", "kasa-torbasi", "agir-hizmet-torbasi", "torba", "koruklu-poset"]]];
