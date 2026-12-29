/* magambalaj.com/rehber sayfalarının içeriği. Yalnız onaylı firma bilgisi yazılır (kaynak: mag-yonetim/katalog/OKU.md).
   KURALLAR: magpack ruloda cm / kilo yazılmaz • rulo poşete özel baskı yok • fiyat yazılmaz • "doğada çözünür" denmez • resmi kurallar kaynak bağlantısıyla. */
export const B = (g, w = 720, h = 860) => ({ g, w, h });
const p = (...a) => a.map(x => `<p>${x}</p>`).join("");
const ul = (...a) => `<ul class="duz">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const tb = (bas, sat) => `<div class="tb" tabindex="0" role="region" aria-label="Tablo"><table><thead><tr>${bas.map(b => `<th scope="col">${b}</th>`).join("")}</tr></thead><tbody>${sat.map(s => `<tr>${s.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const bol = (h2, ic, film) => ({ h2, ic, film });
const U = { rulo: "/urunler/rulo-poset/", atlet: "/urunler/atlet-poset/", magaza: "/urunler/magaza-poseti/", torba: "/urunler/torba/", bantli: "/urunler/bantli-poset/", strec: "/urunler/strec-film/", end: "/urunler/endustriyel-poset/", vakum: "/urunler/vakum-poset/", olcu: "/olcu-rehberi/" };
const a = (u, t) => `<a class="lk" href="${u}">${t}</a>`, dis = (u, t) => `<a href="${u}" target="_blank" rel="noopener nofollow">${t}</a>`;
const R = "/rehber/";

export const SAYFALAR = [
{
 yol: "poset-ucreti-2027", kisa: "2027 poşet ücreti ve kuralları", ozet: "Yeni ücret, hangi poşet ücretsiz verilir, kalınlık ve baskı kuralları",
 baslik: "2027 Poşet Ücreti Ne Kadar? Poşet Parası 1,30 TL", h1: "2027 poşet ücreti ne kadar? İşletmeler için kurallar", guncel: "2026-12-28",
 aciklama: "Market poşeti 1 Ocak 2027’den itibaren 1,30 TL (2026’da 1 TL). Hangi poşet ücretsiz, işletmeler neye uymalı: kalınlık, barkod ve Sıfır Atık logosu kuralları.",
 lead: "Plastik taşıma poşeti 1 Ocak 2027’den itibaren vergiler dahil adet başına 1,30 TL’den satılacak. Bu tutarın altında ya da üstünde ücret alınamaz.",
 gorsel: B("a08"), alt: "Baskısız beyaz atlet poşet", wa: "poşet ücreti yazınızı okudum, ücrete tabi poşet için bilgi almak istiyorum",
 bolum: [
  bol("Poşet ücreti yıllara göre nasıl değişti?", tb(["Dönem", "Adet fiyatı (vergiler dahil)"], [["2019–2024", "25 kuruş"], ["2025", "50 kuruş"], ["2026", "1 TL"], ["1 Ocak 2027’den itibaren", "<b>1,30 TL</b>"]]) + `<p class="gv">Ücret, poşetin boyuna ve içindeki ürüne göre değişmez. Karar 18 Aralık 2026 tarihli Bakanlık oluruyla güncellendi.</p>`),
  bol("Hangi poşet ücretsiz verilebilir?", `<div class="metin">${p("Açık satılan gıdayı koymak için kullanılan ince poşet ücretsizdir. Manav, fırın ve şarküteri reyonundaki poşet bu gruba girer. Üç koşulun üçü birden sağlanmalıdır:")}${ul("Çift kat kalınlığı 15 mikron ve altında olacak.", "Körük ve sap dahil 500×350 mm’den küçük olacak.", "Yalnızca açık gıdanın hijyeni için kullanılacak; ekmek, sebze, meyve, peynir ve zeytin gibi.")}${p("Kargo poşetleri, eczanede yalnız ilaç için verilen küçük ince poşetler, canlı su ürünü poşetleri ve kuru temizleme gibi ürün satılmayan yerlerin poşetleri de ücret dışındadır.")}</div>`, 1),
  bol("Ücrete tabi poşet nasıl olmalı?", tb(["Konu", "Kural"], [["Kalınlık", "Çift kat en az 40 mikron. 15 ile 40 mikron arasındaki poşet taşıma amacıyla verilemez."], ["Barkod", "Poşet barkodlu üretilir."], ["Baskı", "Bir yüzünde Sıfır Atık logosu ve çevreci slogan bulunur. Diğer yüzde işletmenin markası olabilir."], ["Fiş ve duyuru", "Poşet satış belgesinde adet olarak gösterilir, ücreti müşterinin görebileceği yere yazılır."], ["Beyan", "Satış noktası poşet satışını beyan eder ve geri kazanım katılım payını öder."]]) + `<p class="gv">Kendi logonuzu bastıracaksanız tasarımda Sıfır Atık logosuna ve barkoda yer ayırın. Ölçüyü ve baskıyı ${a(R + "baskili-poset-nasil-yaptirilir/", "baskılı poşet rehberimizde")} anlattık.</p>`),
  bol("2027’de zincir mağaza ve internet satışında ne değişiyor?", `<div class="metin">${ul("Zincir mağazalar kasada plastik poşetin yanında kâğıt torba, bez çanta ya da file gibi bir seçenek bulundurur.", "Bu seçenekler poşetle aynı fiyata, daha ucuza ya da ücretsiz sunulursa zincir mağazanın plastik poşet bulundurması gerekmez.", "İnternet ve telefon siparişinde ürün plastik poşetle gidiyorsa müşteriye başka bir taşıma seçeneği de sunulur.")}</div>`, 1),
 ],
 sss: [["Manav reyonundaki rulo poşet ücretli mi?", "Açık gıda için kullanılıyor, çift kat kalınlığı 15 mikronu geçmiyor ve 500×350 mm’den küçükse ücretsizdir. Aynı poşet kasada alışverişi taşımak için verilemez."], ["Bakkal da poşeti 1,30 TL’den mi satacak?", "Evet. Kural işletmenin büyüklüğüne göre değişmez; ücrete tabi poşet her satış noktasında aynı fiyattan satılır."], ["Logomuzu ücretli poşete bastırabilir miyiz?", "Evet. Bir yüzde Sıfır Atık logosu ve slogan bulunur, diğer yüzde markanız yer alabilir."]],
 kaynak: [["Usul ve Esaslar 2027 güncellemesi", "https://www.alomaliye.com/2026/12/19/plastik-posetlerin-ucretlendirilmesine-iliskin-usul-ve-esaslar-2027/"], ["Usul ve Esaslar metni (muafiyet, kalınlık, barkod, logo)", "https://www.alomaliye.com/2025/12/28/2026-yili-plastik-poset-fiyatlari/"], ["Fiyatın yıllara göre değişimi", "https://sanayigazetesi.com.tr/ekonomi/yuzde-30luk-zam-sanayiciye-yetmiyor-posetin-gercek-maliyeti-ne-273681"]],
 not: "Bu sayfa bilgi içindir. Uygulamada Çevre, Şehircilik ve İklim Değişikliği Bakanlığı’nın yayımladığı metin geçerlidir; beyan konusunda mali müşavirinize danışın.",
 ilgili: ["market-manav-poseti", "baskili-poset-nasil-yaptirilir", "tek-kullanimlik-plastik-yasagi"], urun: ["atlet", "magaza", "rulo"], onem: 1
},
{
 yol: "silivri-poset-toptan", kisa: "Silivri ve çevresi için poşet üretimi", ozet: "Kendi tesisimizde üretim ve teslim",
 baslik: "Silivri Ambalaj Firması: Toptan ve Baskılı Poşet Üretimi", h1: "Silivri’de ambalaj ve toptan poşet üretimi", guncel: "2026-12-29",
 aciklama: "Silivri ambalaj ve poşet üreticisi: rulo, atlet, baskılı ve vakum poşet, palet ve gıda streci. Market, manav, fırın ve mağazalar için. Teklif isteyin.",
 lead: "Tesisimiz Silivri’de, E-5 üzerinde. Çevredeki market, manav, fırın, kasap ve mağazalar için rulo, atlet, baskılı ve vakum poşet ile streç film üretiyoruz. Siz isteyin, biz üretelim.",
 gorsel: { g: "tesis", w: 1600, h: 810, genis: 1 }, alt: "Mag Ambalaj Silivri üretim tesisi", wa: "Silivri ve çevresi için toptan poşet fiyatı almak istiyorum",
 bolum: [
  bol("Hangi işletme ne alıyor?", tb(["İşletme", "En çok kullanılan"], [["Market, bakkal", `${a(U.rulo, "Rulo poşet")}, ${a(U.atlet, "atlet poşet")}, gıda streci`], ["Manav, pazarcı", `${a(U.rulo, "Rulo poşet")}, atlet poşet, ${a(U.end, "kasa torbası")}`], ["Fırın, pastane", `${a(U.atlet, "Baskılı ya da düz atlet poşet")}, kasa torbası`], ["Kasap, şarküteri", `${a(U.vakum, "Vakum poşet")}, gıda streci, atlet poşet`], ["Restoran, dönerci", `${a(U.torba, "Dürüm ve lavaş poşeti")}, atlet poşet`], ["Mağaza", `${a(U.magaza, "Kulplu ve el geçmeli poşet")}, ${a(U.bantli, "bantlı poşet")}`], ["Fabrika, depo", `${a(U.strec, "Palet streci")}, ${a(U.end, "ağır hizmet torbası")}`]])),
  bol("Üreticiyle çalışmanın avantajı", `<div class="metin">${ul("<b>Doğrudan muhatap.</b> Teklifinizi üretimi yapan firma hazırlar.", "<b>Ölçü sizin.</b> Hazır boyların yanında istediğiniz ölçüde üretim yapıyoruz.", "<b>Aynı yer, aynı muhatap.</b> Tekrar siparişte ölçünüz ve baskınız kayıtlı kalır.")}</div>`, 1),
  bol("Nasıl sipariş verilir?", `<ol class="steps"><li><h3>Yazın</h3><p>Hangi poşeti, ne için kullandığınızı ve ayda ne kadar gittiğini yazın. Elinizdeki poşetin fotoğrafı da yeter.</p></li><li><h3>Fiyatı görün</h3><p>Ölçü ve miktara göre teklif gönderiyoruz.</p></li><li><h3>Teslim alın</h3><p>Teslim gününü siparişte birlikte belirliyoruz.</p></li></ol>`),
  bol("Silivri ve çevre ilçeler", `<div class="metin"><p>Silivri ve çevre ilçelere kendi aracımızla geliyoruz: Çatalca, Büyükçekmece, Marmara Ereğlisi, Çorlu ve Çerkezköy yakınımızdaki ilçeler. İstanbul’un geri kalanına, Trakya’ya ve bütün Türkiye’ye sevkiyatın şeklini ve gününü siparişte birlikte belirliyoruz.</p><p>Bütün çeşitler için <a class="lk" href="/urunler/toptan-poset/">toptan poşet</a>, işletmenize göre <a class="lk" href="/urunler/market-poseti/">market</a>, <a class="lk" href="/urunler/pastane-poseti/">pastane</a>, <a class="lk" href="/urunler/kasap-poseti/">kasap</a>, <a class="lk" href="/urunler/butik-poseti/">butik</a> ve <a class="lk" href="/urunler/eczane-poseti/">eczane poşeti</a> sayfalarımıza bakabilirsiniz.</p></div>`, 1),
 ],
 sss: [["Az miktar alabilir miyim?", "Baskısız ve stokta olan ürünlerde koliyle başlayabilirsiniz. Baskılı poşette en az sipariş 200 kg’dır."], ["Fabrikanız nerede?", "Cumhuriyet Mah. Meclis Cad. No:62, Silivri. E-5 üzerindeyiz. Gelmeden önce 0212 652 66 45’ten arayın."], ["Hangi ilçelere veriyorsunuz?", "Silivri ve çevre ilçelere kendi aracımızla geliyoruz; yurt içine ve ihracata da çalışıyoruz. Adresinizi yazın, teslim şeklini ve gününü söyleyelim."]],
 ilgili: ["market-manav-poseti", "firin-pastane-poseti", "kac-kilo-poset-lazim"], urun: ["rulo", "atlet", "vakum", "strec"], onem: 1
},
{
 yol: "market-manav-poseti", kisa: "Market ve manav için poşet", ozet: "Reyon, kasa ve depo için poşet çeşitleri",
 baslik: "Market ve manav poşeti: hangisini, nerede kullanmalı?", h1: "Market ve manav için hangi poşet?",
 aciklama: "Market ve manavda reyon için rulo poşet, kasa için atlet poşet, kasa içi torba ve streç seçimi. Ücretsiz verilebilen poşetin kalınlık ve boy kuralı.",
 lead: "Reyonda ince rulo poşet, kasada kalın taşıma poşeti gerekir. İkisinin kuralı farklıdır; karıştırılırsa ceza riski doğar.",
 gorsel: B("rs2", 720, 720), alt: "magpack rulo poşet, standart orta boy", wa: "marketim / manavım için poşet teklifi almak istiyorum",
 bolum: [
  bol("Nerede hangi poşet?", tb(["Yer", "Poşet", "Neden"], [["Sebze, meyve ve ekmek reyonu", a(U.rulo, "Rulo poşet"), "Müşteri kendisi koparır, reyonda dağılmaz."], ["Kasa", a(U.atlet, "Atlet poşet"), "Saplı, elde taşınır. Ücrete tabidir; çift kat en az 40 mikron olmalıdır."], ["Şarküteri ve kasap bölümü", `${a(U.strec, "Gıda streci")}, ${a(U.vakum, "vakum poşet")}`, "Tabak kapatma ve dilimli ürün için."], ["Sebze kasası", a(U.end, "Kasa torbası"), "Kasayı temiz tutar, ürün zedelenmez."], ["Depo", a(U.strec, "Palet streci"), "Koliler dağılmadan taşınır."]])),
  bol("magpack rulo poşet: hangi boy?", `<div class="metin">${p("magpack kendi markamızdır. Standart ve EKO seride küçük, orta ve büyük boy bulunur; her kolide 20 rulo vardır.")}${ul("<b>Küçük:</b> kuruyemiş, limon, birkaç parça meyve.", "<b>Orta:</b> bir iki kilo sebze ve meyve. Çoğu manavın en çok kullandığı boy.", "<b>Büyük:</b> karpuz dilimi, lahana, ıspanak gibi hacimli ürün.")}${p("İki boyu birlikte kullanmak poşet tüketimini düşürür: limon için büyük poşet koparılmaz.")}</div>`, 1),
  bol("Kasada ve reyonda uyulacak kural", `<div class="metin">${p(`Reyondaki ince poşet, çift kat 15 mikronu ve 500×350 mm’yi geçmiyorsa açık gıda için ücretsiz verilir. Kasadaki taşıma poşeti ise 2027’de 1,30 TL’den satılır. Ayrıntılar ${a(R + "poset-ucreti-2027/", "2027 poşet ücreti")} sayfamızda.`)}</div>`),
 ],
 sss: [["Rulo poşete logo basıyor musunuz?", "Hayır, rulo poşet baskısızdır. Logonuzu atlet poşete basabiliriz."], ["Bir kolide kaç rulo var?", "Bütün magpack boylarında 20 rulo."], ["Elimdeki rulonun aynısını istiyorum, ne yapmalıyım?", "Poşetin fotoğrafını ve yanına koyduğunuz cetvelin göründüğü bir kareyi WhatsApp’tan gönderin, karşılığını söyleyelim."]],
 ilgili: ["poset-ucreti-2027", "kac-kilo-poset-lazim", "kuruyemis-bakliyat-poseti"], urun: ["rulo", "atlet", "strec", "end"], onem: 1
},
{
 yol: "firin-pastane-poseti", kisa: "Fırın ve pastane için poşet", ozet: "Ekmek, simit ve pasta için poşet seçimi",
 baslik: "Fırın ve pastane poşeti: ölçü, kalınlık ve baskı", h1: "Fırın ve pastane için poşet seçimi",
 aciklama: "Ekmek ve unlu mamul için ince poşet, paket servis için baskılı atlet poşet, ekmek kasası için torba. Ölçü, kalınlık ve logo baskısı bilgisi.",
 lead: "Fırında iki poşet iş görür: ekmek için ince poşet, taşıma için saplı poşet. Logolu saplı poşet, mahallenin içinde dolaşan tabeladır.",
 gorsel: B("e7", 720, 860), alt: "Fırın kasasında kasa torbası", wa: "fırınım / pastanem için poşet teklifi almak istiyorum",
 bolum: [
  bol("Ne için hangi poşet?", tb(["Kullanım", "Poşet"], [["Ekmek ve simit", `İnce ${a(U.torba, "HDPE torba")} ya da küçük atlet poşet`], ["Toplu alışveriş", `${a(U.atlet, "Atlet poşet")}: 24×40, 27×50 ve 30×60 cm hazır ölçüler`], ["Pasta ve kutu", "Kutunun tabanına göre özel ölçü; geniş körüklü poşet"], ["Ekmek kasası", a(U.end, "Kasa torbası")], ["Tepsi ve tezgâh", `${a(U.strec, "Gıda streci")}, plast kağıt`]])),
  bol("Pasta kutusu için ölçü nasıl bulunur?", `<div class="metin">${p("Poşetin eni ile körüğünün toplamı, kutunun eni ile derinliğinin toplamından biraz büyük olmalıdır.")}${p("Örnek: 25×25 cm kutu için en az 28 cm en ve 26 cm körük uygundur. Boy için kutunun yüksekliğine elle tutulacak payı ekleyin.")}${p(`Kutuyu ölçüp bize yazmanız yeterli, ölçüyü biz çıkarırız. Yazım sırası ${a(U.olcu, "ölçü rehberinde")}.`)}</div>`, 1),
  bol("Logolu poşet için bilmeniz gerekenler", `<div class="metin">${ul("Baskılı siparişte en az miktar 200 kg.", "En fazla 4 renk basıyoruz.", "Baskı onayından sonra teslim ortalama 10–15 iş günü.", "Poşet ücretli satılacaksa bir yüzde Sıfır Atık logosu ve barkod bulunur.")}</div>`),
 ],
 sss: [["Ekmek poşeti ücretsiz verilebilir mi?", "Açık satılan ekmek için, çift kat 15 mikronu ve 500×350 mm’yi geçmeyen poşet ücretsizdir."], ["Tek renk baskı yeter mi?", "Çoğu fırın için yeter. Koyu tek renk beyaz poşette uzaktan okunur ve maliyeti düşük tutar."], ["Şubelerimin adresini de yazabilir miyim?", "Evet. Telefon, adres ve sosyal medya hesabı poşette yer alabilir; yazılar okunacak boyda olmalı."]],
 ilgili: ["baskili-poset-nasil-yaptirilir", "poset-ucreti-2027", "restoran-paket-servis-poseti"], urun: ["atlet", "torba", "end"], onem: 2
},
{
 yol: "kasap-sarkuteri-vakum-poset", kisa: "Kasap ve şarküteri için vakum poşet", ozet: "13 hazır ölçü ve özel ölçü",
 baslik: "Kasap ve şarküteri için vakum poşet ölçüleri", h1: "Kasap ve şarküteri için vakum poşet",
 aciklama: "Et, sucuk, peynir ve dilimli ürün için PA/PE vakum poşet. 18×22’den 45×70 cm’ye 13 hazır ölçü, özel ölçü üretim ve toptan sipariş.",
 lead: "Vakum poşet, çok katmanlı PA/PE filmden yapılır ve hava geçişini azaltır. 13 hazır ölçünün yanında istediğiniz ölçüde de üretiyoruz.",
 gorsel: B("v2p"), alt: "Vakum poşette et", wa: "kasap / şarküteri için vakum poşet teklifi almak istiyorum",
 bolum: [
  bol("Hangi ürüne hangi ölçü?", tb(["Ürün", "Sık kullanılan ölçüler (en × boy, cm)"], [["Dilimli kaşar, salam, sucuk", "18×22, 20×25, 20×30"], ["Kıyma, kuşbaşı, köfte", "20×30, 25×35"], ["Biftek, pirzola, tavuk", "25×35, 27×37, 30×40"], ["Kalıp peynir, but", "30×45, 35×50, 40×60"], ["Toptan parça et", "45×45, 45×65, 45×70"], ["Uzun ürün (bonfile, pastırma)", "30×70"]]) + `<p class="gv">Tablo başlangıç içindir. Ölçüden emin değilseniz ürününüzü ve ağırlığını yazın, birlikte belirleyelim.</p>`),
  bol("Ölçü nasıl alınır?", `<ol class="steps"><li><h3>Ürünü ölçün</h3><p>En geniş yerinden eni ve boyu alın.</p></li><li><h3>Kalınlığı ekleyin</h3><p>Ürün kalınsa kalınlığını ene de boya da ekleyin.</p></li><li><h3>Pay bırakın</h3><p>Kaynak için ağızda en az 5 cm boşluk kalsın. Makinenizin çenesi daha fazlasını isteyebilir.</p></li></ol>`, 1),
  bol("Kasapta kullanılan diğer ürünler", `<div class="metin">${ul(`${a(U.strec, "Gıda streci")}: tabak kapatmak için 8 ve 9 mikron, 45 cm × 1500 m rulo.`, `${a(U.rulo, "Rulo poşet")}: tezgâhta günlük kullanım için.`, `${a(U.atlet, "Baskılı atlet poşet")}: dükkânın adı ve telefonu müşterinin elinde gitsin.`, "Tek kullanımlık önlük.")}</div>`),
 ],
 sss: [["Vakum poşetler gıdaya uygun mu?", "Evet, vakum poşetlerimiz gıda için üretilir. Firmamızın ISO 22000 gıda güvenliği yönetim belgesi ve gıda işletme kaydı vardır; belgeyi teklifle birlikte isteyebilirsiniz."], ["Listede olmayan ölçü yapılır mı?", "Evet. Eni ve boyu yazın, o ölçüde üretelim."], ["Vakum poşete baskı yapıyor musunuz?", "Vakum poşetimiz şeffaf ve baskısızdır. Üzerine etiket yapıştırabilirsiniz."]],
 ilgili: ["kuruyemis-bakliyat-poseti", "market-manav-poseti", "hdpe-ldpe-farki"], urun: ["vakum", "strec", "atlet"], onem: 2
},
{
 yol: "kuruyemis-bakliyat-poseti", kisa: "Kuruyemiş ve bakliyat için poşet", ozet: "Tezgâh, vitrin paketi ve vakum",
 baslik: "Kuruyemiş ve bakliyat poşeti: körüklü, jelatin, vakum", h1: "Kuruyemişçi ve bakliyatçı için poşet",
 aciklama: "Kuruyemiş ve bakliyat için yan körüklü şeffaf poşet, jelatin, vakum ve rulo poşet. Hangi üründe hangisi, gramaja göre ölçü nasıl seçilir?",
 lead: "Tezgâhta tartılan ürün için rulo poşet, rafta duran paket için körüklü şeffaf poşet, tazeliğini koruması gereken ürün için vakum poşet kullanılır.",
 gorsel: B("e1"), alt: "Yan körüklü şeffaf bakliyat poşeti", wa: "kuruyemiş / bakliyat için poşet teklifi almak istiyorum",
 bolum: [
  bol("Hangi satışta hangi poşet?", tb(["Satış şekli", "Poşet", "Özelliği"], [["Tezgâhta tartarak", a(U.rulo, "Rulo poşet, küçük boy"), "Hızlı, hijyenik, ucuz"], ["Rafta hazır paket", a(U.end, "Yan körüklü bakliyat poşeti"), "Doldurunca dik durur, ürünü gösterir"], ["Hediyelik, küçük paket", "Bantlı jelatin poşet", "Berrak, kolay kapanır"], ["Kavrulmuş ürün, toptan", a(U.vakum, "Vakum poşet"), "Hava geçişini azaltır"], ["Çuvaldan depoya", "Ağır hizmet torbası", "Kalın PE, yan körüklü"]])),
  bol("Gramaja göre ölçü", `<div class="metin">${p("Aynı gram farklı üründe farklı yer kaplar: 500 gram mısır patlağı ile 500 gram nohut aynı poşete sığmaz. Bu yüzden ölçüyü gramdan değil hacimden seçin.")}${ul("Ürünü elinizdeki bir poşete doldurun, ağzını kapatacağınız yeri işaretleyin.", "Eni, körüğü ve boyu cetvelle ölçün.", "En + körük × boy olarak yazın. Örnek: 24+12×42 cm.")}</div>`, 1),
 ],
 sss: [["Poşetin üzerine etiket mi baskı mı?", "Az çeşitte ve çok adette baskı, çok çeşitte ve az adette etiket daha hesaplıdır. Baskılı siparişte en az miktar 200 kg’dır."], ["Tartıda poşet için ücret alınır mı?", "Açık gıda için kullanılan ince poşet, 15 mikron ve 500×350 mm sınırını aşmıyorsa ücretsizdir."]],
 ilgili: ["kasap-sarkuteri-vakum-poset", "market-manav-poseti", "hdpe-ldpe-farki"], urun: ["end", "vakum", "rulo"], onem: 2
},
{
 yol: "restoran-paket-servis-poseti", kisa: "Restoran ve paket servis için poşet", ozet: "Dürüm, lavaş ve kurye poşeti",
 baslik: "Restoran ve paket servis poşeti: dürüm, lavaş, taşıma", h1: "Restoran ve paket servis için poşet",
 aciklama: "Dönerci, çiğköfteci, lokanta ve kafeler için dürüm poşeti, lavaş poşeti ve baskılı atlet poşet. Kap ölçüsüne göre poşet seçimi ve yeni plastik kuralları.",
 lead: "Paket serviste müşteri sizi önce poşetten tanır. Sıcak yemeği taşıyan poşette sağlamlık ve doğru taban ölçüsü, baskıdan önce gelir.",
 gorsel: B("t_durum"), alt: "Baskılı dürüm poşeti", wa: "restoranım / paket servisim için poşet teklifi almak istiyorum",
 bolum: [
  bol("Hangi iş için hangi poşet?", tb(["Kullanım", "Poşet", "Baskı"], [["Dürüm, sandviç", a(U.torba, "Dürüm poşeti"), "Baskılı"], ["Lavaş", "Bantlı lavaş poşeti", "Baskılı"], ["Kaplı yemek, kurye", a(U.atlet, "Atlet poşet"), "Baskılı ya da düz"], ["Salonda verilen paket", a(U.magaza, "El geçmeli ya da kulplu poşet"), "Baskılı"], ["Mutfak", `${a(U.strec, "Gıda streci")}, tek kullanımlık önlük`, "Yok"]])),
  bol("Kap devrilmesin: taban ölçüsü", `<div class="metin">${p("Yemek kabı poşette yatıyorsa poşetin körüğü dardır. Körük, kabın derinliğinden 2–3 cm büyük olmalıdır.")}${p(`Kaplarınızın ölçüsünü ve üst üste kaç kap koyduğunuzu yazın, poşet ölçüsünü çıkaralım.`)}</div>`, 1),
  bol("Yeni plastik kuralları sizi nasıl etkiler?", `<div class="metin">${p(`Plastik çatal, bıçak, kaşık, tabak ve pipet 1 Temmuz 2029’dan itibaren piyasaya verilemeyecek. Taşıma poşeti bu yasak listesinde yok. Takvimin tamamı ${a(R + "tek-kullanimlik-plastik-yasagi/", "tek kullanımlık plastik yasağı")} sayfamızda.`)}</div>`),
 ],
 sss: [["Kuryeyle giden poşet için ücret alınır mı?", "Uzaktan satış da poşet kurallarına girer. Ürünü taşımak için verilen poşet ücretlidir ve müşteriye başka bir taşıma seçeneği de sunulur."], ["Karekod bastırabilir miyiz?", "Evet. Menü ya da sipariş hattı için karekod basılabilir; koyu renk ve en az 3 cm genişlik öneririz."]],
 ilgili: ["baskili-poset-nasil-yaptirilir", "tek-kullanimlik-plastik-yasagi", "poset-ucreti-2027"], urun: ["torba", "atlet", "magaza"], onem: 2
},
{
 yol: "magaza-tekstil-poseti", kisa: "Mağaza ve tekstil için poşet", ozet: "Kulplu, el geçmeli, takviyeli, bantlı",
 baslik: "Mağaza ve tekstil poşeti: kulplu mu, el geçmeli mi?", h1: "Mağaza ve tekstil için poşet seçimi",
 aciklama: "Giyim ve ayakkabı mağazası için kulplu, el geçmeli ve takviyeli poşet farkı; tekstil paketleme için bantlı poşet. Ölçü ve baskı önerileri.",
 lead: "Kulplu poşet daha uzun kullanılır, el geçmeli poşet daha hesaplıdır. Takviyeli poşet ikisinin arasındadır: sapı yoktur ama elin geçtiği yer güçlendirilmiştir.",
 gorsel: B("m11"), alt: "Kulplu baskılı mağaza poşeti", wa: "mağazam için baskılı poşet teklifi almak istiyorum",
 bolum: [
  bol("Üç modelin farkı", tb(["Model", "Malzeme", "Uygun olduğu iş"], [["Kulplu", "HDPE, LDPE, MDPE", "Giyim, ayakkabı, ağır ürün; müşteri tekrar kullanır"], ["Takviyeli el geçme", "LDPE", "Orta ağırlıkta ürün, şık ve sağlam"], ["El geçmeli", "HDPE", "Hafif ürün, yüksek adet, düşük maliyet"], ["Bantlı poşet", "Ürüne göre", "Rafta ve kargoda katlı ürün, iç paket"]])),
  bol("Ölçüyü ürüne göre seçin", `<div class="metin">${ul("Tişört, iç giyim: 25×35 cm dolayı.", "Gömlek, pantolon: 35×45 ya da 40×50 cm.", "Mont, ayakkabı kutusu: kutuyu ölçün, ene derinliğin tamamını ekleyin.")}${p(`Ölçü en × boy yazılır ve kulp boya dahil edilmez. ${a(U.olcu, "Ölçü rehberindeki")} çizimlere bakabilirsiniz.`)}</div>`, 1),
  bol("Baskıda iyi sonuç için", `<div class="metin">${ul("Logonuzu vektörel dosya olarak gönderin: AI, EPS, PDF ya da CDR.", "Zemini poşetin kendi renginden seçin; tüm yüzeyi boyamaktan hesaplıdır.", "En fazla 4 renk basıyoruz.", "Tasarımı üretimden önce onayınıza sunuyoruz.")}</div>`),
 ],
 sss: [["En az kaç kilo yaptırabilirim?", "Baskılı siparişte en az 200 kg. Bunun kaç adet ettiği poşetin ölçüsüne ve kalınlığına bağlıdır; hesaplayıcımızdan bakabilirsiniz."], ["İki farklı boyda aynı baskı olur mu?", "Olur. Her boy ayrı üretim olduğu için miktarı boy boy değerlendiririz."]],
 ilgili: ["baskili-poset-nasil-yaptirilir", "hdpe-ldpe-farki", "poset-ucreti-2027"], urun: ["magaza", "bantli", "atlet"], onem: 2
},
{
 yol: "baskili-poset-nasil-yaptirilir", kisa: "Baskılı poşet nasıl yaptırılır?", ozet: "En az miktar, renk, süre ve dosya",
 baslik: "Baskılı poşet yaptırmak: en az miktar, süre, dosya", h1: "Baskılı poşet nasıl yaptırılır?",
 aciklama: "Logolu poşet yaptırmanın adımları: en az 200 kg sipariş, en fazla 4 renk, onaydan sonra 10–15 iş günü. Hangi logo dosyası, hangi ölçü, fiyatı ne belirler?",
 lead: "Kendi logonuzla poşet için en az sipariş 200 kg, en fazla renk sayısı 4, baskı onayından sonra ortalama teslim 10–15 iş günüdür.",
 gorsel: B("m13"), alt: "Baskılı mağaza poşeti örneği", wa: "logolu poşet yaptırmak istiyorum",
 bolum: [
  bol("Adım adım", `<ol class="steps"><li><h3>Modeli seçin</h3><p>Kulplu, el geçmeli, takviyeli ya da atlet. Baskıyı bu modellere yapıyoruz.</p></li><li><h3>Bilgiyi gönderin</h3><p>Ölçü, adet ya da kilo ve logo dosyanız. Ölçüden emin değilseniz poşete ne koyacağınızı yazın.</p></li><li><h3>Tasarımı onaylayın</h3><p>Baskı görünümünü üretimden önce size gönderiyoruz. Yazım hatası ve renk burada düzeltilir.</p></li><li><h3>Üretim ve teslim</h3><p>Onaydan sonra ortalama 10–15 iş günü.</p></li></ol>`),
  bol("Fiyatı ne belirler?", tb(["Etken", "Etkisi"], [["Kilo", "En büyük etken. Poşet kiloyla fiyatlanır; kalın ve büyük poşet daha ağırdır."], ["Renk sayısı", "Her renk ayrı kalıp ister. Tek renk en hesaplısıdır."], ["Baskı alanı", "Bütün yüzeyi boyamak küçük bir logodan pahalıdır."], ["Miktar", "Kalıp ve hazırlık masrafı miktara bölünür; tekrar siparişte kalıp hazırdır."], ["Malzeme ve model", "Kulplu ve takviyeli modellerin işçiliği fazladır."]]), 1),
  bol("Logo dosyası", `<div class="metin">${ul("En iyisi vektörel dosyadır: AI, EPS, PDF ya da CDR.", "Yoksa elinizdeki en büyük görseli gönderin; WhatsApp’tan fotoğraf yerine <b>belge</b> olarak yollarsanız küçülmez.", "Yazıları eğriye çevirin ya da yazı tipini ekleyin.", "Pantone kodunu biliyorsanız yazın.")}</div>`),
  bol("Ücretli poşetse tasarımda yer ayırın", `<div class="metin">${p(`Kasada satılacak poşetin bir yüzünde Sıfır Atık logosu ve çevreci slogan, ayrıca barkod bulunur. Kalınlık çift kat en az 40 mikron olmalıdır. Ayrıntı: ${a(R + "poset-ucreti-2027/", "2027 poşet ücreti ve kurallar")}.`)}</div>`, 1),
 ],
 sss: [["200 kg kaç poşet eder?", "Örneğin 40×50 cm, çift kat 40 mikron LDPE poşet yaklaşık 7,4 gramdır; 200 kg yaklaşık 27 bin adet eder. Kendi ölçünüz için hesaplayıcımızı kullanın."], ["200 kg’dan az olur mu?", "Baskılı üretimde hayır. Daha az ihtiyacınız varsa baskısız poşet ve logo etiketi düşünebilirsiniz."], ["Rulo poşete baskı olur mu?", "Hayır. Baskıyı kulplu, el geçmeli, takviyeli ve atlet poşete yapıyoruz."]],
 ilgili: ["magaza-tekstil-poseti", "kac-kilo-poset-lazim", "poset-ucreti-2027"], urun: ["magaza", "atlet"], onem: 1
},
{
 yol: "kac-kilo-poset-lazim", kisa: "Kaç kilo poşet lazım?", ozet: "Aylık ihtiyaç hesaplayıcı",
 baslik: "Kaç kilo poşet lazım? Aylık ihtiyaç hesaplama", h1: "İşletmenize ayda kaç kilo poşet lazım?",
 aciklama: "Günlük müşteri sayınızı ve poşet ölçünüzü yazın, aylık poşet adedini ve kilosunu görün. HDPE, LDPE, PP hesabı ve örnek tablolar.",
 lead: "Günde kaç poşet verdiğinizi ve ölçüsünü yazın; aylık adedi ve kiloyu hesaplayalım. Teklif isterken bu iki sayı yeter.",
 gorsel: B("a10"), alt: "Atlet poşet", wa: "aylık poşet ihtiyacım için teklif almak istiyorum", hesap: 1,
 bolum: [
  bol("Ölçüye göre 1 kiloda kaç poşet?", null),
  bol("Stok tutarken", `<div class="metin">${ul("Bir aylık ihtiyacın üstüne bir haftalık pay koyun.", "Baskılı poşette yeni siparişi, elinizde bir aylık poşet varken verin; üretim ortalama 10–15 iş günü sürer.", "Bayram ve yaz sezonunda tüketim artar; siparişi öne alın.", "Poşeti güneş görmeyen kuru bir yerde, koli içinde saklayın.")}</div>`, 1),
 ],
 sss: [["Kalınlığı bilmiyorum, ne yazmalıyım?", "Boş bırakmayın, örnek değeri kullanın; sonuç yaklaşık çıkar. Elinizdeki 100 poşeti tartarsanız kesin sonucu bulursunuz."], ["Çift kat kalınlık ne demek?", "Poşetin iki yüzünün toplam kalınlığıdır. 20 mikron filmden yapılan poşetin çift kat kalınlığı 40 mikrondur."]],
 ilgili: ["baskili-poset-nasil-yaptirilir", "market-manav-poseti", "hdpe-ldpe-farki"], urun: ["atlet", "rulo", "torba"], onem: 1
},
{
 yol: "hdpe-ldpe-farki", kisa: "HDPE ve LDPE farkı", ozet: "Hışır mı, naylon mu? Malzeme seçimi",
 baslik: "HDPE ve LDPE poşet farkı: hışır mı, yumuşak mı?", h1: "HDPE ile LDPE poşet arasındaki fark",
 aciklama: "Hışır poşet (HDPE) ile yumuşak naylon poşet (LDPE) farkı, elle nasıl anlaşılır, hangi işte hangisi seçilir? MDPE, PP, OPP ve PA/PE kısa açıklama.",
 lead: "Hışırdayan mat poşet HDPE, yumuşak ve parlak poşet LDPE’dir. HDPE aynı yükü daha ince filmle taşır, LDPE daha esnek ve gösterişlidir.",
 gorsel: B("m05"), alt: "LDPE mağaza poşeti", wa: "poşet malzemesi seçimi için bilgi almak istiyorum",
 bolum: [
  bol("Yan yana karşılaştırma", tb(["", "HDPE", "LDPE"], [["Halk arasında", "Hışır poşet", "Naylon, yumuşak poşet"], ["Elde", "Sert, hışırtılı", "Yumuşak, sessiz"], ["Görünüm", "Mat", "Daha parlak"], ["Kalınlık", "İnce filmle sağlam", "Aynı sağlamlık için daha kalın"], ["Esneme", "Az esner, birden yırtılır", "Esner, köşe batınca uzar"], ["Baskı", "Sade logo için uygun", "Renkler daha canlı durur"], ["Kullanıldığı yer", "Atlet, rulo, el geçmeli poşet", "Takviyeli ve kulplu poşet, torba"]])),
  bol("Diğer malzemeler", tb(["Malzeme", "Özelliği", "Nerede?"], [["MDPE", "HDPE ile LDPE arasında", "Kulplu poşet, torba"], ["PP, OPP, CPP", "Berrak, ürünü net gösterir", "Jelatin poşet, tekstil iç paketi"], ["PA/PE", "Çok katmanlı, hava geçişini azaltır", "Vakum poşet"], ["PE streç", "Esner, kendine yapışır", "Palet ve gıda streci"]]), 1),
  bol("Hangisini seçmeli?", `<div class="metin">${ul("Çok adet, düşük maliyet: HDPE.", "Marka görünümü, tekrar kullanım: LDPE ya da MDPE.", "Sivri köşeli kutu: LDPE, daha kalın film.", "Ürün görünsün: PP, OPP.")}</div>`),
 ],
 sss: [["Hışır poşet daha mı dayanıksız?", "Hayır. Aynı kalınlıkta HDPE çekmeye karşı daha dayanıklıdır; ancak sivri köşeden çabuk yırtılır."], ["Geri dönüşüme gider mi?", "HDPE, LDPE ve PP geri dönüştürülebilen plastiklerdir. Temiz ve kuru olarak ambalaj atığı kutusuna atılmalıdır."]],
 ilgili: ["kac-kilo-poset-lazim", "magaza-tekstil-poseti", "palet-streci-secimi"], urun: ["atlet", "magaza", "torba"], onem: 3
},
{
 yol: "palet-streci-secimi", kisa: "Palet streci seçimi", ozet: "17 mi, 23 mikron mu? El mi, makine mi?",
 baslik: "Palet streci seçimi: 17 mi 23 mikron mu?", h1: "Palet streci nasıl seçilir?",
 aciklama: "Palet streci seçerken 17 ve 23 mikron farkı, el streci ile makine streci, kaç kat sarılır? Depo ve sevkiyat için kısa rehber.",
 lead: "Düzgün ve hafif koliler için 17 mikron, ağır ya da köşeli yük için 23 mikron seçilir. Elle sarıyorsanız el streci, makineyle sarıyorsanız makine rulosu gerekir.",
 gorsel: B("s2"), alt: "Palet streci ile koli sarma", wa: "palet streci için teklif almak istiyorum",
 bolum: [
  bol("Yükünüze göre seçim", tb(["Yük", "Öneri"], [["Düzgün koli, hafif yük", "17 mikron"], ["Ağır yük, uzun yol", "23 mikron"], ["Köşeli ya da çıkıntılı yük", "23 mikron ve köşede ek kat"], ["Günde birkaç palet", "El streci"], ["Gün boyu paletleme", "Makine streci ya da jumbo rulo"]])),
  bol("Sağlam sarmanın püf noktaları", `<div class="metin">${ul("Sarmaya palet tahtasından başlayın; yük palete bağlanmazsa kayar.", "Her turda bir önceki katın yarısını örtün.", "Alt ve üst sıraya birkaç tur fazla atın.", "Filmi gererek sarın. Gevşek sarılan streç hem çok gider hem tutmaz.")}</div>`, 1),
 ],
 sss: [["Gıda streciyle palet sarılır mı?", "Hayır. Gıda streci 8–9 mikrondur ve tabak kapatmak içindir."], ["Streçte fiyat nasıl karşılaştırılır?", "Rulo fiyatına değil net kiloya bakın; masura ağırlığını sorun."]],
 ilgili: ["hdpe-ldpe-farki", "silivri-poset-toptan"], urun: ["strec", "end"], onem: 3
},
{
 yol: "tek-kullanimlik-plastik-yasagi", kisa: "Tek kullanımlık plastik yasağı", ozet: "2028 ve 2029 takvimi, poşetin durumu",
 baslik: "Tek kullanımlık plastik yasağı: 2028–2029 takvimi", h1: "Tek kullanımlık plastik yasağı ne zaman, neleri kapsıyor?",
 aciklama: "5 Aralık 2026 tarihli yönetmeliğe göre hangi plastikler ne zaman yasaklanıyor? Çatal, tabak, pipet, köpük kap takvimi ve taşıma poşetlerinin durumu.",
 lead: "5 Aralık 2026’da yayımlanan yönetmelik, bazı tek kullanımlık plastiklerin piyasaya verilmesini 2028 ve 2029’da bitiriyor. Alışveriş poşeti yasak listesinde yok.",
 gorsel: B("e9"), alt: "Bardak poşeti", wa: "plastik yönetmeliği hakkında yazınızı okudum, poşet için bilgi almak istiyorum",
 bolum: [
  bol("Takvim", tb(["Tarih", "Ne değişiyor?"], [["5 Aralık 2026", "Tüketimin azaltılmasına yönelik hükümler başladı. Kafe ve restoranlar ıslak mendili yalnız müşteri isterse verir."], ["1 Ocak 2028", "Islak mendil, bardak, hijyenik ürün ve tütün filtresinde uyarı işareti zorunlu olur."], ["1 Temmuz 2028", "Okso-bozunur plastikler, içecek karıştırıcısı, plastik yemek çubuğu, kulak çubuğu ve balon çubuğu piyasaya verilemez."], ["1 Temmuz 2029", "Plastik çatal, bıçak, kaşık, tabak, pipet ile köpükten (EPS) gıda kabı ve bardak piyasaya verilemez."]])),
  bol("Poşet yasaklanıyor mu?", `<div class="metin">${p("Hayır. Taşıma poşeti yasak listesinde değil. Yönetmelik, 50 mikrondan ince taşıma poşetleri ile kargo poşetlerini tüketimi azaltılacak ürünler arasında sayıyor.")}${p(`Alışveriş poşetinde ücret ve kalınlık kuralları sürüyor: ${a(R + "poset-ucreti-2027/", "2027 poşet ücreti ve kurallar")}.`)}</div>`, 1),
  bol("İşletmeniz ne yapmalı?", `<div class="metin">${ul("Elinizdeki plastik çatal, tabak ve köpük kabın stokunu 2029 ortasına göre planlayın.", "“Okso” ya da “doğada parçalanır” yazan ürün alırken 1 Temmuz 2028’i hesaba katın.", "Kargoda ürüne göre küçük poşet seçin. Yönetmelik, kargo firmalarından gereğinden büyük ve ağır poşet kullanmamalarını istiyor.")}</div>`),
 ],
 sss: [["Vakum ve bakliyat poşeti bu yasağa girer mi?", "Yayımlanan yasak listesinde yer almıyor."], ["Köpük tabak ne zaman yasak?", "Köpükten (EPS) hazır gıda kapları 1 Temmuz 2029’dan itibaren piyasaya verilemez."]],
 kaynak: [["Tek Kullanımlık Plastiklere İlişkin Yönetmelik, 5 Aralık 2026", "https://www.alomaliye.com/2026/12/05/tek-kullanimlik-plastiklere-iliskin-yonetmelik/"], ["Madde madde takvim", "https://aesinn.com/tek-kullanimlik-plastiklere-iliskin-yonetmelik-yasaklar-isaretleme-takvim/"]],
 not: "Bu sayfa bilgi içindir; uygulamada Resmî Gazete’de yayımlanan metin geçerlidir.",
 ilgili: ["poset-ucreti-2027", "restoran-paket-servis-poseti"], urun: ["atlet", "torba"], onem: 2
},
];

export const EN = {
 yol: "en/plastic-bag-manufacturer-turkey", dil: "en",
 baslik: "Plastic bag manufacturer in Turkey: MOQ, lead time", h1: "Plastic bag manufacturer in Turkey, exporting to Europe",
 aciklama: "Mag Ambalaj makes printed and plain plastic bags, bags on a roll and stretch film in Silivri, Istanbul. MOQ 200 kg printed, up to 4 colours, 10–15 working days.",
 lead: "We have been in plastics since 1993 and run our own plant in Silivri, Istanbul. Printed orders start at 200 kg, with up to 4 colours and an average lead time of 10–15 working days after artwork approval.",
 gorsel: { g: "tesis", w: 1600, h: 810, genis: 1 }, alt: "Mag Ambalaj plant in Silivri, Istanbul", wa: "I found you on your website and would like a quote",
 bolum: [
  bol("At a glance", tb(["Topic", "Details"], [["Plant", "4,000 m² indoor and 3,000 m² outdoor area, Silivri, Istanbul"], ["Certificates", "ISO 9001, ISO 14001, ISO 22000"], ["Minimum order", "200 kg per printed item"], ["Print", "Up to 4 colours"], ["Lead time", "10–15 working days on average after artwork approval"], ["Materials", "HDPE, LDPE, MDPE, PP, OPP, CPP, PA/PE"]])),
  bol("What we make", tb(["Product", "Typical buyer"], [[a("/en/products/roll-bags/", "Bags on a roll"), "Supermarkets, greengrocers, wholesalers"], [a("/en/products/t-shirt-bags/", "T-shirt bags"), "Markets, bakeries, takeaways"], [a("/en/products/store-bags/", "Store bags: loop handle, die-cut, reinforced"), "Fashion, footwear and gift retail"], [a("/en/products/vacuum-bags/", "Vacuum bags"), "Butchers, delis, food packers"], [a("/en/products/stretch-film/", "Stretch film"), "Warehouses, food service"], [a("/en/products/industrial-bags/", "Industrial bags"), "Food packers, textile, manufacturing"]]), 1),
  bol("What to send for a quote", `<div class="metin">${ul("Product and size: width × height, plus gusset if any, in centimetres.", "Thickness in microns, or a photo of the bag you use now.", "Quantity in pieces or kilos, and how often you reorder.", "Artwork as AI, EPS, PDF or CDR for printed bags.", "Delivery country and preferred Incoterm.")}</div>`),
 ],
 sss: [["Which rules should I check in my country?", "Many countries set minimum thickness, recycled content or a levy for carrier bags. Tell us your market and required specification, and we will quote accordingly."]],
 ilgili: [], urun: [], onem: 2
};
