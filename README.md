# MAG Ambalaj • Pazar Analiz — Proje Notları

> **Programın asıl amacı:** Seçilen konumun çevresinde (yarıçap / mesafe) potansiyel müşteri işletmeleri **otomatik taramak**, bilgilerini (ad, adres, telefon, web, uzaklık) vermek ve seçilenleri takip listesine almak. Ana ekran: **🔍 Çevrede Tara**. Teklif / sipariş / tahsilat gibi bölümler bulunan müşterilerin takibi için arkada durur.

**Site (tek resmi adres):** https://xfranerx53.github.io/mag-pazar-analiz/ (GitHub Pages; `xfranerx53/mag-pazar-analiz` → `main` dalına her yüklemede otomatik yayınlanır). Eski Cloudflare adresi (mag-pazar-analiz.pages.dev) Türkiye'de açılmadığı için kullanılmıyor; açılırsa kendiliğinden buraya yönlendirir.
**Yapı:** Tek dosya `index.html` + `sw.js` (çevrimdışı önbellek) + `manifest.webmanifest` + `icon.svg`. Derleme yok.
**Bulut:** Firebase projesi `mag-pazar` — Realtime Database (europe-west1), giriş: E-posta/Şifre. Ayarlar `index.html` içine gömülü.
**Tarama kaynakları:** OpenStreetMap Overpass API (ücretsiz, anahtarsız; overpass-api.de, yedek overpass.kumi.systems) + isteğe bağlı Google Maps JavaScript API / Places (anahtar ⚙ Ayarlar'da, aylık sorgu sınırı ile). Adres → konum: Nominatim (OSM).
**Dış kütüphaneler (gerektiğinde yüklenir):** Firebase 10.12.2 (gstatic), Leaflet 1.9.4 (harita, cdnjs), SheetJS xlsx 0.18.5 (Excel, cdnjs). Harita altlığı: OpenStreetMap.

## Veri yapısı (`mag_pazar/...`)
| Yol | İçerik | Kim okur / yazar |
|---|---|---|
| `users/{uid}` | ad, email, rol (admin / satis / beklemede) | Yönetici hepsini; kişi kendini |
| `leads/{id}` | firma kaydı + gorus[], teklif[], siparis[], odeme[], sahip (uid) | Yönetici hepsi; satış yalnızca `sahip` = kendisi olanlar |
| `ayar` | firma bilgisi, logo, hedefler, şablonlar, uyku günü, ownerUid, sonYedek | Herkes okur, yönetici yazar |
| `katalog` | ürünler (ad, tür, ebat, mikron, birim, fiyat, maliyet) | Herkes okur, yönetici yazar |
| `sayac` | teklif / sipariş numara sayaçları (T-YYYY-0001, S-YYYY-0001) | Onaylı kullanıcılar |
| `medya/{key}` | kartvizit fotoğrafları (f_{id}), sesli notlar (s_…) | Onaylı kullanıcılar |
| `log` | işlem geçmişi (sadece eklenir, değiştirilemez) | Yönetici okur, herkes ekler |
| `cop/{id}` | silinen kayıtlar (30 gün) | Yönetici |
| `yedek/{tarih}` | haftalık otomatik yedek (son 4) | Yönetici |

Güvenlik kuralı sitede ☁ → giriş → "Kuralı kopyala" ile alınır; sahibin UID'si içine gömülüdür (`ayar.ownerUid`).
İlk giriş yapan (kuralda UID'si olan) otomatik **Yönetici** olur; sonra giren herkes **Onay bekliyor** olur, yönetici Yönetim sekmesinden rol verir.

## Sürüm geçmişi
- **v1** — Kayıt listesi, sektör/durum filtresi, CSV içe/dışa aktarma (yalnızca tarayıcıda).
- **v2 (29.10.2026)** — Bulut eşitleme, yetkili/kaynak/öncelik/sonraki arama, görüşme geçmişi, Bugün / Teklifler / Analiz sekmeleri, JSON yedek.
- **v2.1** — Firebase ayarları koda gömüldü; pencere dışına tıklayınca kapanma.
- **v3 (29.10.2026)** — Toplu işlem, mükerrer kontrol, yazdırılabilir arama listesi, ziyaret rotası, WhatsApp şablonları, adres + harita, teklif PDF, aylık hedefler, tema düğmesi, Ayarlar ekranı.
- **v4 (29.10.2026) — profesyonel sürüm**
  - *Güvenlik / ekip:* Çoklu kullanıcı ve roller (Yönetici / Satış / Onay bekliyor), kayıt sahibi + devir (tek tek veya toplu), satış personeli yalnızca kendi firmalarını görür ve silemez, işlem geçmişi, çöp kutusu (30 gün, geri alma), haftalık otomatik bulut yedeği + elle yedek + yedekten geri yükleme, şifremi unuttum.
  - *Satış:* Ürün kataloğu (fiyat + maliyet + marj), çok kalemli teklif (kalem iskontosu, KDV %0/1/10/20, ara/genel toplam, maliyeti bilinen kalemlerden kâr), otomatik teklif/sipariş numarası, PDF'te logo, teklif düzenleme, teklifi siparişe çevirme, sipariş takibi (Hazırlanıyor → Üretimde → Sevk edildi → Teslim edildi / İptal, teslim tarihi), sipariş formu çıktısı, tahsilat (ödemeler, bakiye, alacak listesi, WhatsApp ile bakiye hatırlatma).
  - *Analiz:* Satış hunisi (adım adım dönüşüm, en çok kayıp olan adım), son 6 ay karşılaştırma tablosu (▲▼ geçen aya göre), Türkiye haritası (il bazında firma/müşteri; v8.2'de dünya haritası oldu), sektör kârlılığı, kayıp sebepleri, rakip takibi (mevcut tedarikçi + fiyatı).
  - *Otomasyon:* Günlük bildirim (uygulama açıldığında; izin gerekir), uyuyan müşteri listesi (varsayılan 60 gün), teslimi geciken siparişler, kartvizit fotoğrafı, sesli görüşme notu (en fazla 60 sn), 7 sayfalık Excel raporu.
  - *Entegrasyon:* "📤 Sevkiyata bildir" siparişi hazır metin olarak WhatsApp'a (Mag Sevkiyat grubu) gönderir; ürün maliyetleri poşet maliyet tablosundan girilerek kâr marjı görünür.

- **v5 (29.10.2026) — ÇEVREDE TARA (asıl amaç)**
  - Ana ekran tarama: merkez = GPS konumu, yazılan adres veya haritaya tıklama; yarıçap 500 m – 25 km.
  - 13 sektör (market, manav, kasap, fırın/pastane, dürüm/fast food, restoran, kafe, kuruyemiş/şarküteri, eczane, büfe/tekel, giyim, hırdavat, toptancı) + serbest arama kelimesi.
  - Kaynak: OpenStreetMap (ücretsiz) ve/veya Google Haritalar; iki kaynağın aynı işletmesi birleştirilir (Google bilgisi öncelikli).
  - Sonuçlar yakından uzağa; ad, sektör, mesafe, adres, telefon, web, Google puanı; haritada noktalar (yeşil = telefonlu).
  - Filtre: sektör, sadece telefonu olanlar, listemde olmayanlar (mükerrer kontrolü), arama; sıralama A-Z / yorum sayısı.
  - Tek tıkla veya toplu "listeye ekle" (sektör, il, adres, telefon, konum, mesafe, kaynak otomatik dolar), seçilenlere Google Haritalar rotası, CSV indir.
  - Google aylık sorgu sayacı (cihaz + bulut), sınır dolunca Google durur, OSM devam eder. Son tarama cihazda saklanır.

## Geoapify anahtarı nasıl alınır (ücretsiz, kart yok — önerilen)
Herkese açık ücretsiz OpenStreetMap sunucuları (Overpass) yoğunlukta ve mobil operatörlerin ortak IP'si yüzünden sık sık cevap vermiyor ("Failed to fetch"). Geoapify aynı OSM verisini güvenilir sunucudan verir; günde 3.000 kredi ücretsiz, kredi kartı istemez.
1. geoapify.com → Sign up (Google hesabıyla girilebilir).
2. "My projects" → "Create project" (ad: mag) → oluşan **API key**'i kopyala.
3. Sitede ⚙ Ayarlar → "Geoapify anahtarı" alanına yapıştır → Kaydet.
4. Tarama artık önce Geoapify'ı kullanır; hata olursa otomatik yedek sunuculara geçer.
- v5.1 (29.10.2026): Overpass için 4 yedek sunucu + 35 sn zaman aşımı + açık hata mesajı; Geoapify desteği; haritaya dokununca merkez değişmeden önce onay; GPS hassasiyeti gösterimi.

- **v6 (29.10.2026) — kullanım kolaylığı**
  - Sektörler 6 grupta 49 başlık: Gıda perakende, Yeme-içme, Mağazalar, **Sanayi / Toptan (Fabrika, Atölye, Toptancı, Depo/Lojistik, Ambalaj, Matbaa, Hırdavat, Tarım, Oto, Akaryakıt)**, Hizmet. Seçim aranabilir liste penceresinde (tik kutusu yok), grup grup seçilebilir.
  - Alt menü: Tara • Liste • Bugün • Satış (Teklif/Sipariş/Tahsilat) • Diğer (Analiz, Ürünler, Ayarlar, Bulut, Yönetim, Tema).
  - Tarama 3 adım: Nerede? (konum/adres) → Ne kadar uzağa? (düğmeler) → Hangi işletmeler? (liste). Gelişmiş seçenekler katlanır.
  - Sonuçlar: Liste / Harita geçişi, karta dokunarak seçme, alttaki çubukla toplu listeye ekleme / rota.
  - Müşteri listesinde filtreler ve içe/dışa aktarma katlanır menüde; kartta az kullanılanlar "⋯ Diğer işlemler" altında.
  - Geoapify geçersiz kategori hatasında kategorileri tek tek dener; Geoapify'da olmayan sektörler (Ambalaj, Akaryakıt) ve ek kelime OpenStreetMap yedek sunucusundan aranır.

- **v6.1 (29.10.2026) — sonuç filtreleri:** Telefon (hepsi / telefonu olan / cep-WhatsApp / sabit hat / numarasız), müşteri listem (olmayan / olan), web sitesi, adres, zincir mağazalar (göster / gizle / sadece; BİM, A101, Migros, Opet, McDonald's vb. — isim başına bakar), Google puanı (3+/4+/4,5+), yorum sayısı (10+/50+/200+ = işletme büyüklüğü), kaynak (Google / OSM / ikisinde de), bölge (ilçe), en fazla uzaklık, gizlenenler. Sıralama: yakınlık, telefonlu önce, puan, yorum, A-Z, sektör. Kartta "Gizle" (bir daha gösterme, cihazda saklanır), toplu gizleme, aktif filtre sayısı rozeti, filtreler cihazda hatırlanır.

- **v7 (29.10.2026) — saha, pazar analizi, ekip**
  - Saha: 📞 Arama modu (sırayla arama, tek dokunuşla sonuç: ulaşılamadı / sonra ara / ilgileniyor / teklif istedi / numune istedi / sipariş verdi / ilgilenmiyor → durum ve sonraki arama tarihi otomatik), 🗺 akıllı rota (en kısa sıra, 10'arlı Google Haritalar bölümleri, yazdırılabilir plan), 📍 Yakınımda (listeyi sana olan uzaklığa göre sıralar), 📍 Buradayım (ziyaret kaydına GPS konumu), 📸 Sahadan ekle (konum + adres otomatik + fotoğraf), çevrimdışı çalışma (bekleyen kayıtlar internet gelince eşitlenir; Firebase/harita kütüphaneleri önbellekte).
  - Pazar: ⭐ Aday puanı 0-100 (sektörün poşet tüketimi, telefon/cep, yorum sayısı, yakınlık, zincir cezası), sektör başı tahmini poşet tüketimi (Ayarlar'dan düzenlenir) ve ₺/kg ile bölge pazar büyüklüğü, 📄 Bölge pazar raporu (PDF), 🔥 yoğunluk haritası, rakip ambalajcı tespiti (isimde ambalaj/poşet/naylon/plastik), yeni açılan işletmeler (önceki taramada olmayan) + taranan alanların haritada gösterimi.
  - Satış: 💬 Toplu WhatsApp (sırayla, şablonlu, izinsizleri atlar), 🎁 Numune takibi (N gün sonra Bugün'de hatırlatma), 🔁 Tekrar sipariş hatırlatması (müşterinin ortalama sipariş aralığına göre), 💡 Önerilen fiyat (maliyet + hedef kâr marjı), cari/fatura bilgileri (unvan, VD, VKN, vade, fatura adresi) teklif/sipariş çıktısında.
  - Ekip: personel performansı (aylık yeni firma, görüşme, ziyaret, numune, teklif, sipariş, tahsilat), satış bölgeleri (Yönetim → bölge ekle; taramadan eklenen firma bölge sahibine atanır, başkasına uyarı).
  - Henüz yok: Sevkiyat programına doğrudan sipariş aktarımı (sevkiyat programının veri yapısı gerekiyor; şimdilik "📤 Sevkiyata bildir" WhatsApp metni).

- **v7.1 (29.10.2026):** GitHub Pages'e taşındı. Giriş penceresinde "Beni hatırla" (oturum açık kalır, ad/e-posta dolu gelir, şifre tarayıcının şifre kasasında). Cihaz hafızası anahtarları "mpz:" ön ekiyle (aynı github.io adresindeki diğer programlarla karışmaz). API anahtarları buluttaki ayarlara da yazılır; bulutta yoksa cihazdaki korunur.

- **v8 (29.10.2026) — kendi veri servisimiz:** Tarama ve adres/semt arama önce **mag-veri** deposundaki kendi OpenStreetMap verimizden yapılır (anahtarsız, kotasız, ücretsiz; haftalık otomatik güncelleme; parçalar telefonda önbelleğe alınır). Kendi verimiz yoksa sırayla Geoapify → yavaş ücretsiz sunucu. Ayarlar'da "Veri adresi" ve "Veriyi kontrol et". Kurulum: mag-veri deposundaki README.md. Geoapify anahtarı kutusuna bağlantı yapıştırılırsa anahtar otomatik ayıklanır; "AIza" ile başlamayan Google anahtarı kabul edilmez.

- **v8.1 (29.10.2026):** Mesafe elle yazılabilir (0,1–300 km; 50 km üstünde uyarı), kendi veride parçalar 8'er 8'er indirilir, eski sektör adları yenilerine eşlenir. mag-veri görevi her çalışmada `son_guncelleme.txt` yazar (GitHub 60 gün hareketsizlikte zamanlanmış görevi kapatıyor).

- **v8.2 (30.10.2026) — dünya haritası:** Analiz'deki Türkiye haritası dünya haritası oldu. Her kayıt gerçek konumunda (taramadan/ziyaretten gelen konum), konumu yoksa Türkiye il merkezinde gösterilir. Yakınlaştırdıkça daireler ülke → şehir → semt → tek firma diye ayrılır (çift dokunuş = yakınlaştır). "🌍 Tüm kayıtlar" bütün kayıtları ekrana sığdırır. "📍 Konumu olmayanları bul" adres / İl-İlçe alanından (örn. "Berlin, Almanya") yerini ücretsiz OpenStreetMap adres aramasıyla bulur (saniyede 1 kayıt, Durdur düğmesi var). Adresten bulunan konum, kayıtta adres veya il değiştirilince kendiliğinden silinir (yanlış yerde kalmasın).
- **v8.3 (30.10.2026):** Tarama 1. adımda "🗺 Haritadan seç": tam ekran harita açılır, ortadaki iğne sabit durur, harita kaydırılır (veya dokunulan yere gider); seçili mesafe kırmızı daire olarak görünür; yer adı kendiliğinden bulunur (önce kendi verimiz, sonra OpenStreetMap). Dünyanın her yeri seçilebilir; Türkiye dışında tarama Geoapify/OpenStreetMap ile yapılır (kendi veride şimdilik sadece Türkiye var).
- **v8.4 (30.10.2026) — dünya verisi:** Kendi veri deposu (mag-veri) bütün dünyayı kapsıyor: 8 bölge (Avrupa+Türkiye, Rusya, Asya, Afrika, Kuzey/Orta/Güney Amerika, Okyanusya), ayda 2 kez güncellenir. Program yeni düzeni (`dunya.json`, sıkıştırılmış `.json.gz` kareler) okur; yoksa eski Türkiye düzenine döner. Semt/şehir araması dünya genelinde ve Türkçe/İngilizce/yerel adla çalışır ("Moskova", "Moscow"); adres araması artık Türkiye ile sınırlı değil.
- **v9 (30.10.2026) — harita ve dünya geneli:**
  - *Haritadan seç* penceresinde 3 mod: 📍 Daire (iğne + mesafe), ⬠ Alan çiz (köşelere dokun; sadece çizilen alanın içi taranır), 〰 Yol boyunca (yol üzerindeki noktalara dokun, genişlik 100 m–1 km; yolun iki yanı taranır). Mesafe düğmesine dokununca daireye dönülür.
  - *Kayıtlı yerler:* "＋ Bu yeri kaydet" ile merkez/alan/yol adıyla saklanır (bu cihazda, en çok 30), ⭐ ile tek dokunuşta seçilir, ✕ ile silinir.
  - *Taranmış yerler:* son 200 tarama (alan/yol şekli dahil) seçim haritasında gri, sonuç haritasında kesikli gösterilir. "Yeni açılan" hesabı da çizilen şekle göre yapılır.
  - *Para birimi ve ülke telefon kodu* (Ayarlar → Satış ve pazar hesapları): tüm tutarlar ve ₺ yazan etiketler seçilen para birimine döner; WhatsApp'ta 0'la başlayan/kodsuz numaralara ülke kodu eklenir, +… ve 00… numaralar olduğu gibi kalır.
  - *Kayıtlar haritası:* durum / sektör / satışçı süzgeci; "🧭 Görünen alandan rota" haritada görünen ve tam konumu olan firmalardan ziyaret rotası çıkarır.
- **v9.1 (30.10.2026):** Düzeltme: "X sektör seçili" sayısı 0 görünüyordu (aynı kimlik iki yerde). Yeni sektör "Diğer işletmeler (sektörü belirsiz)": veride olup hiçbir sektöre girmeyen işletmeler artık seçilerek görülebilir. Fabrika: adı olan sanayi binaları ve sanayi alanları (OSB) da; Depo: depo binaları; Ambalaj: adında ambalaj/poşet/packaging geçenler; Şirket/Ofis: tüm ofis türleri. Aynı kurallar mag-veri sektorler.json ve build.py'ye de işlendi (bir sonraki derlemede geçerli).
- **v10 (30.10.2026) — büyük paket:**
  - *Bulutta kişisel ayarlar:* kayıtlı yerler, taranan alanlar, gizlenen firmalar ve filtreler `kisisel/<kullanıcı>` altında; telefon ve bilgisayarda aynı.
  - *Ekip ortak katmanı:* sahadan (taramadan değil) eklenen ve konumu olan firmalar `ortak/` altına yazılır, ekipteki herkesin taramasında "Ekip" kaynağıyla çıkar.
  - *OpenStreetMap'e bildir:* kayıt → ⋯ → "🌍 OpenStreetMap'e bildir" haritada eksik firmayı herkese açık not olarak gönderir (ücretsiz, hesapsız).
  - *Kartvizitten doldur:* kayıt formunda kartvizit fotoğrafı → firma, yetkili, telefon, e-posta, adres otomatik (Tesseract.js, telefonda çalışır, ilk seferde dil dosyası iner).
  - *Yakındaki sanayi bölgeleri:* Tara → "🏭 Yakındaki sanayi bölgeleri / OSB'ler" (kendi veri + OpenStreetMap), dokununca 3 km merkez.
  - *Belge dili:* kayıtta "Belge dili" (Türkçe / English / Русский) → teklif ve sipariş PDF'i o dilde.
  - *Bugün özet panosu:* bugün aranacak, bu ay yeni müşteri / hedef, geciken teslim, numune, alacak, yeni açılan; bulut kapalıysa haftalık yedek hatırlatması.
  - *Araçlar (Diğer → 🧰):* mükerrer kayıt birleştirme, aramayın listesi + CSV (KVKK kaydı), PIN kilidi, Firebase güvenlik kontrolü, sektorler.json indir, yedek.
  - *Aramayın listesi:* kayıt → ⋯ → "⛔ Aramayın listesine al" (neden + tarih + kim); arama modu, toplu WhatsApp ve Bugün'den çıkar.
  - *Satışçı primi:* Ayarlar → yeni müşteri başına tutar + tahsilat %; Analiz → performans tablosunda Prim sütunu.
  - *Hammadde fiyatları:* Ürünler ekranında; fiyat girilince bağlı ürünlerin maliyeti (birim başına kg × fark) güncellenir, son 24 fiyat geçmişi.
  - *Müşteri sipariş sayfası:* kayıt → ⋯ → "🔗 Sipariş linki / QR". Müşteri linkten (giriş yapmadan) ürünleri görür, miktar yazıp talep gönderir; talepler Satış → Siparişler'de "Siparişe çevir". Fiyatların görünmesi Ayarlar'dan.
  - *Google ile giriş* (Firebase'de Google sağlayıcısı açılmalı), *Takvime ekle* (.ics, alarm 09:00), Rusya/Kazakistan 8'li numaralar.
  - Sektör kuralları artık mag-veri `data/sektorler.json`'dan okunur (tek yerden yönetim).
  - **Firebase kuralları değişti** (kisisel, ortak, vitrin, musteri, talep) → ☁ → kuralı kopyala → Firebase Rules → Publish.
  - Yapılamayanlar: uygulama kapalıyken bildirim (ücretli sunucu gerekir; yerine takvim), sevkiyat entegrasyonu (sevkiyat index.html'i gerekli), tüm arayüzün çevirisi (şimdilik sadece PDF).
- **v10.1 (30.10.2026) — e-posta:** Tarama sonuçlarında e-posta: OpenStreetMap'te kayıtlıysa doğrudan gelir (kendi veri, Geoapify, Overpass). Yoksa ve web sitesi varsa "🔎 E-posta bul" (tek firma) veya seçilenlerde "✉ E-posta bul" (toplu) web sitesinin ana sayfasını ve iletişim sayfasını tarar (ücretsiz açık aracı sunucular: allorigins, corsproxy, r.jina.ai; [at]/(at) gibi gizlemeler çözülür). Filtre: E-posta var / yok / "yok ama web sitesi var". Listeye eklenince e-posta kayda geçer; kayıtta "🔎 Web'den e-posta bul". CSV'ye E-posta sütunu. mag-veri kayıtlarına 10. alan olarak e-posta eklendi (bir sonraki derlemede).
- **v11 (02.11.2026) — 🤖 AJAN MERKEZİ (kâr modeli, 1. adım):** Diğer → 🤖 Ajanlar (Bugün ekranında da özet kartı ve düğme). Tamamen ücretsiz, kural tabanlı; tarayıcıda çalışır, veri dışarı çıkmaz.
  - 👔 *Müdür:* tüm bulguları aciliyet + paraya etkisine göre sıralar; "masadaki para" (vadesi geçen alacak, beklenen tekrar sipariş, açık tekliflerden olası, uyuyanlardan aylık, düşük fiyattan kayıp); sabah raporu → WhatsApp / kopyala.
  - 🛡 *Fiyat Bekçisi:* bekleyen tekliflerde ve katalogda asgari kâr marjının altındaki kalemler (teklif verildikten sonra maliyet artmışsa belirtir); teklif/sipariş **kaydedilirken** asgari marjın altındaysa uyarır, onaysız kaydetmez.
  - 💰 *Tahsilat:* ödemeler en eski siparişten düşülür, vade = firmanın "Vade (gün)" alanı ya da varsayılan; gecikme günü, vade farkı (aylık %), vadesi 3 gün içinde dolacaklar; hazır hatırlatma mesajı.
  - 📨 *Teklif Takipçisi:* N gündür cevapsız teklifler (son görüşmeden beri N gün geçmişse), olası değer = teklifin %30'u.
  - 🔁 *Tekrar Sipariş* (sipariş aralığına göre) ve 😴 *Uyuyan Müşteri* (Ayarlar'daki uyku günü; aylık kayıp tahmini); hazır mesajlar.
  - 🎯 *Müşteri Avcısı:* durumu Yeni, telefonu olan, hiç görüşülmemiş kayıtlardan aday puanı + öncelik ile günün ilk N adayı; "sırayla ara" ve tanıtım mesajı.
  - 🧪 *Hammadde:* son 30 günde fiyatı değişen hammaddeler ve hedef kârın altına düşen bağlı ürünler; N gündür fiyatı girilmeyen hammadde hatırlatması.
  - Her bulguda: Ara, 💬 WhatsApp (görüşme geçmişine "🤖 ajan adı" ile yazılır, Yeni → İletişim kuruldu), Kopyala, ilgili işlem düğmesi, "✓ Sonra" (3 gün gizle, cihazda).
  - *Kurallar* (Ajanlar ekranının altında, yönetici kaydeder → `ayar.ajan`): asgari kâr %10, vade 30 gün, vade farkı aylık %4, teklif takibi 3 gün, günlük 10 aday, hammadde hatırlatma 15 gün.
  - sw.js önbellek sürümü mag-v16.

- **v11.1 (02.11.2026) — tek adres:** Program yalnızca https://xfranerx53.github.io/mag-pazar-analiz/ adresine bağlı. Uygulama bilgisi (manifest) bu adrese sabitlendi (id / start_url / scope), Android için PNG simgeler eklendi (192, 512, maskable) → Chrome'dan "Uygulamayı yükle / Ana ekrana ekle" bu adresle kurulur. pages.dev'den açılırsa github.io'ya yönlendirir; o cihazda bulutla eşitlenmemiş kayıt varsa önce yedek indirmeyi önerir. sw.js önbellek mag-v17.

- **v12 (02.11.2026) — 🧠 yapay zekâ + 🌙 gece ajanı (kâr modeli tam sürüm):**
  - *Yapay zekâ beyni:* Google Gemini ücretsiz anahtarı (kart yok). Ajanlar → 🛠 Kurulum → 1. adım. Model kendiliğinden seçilir (en yeni kararlı "flash"; kota/hata olursa sıradakine geçer). Anahtar `ayar.aiKey` (yönetici kaydeder, ekip kullanır). v12.1: Google'ın yeni "AQ." anahtarları desteklenir — anahtar URL'de değil `x-goog-api-key` başlığında gönderilir (eski AIza anahtarları da çalışır).
  - *Gizlilik:* ücretsiz katmanda Google gönderilen içeriği ürün geliştirmede kullanabildiği için firma adları **F12** gibi kodlarla gider; telefon, e-posta, adres, yetkili ve personel adları gönderilmez (yazı içinde geçse bile silinir). Cevaptaki kodlar telefonda gerçek adlara çevrilir. Tutarlar, sektör, ürün ve tarihler gider.
  - *💬 Müdürle konuş:* gerçek verilere (ajan bulguları, en önemli 120 firma, ürün/maliyet, hammadde, kurallar) bakarak cevap verir; hazır sorular; sohbet cihazda saklanır (son 40).
  - *🧠 Müdür'ün bugünkü planı:* günlük öncelikli eylem planı (cihazda günlük saklanır).
  - *✨ Firmaya özel mesaj:* her işte "✨ Özel yaz" → firmanın geçmişine göre mesaj; selam (yetkili adıyla) ve imza programca eklenir. "✨ Önemli işlerin mesajlarını yaz" toplu (kota için ~7 sn arayla).
  - *🛠 Kurulum ekranı:* 6 adımlı kontrol listesi (anahtar, kural, ajan hesabı, bildirim anahtarı, GitHub, bu telefonda bildirim).
  - *🔔 Bildirim:* VAPID anahtar çifti programda üretilir (açık anahtar `ayar.vapidPub`, gizli anahtar sadece GitHub secret `VAPID_PRIVATE`). Telefon aboneliği `ajan/abone/<uid>/<cihaz>`. Bildirime dokununca `?git=ajan` ile Ajanlar açılır (sw.js push + notificationclick). sw.js önbellek mag-v18.
  - *Firebase kuralı değişti:* `ajan` (okuma/yazma yönetici; `abone/<uid>` kişinin kendisi) → ☁ → Kuralı kopyala → Firebase Rules → Publish.

## 🌙 Gece ajanı (GitHub Actions — ücretsiz)
- Dosyalar: `ajan-gece.mjs` + `.github/workflows/ajan-gece.yml`. v16'dan beri her saat uyanır, programdaki ⏰ çalışma saatlerinde iş yapar; Actions → "Ajan sabah raporu" → **Run workflow** ile elle.
- Ajan kuralları **index.html'den okunur** (v11 AJAN MERKEZİ bloğu + v12 yapay zekâ bloğu) — kural değişince betiği ayrıca güncellemek gerekmez. Yardımcı fonksiyonlar da adlarıyla index.html'den alınır (adı değişirse betikteki YARDIMCI listesi güncellenmeli).
- Secrets (Settings → Secrets and variables → Actions): `GMAIL_USER`, `GMAIL_APP_PASSWORD` (isteğe bağlı, e-posta), `FB_EMAIL`, `FB_PASSWORD` (ajanın kendi hesabı; ilk çalışmada kendisi açar → Yönetim'den **Yönetici** yapılmalı), `VAPID_PRIVATE`, `GEMINI_KEY` (isteğe bağlı: rapora Müdür yorumu).
- Yaptığı: girer → leads/ayar/katalog/users okur → ajanları çalıştırır → `ajan/rapor/son` yazar → (Pazartesi) haftalık strateji → web sitelerinden e-posta bulur (programda Müdür ekranında "🌙 Gece ajanının raporu") → yöneticilerin abone cihazlarına bildirim (eskimiş abonelikleri siler).
- Depo herkese açık: betik **log'a müşteri bilgisi yazmaz** (sadece sayılar).
- GitHub, depoda 60 gün hiç değişiklik olmazsa zamanlanmış görevi durdurur; durursa Actions sekmesinden yeniden açılır.

- **v13 (02.11.2026) — kullanılabilirlik + kazandıran yapay zekâ özellikleri:**
  - *Müşteri listesi toplu işlem:* ✨ Kampanya mesajı, ✉ E-posta bul (web sitesi olanlar), 🗺 Rota (seçilenler, en yakından, 10 durak).
  - *⭐ Önce kazandıracaklar* sıralaması (varsayılan): vadesi geçen alacak, sipariş zamanı gelen, bekleyen teklif, bugün aranacak, öncelik, durum ve aday puanına göre.
  - *Kart:* aday puanı ve son görüşmeden geçen gün etiketi (30+ gün ilgilenen/teklifli ise kırmızı); "✨ Satış koçu" düğmesi.
  - *✨ Satış koçu:* firmanın sipariş/görüşme geçmişi + aynı sektördeki müşterilerin aldıkları + ürün maliyetleri → durum, ne satmalı, fiyat (en az kâr kuralı), açılış cümlesi, itirazlar, sonraki adım; tek dokunuşla WhatsApp mesajı.
  - *✨ Akıllı görüşme notu:* not yazılınca durum, öncelik, sonraki arama tarihi ve kayıp sebebi doldurulur; kaydedince takip mesajı önerilir.
  - *✨ Fiyat danışmanı* (teklif/sipariş penceresi): müşterinin geçmiş fiyatları, diğer müşterilerin fiyatları, liste fiyatı, maliyet ve rakip fiyatına göre kalem kalem fiyat; asgari kâr kuralının altı programca engellenir; "Uygula".
  - *✨ Kampanya mesajı:* amaç seç (tanıtım, numune, geri kazanım, fiyat güncellemesi, sezon…) → 3 mesaj ({firma}/{yetkili} ile kişiye özel, İPTAL cümlesiyle) → şablonlara kaydedip toplu WhatsApp.
  - *✨ Bölge yorumu* (tarama sonrası): sektör bazında değer, ilk aranacak 5 firma (T kodları telefonda ada çevrilir), saha planı; "İlk 15 adayı listeye ekle".
  - *Yeni ajanlar:* 🧩 Çapraz Satış (aynı sektördeki müşterilerin %30+'ının aldığı ama bu müşterinin hiç almadığı ürün); 🛡 Fiyat Bekçisi'ne "sonraki siparişte fiyat güncellenmeli" (son sipariş fiyatı bugünkü maliyetle asgari kârın altındaysa, hazır fiyat güncelleme mesajı).
  - *Gece ajanı:* ✉ e-posta avcısı (web sitesi olup e-postası olmayan en çok 30 kayıt/gece, ana sayfa + iletişim sayfası; bulunamazsa 30 gün tekrar denenmez; `eposta`, `epKaynak`, `epDenendi`) ve 📅 haftalık strateji (Pazartesi ya da son rapor 7 günden eskiyse → `ajan/rapor/hafta`, Müdür ekranında).
  - *Düzeltmeler:* Analiz tabloları telefonda sayfayı yana taşırmıyor; liste özet kutuları 3 sütun; teklif listesinde kâr kuralının altındakilere "🛡" etiketi; program başlangıcı tüm modüller yüklendikten sonra (`__baslat`); yapay zekâ JSON cevap modu. sw.js önbellek mag-v19.

- **v13.1 (02.11.2026):** Yapay zekâ istekleri artık takılı kalmaz: istek başına 45 sn süre sınırı (aşılırsa açık hata mesajı), bekleme sırasında saniye sayacı ("Google düşünüyor • 12 sn") ve **Vazgeç** düğmesi; hızlı cevap için düşük düşünme modu (Gemini 3: thinkingLevel low, 2.5 Flash: thinkingBudget 0; model kabul etmezse kendiliğinden ayarsız tekrar dener); "düşünce" parçaları cevaptan ayıklanır. Gece ajanı da aynı kodu kullanır.

- **v13.2 (02.11.2026):** Yapay zekâ cevabı **akış (stream)** ile alınır (`streamGenerateContent?alt=sse`): metin yazıldıkça ekrana gelir (Satış koçu, sohbet, bölge yorumu); süre sınırı artık "40 sn hiç veri gelmezse" (yazmaya devam ettiği sürece kesilmez); 2 model üst üste cevap vermezse durur. 🛠 Kurulum → **🩺 Hız testi**: ilk 6 modeli kısa bir soruyla dener (model başına en çok 25 sn), çalışanları hıza göre sıralar ve en hızlıyı 30 gün kullanır.

- **v14 (02.11.2026) — 🤖 OTONOM AJANLAR + 🏠 TEK EKRAN:**
  - *Açılış ekranı "🏠 Bugün" (iş akışı):* üstte "🤖 Ajanlar bugün çalıştı" günlüğü (`ajan/gunluk/<tarih>`), ilerleme çubuğu, sonra sırayla işler: 📨 e-postaya cevap verenler → acil/önemli ajan işleri → bugünkü planlı aramalar → adaylar/çapraz satış. Her işte tek büyük düğme (💬 Gönder = gece yazılmış hazır mesaj / 📞 Ara → aramadan sonra görüşme penceresi), altında Yarına / ✓ Bitti (3 gün gizler). İlk 15 iş, "daha göster".
  - *Alt menü 5 sekme:* 🏠 Bugün • 🔍 Tara • 📋 Müşteriler • 💬 Müdür (sohbet) • ☰ Diğer (🤖 Ajanlar, 💼 Satış, 📅 Planlı aramalar, Analiz, Ürünler, Ayarlar…). `?git=<sekme>` ile açılış.
  - *Sade müşteri kartı:* durum, Aramayın, sonraki arama, bakiye, 📨 cevap verdi, aday puanı, son temas; düğmeler Ara • WhatsApp • + Görüşme • ✨ Koç; geri kalan her şey "⋯ Daha fazla"da. Liste 60'ar kart (sayfalama), telefonda üstteki sayı kutuları gizli.
  - *Gece ajanı otonom (günde 3 kez: 08:12 tam tur, 13:12 ve 18:12 gelen kutusu + e-posta):*
    - 🔄 Takip ayarı: ilgilenen/teklifli/iletişimdekilerde boş sonraki arama, sipariş zamanı, uyuyan müşteri, gecikmiş alacak, aday puanı ≥50/70 → öncelik ve tarih (gecede en çok 300 kayıt).
    - 🎯 Otomatik tarama: `ayar.otonom.merkez` çevresinde kendi verimizden (mag-veri dunya.json + w/i + w/t .gz) seçili sektörler (yoksa poşet tüketimi ≥20 kg/ay olanlar); zincir, rakip, listede olan (telefon/isim+300 m) ve daha önce eklenen (`ajan/gorulen`) elenir; aday puanına göre günde N (varsayılan 15) yeni kayıt, kaynak "🤖 Gece ajanı", sahibi bölge sahibi ya da yönetici; aday tükenirse yarıçap her gece +5 km (en fazla `yaricapMax`).
    - ✍ Hazır mesajlar: en önemli N (12) iş için firmaya özel WhatsApp mesajı → `ajan/taslak` (programda "💬 Gönder" bunları kullanır, 2 gün geçerli).
    - 📧 Gmail (isteğe bağlı, secrets `GMAIL_USER`, `GMAIL_APP_PASSWORD`): e-postası olan Yeni adaylara tanıtım, 5 gün cevapsızlara 1 takip, bekleyen teklife hatırlatma; yapay zekâ yazar, altbilgide firma bilgisi + "İPTAL yazın"; `List-Unsubscribe`; mod `kapali/deneme/acik` (deneme: her firmadan bir örnek sadece GMAIL_USER'a, günde en çok 3), günlük sınır (20). Kayda `epGonderim`, görüşme notu, durum Yeni→İletişim kuruldu, sonraki +5 gün.
    - 📨 Gelen kutusu (IMAP): kayıtlı e-postalardan (ya da aynı kurumsal alan adından) gelen cevaplar sınıflanır (ilgileniyor/soru/iptal/olumsuz/otomatik); İPTAL → Aramayın + izin çıkış; olumsuz → İlgilenmiyor; ilgileniyor/soru → İlgileniyor + Sıcak + bugün ara + **anında bildirim** + Gmail Taslaklar'a cevap taslağı (In-Reply-To ile). Gelen metindeki telefon/e-posta/imza satırları ve telefondan önceki isimler yapay zekâya gitmeden silinir.
    - Durum `ajan/durum` (tarih, epN, taramaR, sonGelen); günlük 30 gün tutulur. Bildirim: sabah özeti + sıcak gelişmeler (`./?git=akis`).
  - *Kurulum 7. adım:* fabrika konumu (GPS ya da Tara ekranı merkezi), yarıçap, günlük aday, hazır mesaj sayısı, e-posta modu ve sınırı, sektörler (Tara ekranındakileri kullan), Gmail kurulum anlatımı. 2. adım artık yazma iznini de dener.
  - *Firebase kuralı değişti:* `ajan` altı yönetici okur/yazar (`abone/<uid>` kişinin kendisi) → ☁ → Kuralı kopyala → Publish.
  - *Workflow değişti:* 3 zamanlama, `nodemailer imapflow mailparser` kurulumu, GMAIL secrets, 25 dk süre.
  - *Düzeltmeler:* "⭐ Önce kazandıracaklar" vadesi geçmeyen bakiyeyi artık geciken saymıyor; toplu "E-posta bul" listeden ayrılmadan çalışır (ilerleme tostla); WhatsApp "Gönder" yalnızca cep numarasında (sabit hatta "Ara"); deneme modunda aynı firmaya ikinci örnek gitmez. sw.js mag-v20.

- **v14.1 (02.11.2026):** Ajanlar ekranındaki üst düğmeler (Müdür … 🛠 Kurulum) artık yana kaymıyor, alt alta sarılıyor — bilgisayarda fareyle ulaşılamama sorunu giderildi. Diğer menüsüne doğrudan "🛠 Kurulum ve ajan ayarları" düğmesi eklendi.

- **v14.2 (02.11.2026) — her şey uygulamadan:** "▶ Ajanları şimdi çalıştır" (Bugün ekranında ve Kurulum 8. adımda): GitHub API `workflow_dispatch` ile ajanı başlatır, 10 sn'de bir durumunu izler, bitince günlüğü yeniler. Bir kerelik GitHub fine-grained token (yalnızca bu depo, Actions: Read and write) Kurulum 8. adımda girilir. Gmail adresi + uygulama şifresi (Kurulum 7b), bildirim gizli anahtarı (4. adımda üretilince) ve yapay zekâ anahtarı (`ayar.aiKey`) artık buluttan okunur → `ajan/gizli` (yalnızca yöneticiler okur/yazar). GitHub'da gereken secrets yalnızca `FB_EMAIL`, `FB_PASSWORD` (eski GMAIL_*/VAPID_PRIVATE/GEMINI_KEY secrets'ları varsa onlar önceliklidir). Her çalışmanın sonucu `ajan/sonCalisma` {t, ok, mesaj/ozet, elle} → Bugün ekranında "Son çalışma ✅/❌ + hata sebebi"; elle çalıştırma her zaman tam tur yapar.

- **v14.3 (02.11.2026) — 🔐 giriş zorunlu:** Program açılınca tam ekran giriş kapısı: e-posta/şifre ya da Google ile giriş yapılmadan ve hesap yönetici onayından geçmeden (rol beklemede değil) hiçbir ekran görünmez ("yalnızca bu cihazda" çalışma kalktı). Kapıda: Giriş yap, İlk kez hesap oluştur (yönetici onayına düşer), Şifremi unuttum, Google; onay bekleyen → bekleme mesajı + Çıkış; kural yoksa → Kuralı göster. İnternet yoksa ve oturum önbellekte değilse açılmaz. Müşteri sipariş linki (`?siparis=`) muaf. Şirketin genel e-postası **magambalajas@gmail.com** (ayar.firma.ep boşsa otomatik; ajan e-postalarının altbilgisinde); kullanıcı/yönetici hesabı xfranerxx@gmail.com.

- **v14.4 (02.11.2026):** Kurulum 7b/8 "Kaydet" hataları artık sessiz kalmıyor: Firebase kuralı eskiyse (ajan altına yazma izni yok) ne yapılacağını söyleyen uyarı; GitHub "Kaydet ve dene" düğmesi "Deneniyor…" gösterir, sonucu ✅/❌ pencereyle bildirir; anahtardaki boşluklar temizlenir.

- **v15 (02.11.2026) — 🎛 AJAN GÖREVLERİ:** Ajanlar → 🎛 Görevler (ve Diğer menüsünde yeşil düğme): 18 görev 4 grupta, her biri aç/kapat + zaman (Her sabah 08:12 / Günde 3 kez / Sadece elle) + e-posta görevlerinde hedef (Tüm liste / Sadece ajana verdiklerim); her görevin son sonucu (`ajan/gorevSon`) ve eksik bağlantı uyarısı (Gmail / yapay zekâ). Ayar `ayar.otonom.gorevler`.
  - Görevler: 🎯 yeni müşteri bul, ✉ e-posta bul, 🔄 takibi ayarla, 🗺 ziyaret rotası (yeni; `ajan/rota`, Bugün ekranında "Haritada aç"), ✍ WhatsApp mesajları; e-posta: 👋 tanıtım, 🔁 takip, 📨 teklif hatırlatma, 🎁 numune takibi (yeni), 📦 sipariş zamanı (yeni), 🧩 ürün önerisi (yeni), 😴 geri kazanım (yeni), 💰 ödeme hatırlatma (yeni, haftada en çok 1), 🛡 fiyat güncelleme (yeni); 📨 gelen cevaplar, 📋 Müdür raporu, 📅 haftalık strateji, 🔔 bildirim. Yeni e-posta türleri varsayılan kapalı.
  - ▶ Şimdi çalıştır → görev seçme penceresi (son seçim hatırlanır) → `ajan/istek` {t, gorevler} yazılır → ajan yalnızca seçilenleri yapar (20 dk geçerli, okununca silinir).
  - 🤖 Ajana ver / Ajandan al (Müşteriler → toplu işlem) → `ajanSec`; kartta 🤖 etiketi; sıralama "🤖 Ajana verdiklerim önce".
  - E-posta kuralları: firmaya günde en çok 1 e-posta, öncelik sırası teklif > ödeme > sipariş zamanı > numune > fiyat > ürün önerisi > geri kazanım > takip > tanıtım; tür başına tekrar aralığı (ödeme 7, sipariş 20, diğerleri 30-60 gün); deneme konusu türü de gösterir.

- **v15.1 (02.11.2026):** Kurulum 7b/8: kayıtlı Gmail uygulama şifresi ve GitHub anahtarı sayfa yenilense de kutuda (gizli noktalarla) görünür, 👁 ile gösterilir; "✅ Kayıtlı: adres + şifre (16 harf) • tarih" satırı. Yalnızca yöneticiler görür.
- **v16 (02.11.2026) — 🏢 AJAN OFİSİ (videodaki gibi: yönetici sensin, işi ajanlar yapar):**
  - *Ofis* (alt menü 🏢): 10 ajan kutusu (Müdür, Müşteri Avcısı, Mail Yazarı, Tahsilat, Muhasebe, Risk Analisti, Stok, Fiyat Bekçisi, Fırsat Avcısı, İçerik Üretici) + ajanların yaptıklarının akışı (`ajan/gunluk`, görev anahtarı `k` ile) + Müdür sohbeti.
  - *Müdür'e iş ver:* düz Türkçe komut → JSON eylem kartları (e-posta, WhatsApp, teklif, hatırlatma, kayıt güncelle, filtreyle firma seç + görev, ajanları çalıştır, risk, fırsat, içerik, stok) → ✅ Yap / Hepsini yap. E-postalar `ajan/kuyruk`'a yazılır ve ajan hemen başlatılır (Deneme modunda sana gelir). Teklifte Fiyat Bekçisi asgari kârın altını düzeltir. Hatırlatma `ajan/takvim` + Google Takvim bağlantısı + zamanında telefon bildirimi.
  - *⏰ Çalışma saatleri:* Görevler ekranında gün ve saat seçimi (`ayar.otonom.mesai`), ⏸ tatil (`ayar.otonom.durdur`). Workflow her saat uyanır; ajan sadece seçili saatte çalışır (gecikmeli tur bir sonraki saatte telafi edilir, aynı tur iki kez yapılmaz: `ajan/durum/slot`). 50 günde bir boş kayıtla zamanlayıcı açık tutulur.
  - *🛡 Risk Analisti:* 0-100 güven puanı = ödeme geçmişi 40 (FIFO ile ortalama gecikme, vadesi geçmiş borç, borç/aylık alım, notlarda "karşılıksız, icra…") + işletme profili 20 (sabit hat, web, kurumsal e-posta, unvan/vergi no, zincir, sektör riski) + web araştırması 40 (Gemini + Google Araması, ücretsiz katman: kuruluş yılı, şube, Google puanı, şikâyet, konkordato/iflas/icra/kapanma). Karar + vade + açık hesap limiti; `x.risk`, `x.limit`. Limit aşımı ve riskli bakiye ajan uyarısı. Resmî kontrol bağlantıları, banka sicili (KKB/Findeks) açıklaması ve Findeks raporu isteme mesajı. Gece görevi `risk`: günde 4 firma, 90 günde bir yeniler.
  - *📒 Muhasebe:* ay özeti, alacak yaşlandırma, en çok borçlular, Excel/CSV (Mikro, Logo, banka) bakiye listesi (`x.muhBakiye`, mutabakat) ve tahsilat listesi (ödeme olarak eklenir, tekrarları atlar). xlsx için SheetJS (jsdelivr) gerektiğinde yüklenir; CSV doğrudan okunur.
  - *📦 Stok:* hammadde kartlarına stok, kritik seviye, günlük kullanım, tedarikçi ve e-postası; kaç gün yeteceği; azalınca uyarı + tedarikçiye sipariş e-postası (kuyruk).
  - *🎪 Fırsat Avcısı* (Google araması: bölgede yeni açılışlar, poşet ihaleleri, fuar/etkinlik; tek dokunuşla listeye ekle) ve *🎨 İçerik Üretici* (haftalık 5 paylaşım, Google yorumu cevabı, 3 reklam metni). Gece görevleri `firsat`, `icerik` haftada bir; `ajan/firsat`, `ajan/icerik`.
  - *Tek kullanıcı:* program yalnızca sahibine (xfranerxx@gmail.com ya da `ayar.ownerUid`) açılır; "hesap oluştur" kaldırıldı; satışçı/bölge/prim alanları gizlendi. Ajan hesabı için Diğer → 🔐 Hesaplar.
  - Güncellenen dosyalar: `index.html`, `ajan-gece.mjs`, `.github/workflows/ajan-gece.yml`, `sw.js`.
- **v16.1 (02.11.2026) — elle iş kalmasın:** Risk analizi resmî kayıtlara kendisi bakar (Google Haberler RSS + Bing RSS + DuckDuckGo; tarayıcıda açık aracı sunucular, gece ajanında doğrudan): konkordato/iflas/icra/haciz, ilan.gov.tr, Şikâyetvar, Ticaret Sicili Gazetesi, haberler, web sitesi açık mı → "🤖 Otomatik kontroller" tablosu. Sıra: Google araması + yapay zekâ → (kota biterse) bulunan haberler + yapay zekâ → (o da biterse) kural ile değerlendirme; analiz hiçbir zaman boş kalmaz. Fırsat Avcısı da önce haberleri kendisi toplar, aynı yedekleme sırası. 429 hataları ayrıştırılır (dakikalık / günlük / arama kotası, yenilenme saati). Findeks raporu isteği e-postası varsa ajan kendisi gönderir.
- **v16.2 (02.11.2026) — kota ve fırsat düzeltmesi:** Kotası dolan model hatırlanır ve atlanır (`mag_aidolu`: dakikalık → 1 dk, günlük → 11:00), yedekte ücretsiz katmanda yüksek limitli **Gemma** modelleri (sistem talimatı mesaja eklenir, JSON metinden ayıklanır). Gece ajanı toplu işlerde önce Gemma/Lite kullanır, Flash kotasını önemli işlere bırakır. Fırsat Avcısı yalnızca 3 tür fırsat tutar: kamu poşet/çöp torbası ihalesi (haber + ilan.gov.tr), bölgede yeni açılan market/gıda işletmesi, ambalaj/gıda fuarı; dava, tutuklama, dernek vb. haberler atılır; uygun yoksa "fırsat yok" der.
- **v16.3 (02.11.2026):** Tarayıcıda haber/arama sayfaları içerik doğrulamalı, sırayla (en çok 3 eşzamanlı) ve 4 aracı sunucuyla getirilir. Cihazdan ulaşılamazsa iş otomatik olarak GitHub'daki ajana verilir (`ajan/istek` → `firsat`, ya da `risk` + `riskIds`), sonuç 2-4 dk içinde ekrana gelir. Eski süzülmemiş fırsat kayıtları gösterilmez.
- **v17 (02.11.2026) — 🚚 Fabrika Sevkiyat köprüsü:** Gece ajanı (görev `sevkiyat`, sabah) Fabrika Sevkiyat programına (sevkiyat-fc22b) ayrı bir Muhasebe hesabıyla (+Sevkiyat izni) girer, yalnızca OKUR: `urunler` (durum=sevk_edildi), `dosyalar` (onayTarihi ≥ son eşitleme, artımlı), `tahsilatlar` (son 30 gün), `isEmirleri` (son 120 gün, bitmemiş). Müşteri adını eşleştirir (`firmaEsle`), olmayanı "Müşteri" olarak ekler; kayıtlara `sevk` [{k,tar,kg,adet,urun,no}], `tahsil` [{k,tar,tutar,nakit,cek}], `uretim`, `sevkSon` yazar. Sorgular artımlı olduğu için günlük okunan veri azdır (ilk eşitleme son 1 yıl). Tekrar sipariş / uyuyan müşteri ajanları sevkiyat tarihlerini de alım sayar (`alimT`). Kurulum 9 (kullanıcı adı/şifre `ajan/gizli` sevkKul/sevkSifre), Ofis'te 🚚 Sevkiyat Köprüsü ekranı, kartta son sevk/tahsilat/üretim satırı, Müdür bağlamına eklendi.
- **v17.1 (02.11.2026) — 🧮 gerçek maliyet:** Köprü aynı hesapla Fabrika Sevkiyat → `maliyet` (ADET & MALİYET, v129) okur (o programın kuralına `magajan` okuma izni eklendi). `malOzet` = maliyet.js hesabının birebir kopyası (kur, KDV dahil, reçete yoğunluğu, fire, sabit/aylık gider, paket). Sonuç: `ayar.hammadde` fiyatları (₺/kg, KDV hariç) ve `katalog` maliyetleri kendiliğinden güncellenir (eşleşme `malId` ya da ad; adet birimli üründe adet maliyeti), katalogda olmayan tam kartlar eklenir (fiyat = faturalı kâr% ile), eksik kartlar yazılmaz. `ajan/maliyetDurum` → Sevkiyat Köprüsü ekranında ve Fiyat Bekçisi'nde "tamamlanması gerekenler".
- **v17.2 (02.11.2026) — 🩺 kendiliğinden görünen hatalar:** Sayfanın en başındaki küçük betik `window.onerror`, `unhandledrejection`, `alert` ve `cloudErr` mesajlarını telefonda biriktirir (`mag_hata`), girişten sonra `mag_pazar/hata`'ya yazar (kural: herkes yalnız ekler, yönetici okur). `.github/workflows/yonetim.yml` + `.github/yonetim.mjs`: sağlık, kural kontrol/yayın (rulesText ile), her sabah teşhis → fotoğraf ve gizli anahtarlar hariç tüm veri + hata özeti ÖZEL depo `xfranerx53/mag-yonetim`e (secret `YONETIM_TOKEN`); herkese açık kayda yalnız sayılar.
- **v17.3 (02.11.2026) — 📈 Kazanç Panosu:** Ofis'te yeni kutu + üst kartta 30 günlük özet. Ölçüler (7/30/90 gün): ajan e-postasından sonraki 45 gün içindeki alımlar (sipariş ₺ + sevkiyat kg), ödeme hatırlatmasından sonraki 30 gün içindeki tahsilat, korunan kâr (`ajan/kazanc`: Fiyat Bekçisi uyarısından sonra yükseltilen fiyat farkı × miktar; Müdür teklifinde asgari kâra çekilen fark), e-posta hunisi (gönderilen → cevap → teklif → müşteri), görev karnesi (görev başına gönderim, cevap %, getirdiği; 15+ gönderimde sonuç yoksa "Kapat"), ajanların yaptığı iş (günlükten tahmini dakika; isteğe bağlı saat ücreti `ayar.saatUcret`). Deneme modunda ölçüm başlamaz, uyarı gösterilir.
- **v17.4 (02.11.2026) — 🏭 Fabrika zekâsı:** Köprü her turda Fabrika Sevkiyat'tan ek olarak stok, stok hareketleri (60 gün), denetim (26 saat), sevk adresleri, sevk edilecekler, bekleyen talimatlar okur ve hesaplar: aşama kuyrukları (ekstruder formül/renk gruplu), vardiya yükü (`ayar.otonom.hiz` kg/saat), 10+ gün bekleyenler, sevkiyat günü rotası (koordinat varsa en yakın komşu), ≤14 gün yetecek stok, denetim bekçisi (silme/geri alma/düzeltme/gece işlemi → bildirim), müşteri kârlılığı (iş emri fiyatı × kg × TCMB kuru − en benzer ürün kartı maliyeti), hammadde zam sinyali (~30 gün ≥%3). Sonuç `ajan/fabrika` (Ofis → 🏭 Fabrika, Müdür bağlamı) ve personel için Fabrika Sevkiyat `ai/` (fiyatsız; v132 🤖 YAPAY ZEKÂ ekranı). Teslim edilen sevkiyatta e-postası olan müşteriye kuyruk üzerinden bilgi e-postası (`ayar.otonom.teslimEposta=false` ile kapanır; Deneme moduna uyar).

## Kâr modeli — ücretsiz ajan yol haritası
Kural: hiçbir servise para ödenmeyecek. Ücretsiz katmanı olan servis kullanılırsa, ileride kendi altyapımızla değiştirilebilecek şekilde bağlanır (Geoapify → mag-veri örneğinde olduğu gibi).
1. ✅ **Ajan Merkezi (v11)** — kural tabanlı ajanlar, program içinde.
2. ✅ **Uygulama kapalıyken çalışma (v12)** — GitHub Actions zamanlanmış görev (ücretsiz) her sabah Firebase'deki veriyi okur, aynı kuralları çalıştırır, Müdür raporunu buluta yazar ve telefona bildirim (web push) gönderir — ek uygulama gerekmez.
3. ✅ **Yazan ajanlar (yapay zekâ, v12)** — mesajları firmaya özel yazdırmak için Google Gemini ücretsiz anahtarı (kart yok), firma adları kodlanarak.
4. ✅ **Sevkiyat ve maliyet bağlantısı (v17/v17.1/v17.4)** — gece ajanı Fabrika Sevkiyat'tan sevkiyat, tahsilat, stok ve ADET&MALİYET hesabını okur; ürün maliyetleri otomatik güncellenir. Açık kalan tek şey veri girişi: `ajan/maliyetDurum.eksik` (örn. "2026-11 ayının giderleri girilmemiş") Fabrika Sevkiyat'ta tamamlanınca maliyetler kesinleşir.

- **Alan adı notu (30.10.2026):** magambalaj.com Natro'da (NS1/NS2.NATROHOST.COM). İleride `pazar.magambalaj.com` → Cloudflare Pages için Natro DNS'e CNAME `pazar` → `mag-pazar-analiz.pages.dev` eklenecek (siteyi kuranlarla birlikte yapılacak); sonra Firebase "Authorized domains"a eklenip program deposu gizlenebilir.

## Google Haritalar anahtarı nasıl alınır (isteğe bağlı)
1. console.cloud.google.com → yeni proje (veya mevcut `mag-pazar` Firebase projesi).
2. Faturalandırma hesabı bağla (kart ister; aylık ücretsiz kota aşılmadıkça ücret çıkmaz). Places "Enterprise" alanları (telefon, web, puan) için ayda yaklaşık 1.000 sorgu ücretsiz; her sorgu en çok 20 işletme getirir.
3. APIs & Services → Library: **Maps JavaScript API** ve **Places API (New)** → Enable.
4. Credentials → Create credentials → API key → Application restrictions: **Websites** → `https://xfranerx53.github.io/mag-pazar-analiz/*` ; API restrictions: yukarıdaki iki API.
5. Anahtarı sitede ⚙ Ayarlar → "Google API anahtarı" alanına yapıştır, "Aylık Google sorgu sınırı" 900 kalsın.
6. Güvenlik için Google Cloud → Billing → Budgets & alerts'ten 1 ₺ / 1 $'lık bütçe uyarısı kur.

## Otomatik kurallar
- Teklif eklenince firma "Teklif verildi" olur (Yeni / İletişim kuruldu / İlgileniyor ise).
- Teklif "Kabul" ya da sipariş eklenince firma "Müşteri" olur; müşteri olma tarihi hedef hesabında kullanılır.
- Şablonla WhatsApp açılınca görüşme geçmişine yazılır; "Yeni" firma "İletişim kuruldu" olur.
- "İlgilenmiyor" seçilirse kayıp sebebi sorulur.

## Bilinen sınırlar
- Bildirimler yalnızca uygulama açıldığında / açıkken gelir (kapalıyken bildirim için ücretli sunucu gerekir).
- Sevkiyat programıyla doğrudan veri bağlantısı yok (ayrı Firebase projesi); şimdilik WhatsApp metni ile.
- Fotoğraf ve ses, giriş yapılmadan kullanılırsa cihaz hafızasına sığdığı kadar saklanır.

## Güncelleme nasıl yapılır
GitHub → depo → Add file → Upload files → değişen dosyaları sürükle → Commit changes → 1-2 dk sonra sitede Ctrl+F5.

## v19 — Ürün odaklı arama (20 Kasım 2026)
- Tara → "Hangi işletmeler aransın?" sayfasının ve Ajan → Talimat ekranının başında **ürün seçimi**: Rulo poşet, Atlet poşet, Mağaza poşeti, Torba, Bantlı poşet, Palet streç, Gıda streç, **Vakum poşeti** (kasap, kuruyemiş, şarküteri, balıkçı, aktar, market, restoran, otel, hal, fabrika, toptan, depo…).
- Ürüne dokununca onu tüketen sektörler işaretlenir/kalkar (çoklu ürün seçilebilir); gece ajanı aynı seçimi kullanır.
- Ürün→sektör eşleşmesi kodda `URUN_DEF`. Yeni ürün: sektörleri işaretle → "+ Seçili sektörleri yeni ürün olarak kaydet" (ayar.urunler, Firebase'e yazılır).
- Not: ürün listesi magambalaj.com kategorilerinden kuruldu (site oturumdan okunamadı); eksik ürünü yukarıdaki yolla ekleyebilirsin.
- sw.js önbelleği mag-v37.

## v19b — Sıfırlama + eczane çıkarıldı (20 Kasım 2026)
- Tek seferlik sıfırlama: yönetici ilk açışta eski müşteri kayıtlarının yedeği `yedek/sifirlama-20261120` altına alınır, sonra leads/cop/log/sayac ve cihazdaki tarama geçmişi silinir. Ayar, ürün kataloğu ve kullanıcılar korunur. Bayrak: `ayar/sifirlamaV`.
- Başlangıçta hiçbir sektör seçili değil: Tara/Ajan'da önce ürün seçilir, sektörler ondan gelir.
- Eczane sektörü kaldırıldı (yılda ~10 kg poşet; ürün ebatları uymuyor).
- Ürün grupları magambalaj.com'daki kategorilere göre: Mağaza, Atlet, Torba (önlük/çiğköfte dahil), Bantlı, Palet/Gıda streç + Rulo manav + Vakum.

## v20 — Ürüne özel satış mesajları (20 Kasım 2026)
- Her ürün için hazır, peşin/numune odaklı teklif mesajı (`URUN_MSJ`). Sektöre göre otomatik ürün eşleşir (`URUN_OTO`, örn. kasap/kuruyemiş→vakum, fabrika/depo→palet streç, giyim→mağaza poşeti).
- WhatsApp penceresinde "🎯 Önerilen" butonu; toplu WhatsApp'ta varsayılan "Otomatik: sektöre uygun ürün mesajı".

## Ajanı Claude tetikler (20 Kasım 2026)
- `.github/ajan-istek.txt` değişince ajan "elle" modda çalışır (push tetikleyici). İstenen görevler Firebase `ajan/istek` içinde.
- Deneme e-posta modunda günlük örnek sınırı `ayar.otonom.denemeSinir` (en çok 30); mailler yalnız Gmail hesabının sahibine gider.

## v21 — Ürün uyumu + sektöre özel samimi mesajlar (20 Kasım 2026)
- Ajan e-postası artık yalnızca ürünlerimizi tüketen sektörlere gider (`urunOner` boşsa atlanır: ofis, atölye, belirsiz…). Mermer/granit/maden/inşaat/metal adlı firmalar taramada elenir (`tfEle`).
- E-posta/WhatsApp metni firmanın sektörüne göre yalnızca ONA uygun ürünü anlatır (kasap→vakum, fırın→atlet, market→rulo, depo→palet streç…); sıcak ve profesyonel ton, uydurma fiyat/teslim yok.
- Ürün-sektör listeleri sıkılaştırıldı (tüketimi zayıf sektörler çıkarıldı).

## v22 — Onay akışı (20 Kasım 2026)
- Sahibi komut verir ("5 km tara, mesajları oluştur"); ajan firmaları bulur, her firma için sektöre uygun e-posta + WhatsApp metnini yazar ve `ajan/onay` kuyruğuna koyar. HİÇBİR ŞEY kendiliğinden gönderilmez.
- Program: Ajanlar → ✅ Onay bekleyenler: metni düzelt, "E-postayı onayla" (e-posta kuyruğuna; mod Deneme ise önce sahibine, Açık ise firmaya gider) ya da "WhatsApp'ta aç" (sahibi dokunarak gönderir) ya da sil.
- Kapatmak için `ayar.otonom.onayModu=false`. Günlük taslak sınırı `onayGunluk` (varsayılan 30).

## v23 — Sahibin ekranı: ✅ Onay sekmesi (20 Kasım 2026)
- Alt menünün ilk düğmesi **✅ Onay** (bekleyen sayısı rozetli). Yönetici girince program doğrudan buraya açılır. Sahibin işi yalnızca burada: ajanın yazdığı mesajları okur, düzeltir, onaylar/WhatsApp'a gönderir/siler. Tarama, firma bulma, mesaj yazma Claude tarafından yönetilir (komut: mag-yonetim).
- Liste her 20 sn'de kendiliğinden yenilenir (yazı yazarken yenilenmez).

## v24 — Mesaj kalitesi (20 Kasım 2026)
- Gece ajanı toplu işte Gemma/Lite'ı öne alıyordu; mesaj yazımında artık `ucuz:false` (Flash öncelikli), sıcaklık 0.9.
- Yeni yazım istemi: kendini tanıtarak başlama yok; ilk cümle işletmenin dünyasından, tek fayda, ücretsiz numune, tek kolay soru; uydurma fiyat/teslim yok. Aynı çağrı e-posta + kısa WhatsApp metni üretir (`wa`).
- Programdaki sabit ürün mesajları da aynı üsluba çevrildi.

## v25 — Sade, dürüst taslaklar (20 Kasım 2026)
- Onay taslakları artık yapay zekâ ile yazılmıyor: sektöre göre seçilen ürünü söyleyen, şu an kullandığı ürünün ebadını soran ve aynısından numune + net fiyat götürmeyi öneren kısa sabit şablon (`URUN_NE`, `URUN_SORU`, `urunEposta`). Uydurma iddia, sahte samimiyet, teslim vaadi yok.
- Ajan: `ayar.otonom.onayYazim="ai"` verilirse eski yapay zekâ yazımına döner; varsayılan şablon.

## Bakım notu (16 Aralık 2026)
- Kontrol: gece ajanı her saat sağlıklı; sevkiyat/maliyet köprüsü çalışıyor; ✅ Onay sekmesinde 48 taslak sahibinin onayını bekliyor (e-posta modu "deneme": hiçbir şey firmalara gitmez).
- Veri deposu (mag-veri) düzeltildi: Asya 4 parçaya bölündü, eksik bölgede yayın yapılmaz (eski veri kalır), derleme hatasında depoda otomatik "issue" açılır (GitHub e-postası gelir). Elle çalıştırmada `kismi=1` ile eksik bölgeyle yayın zorlanabilir.

## v26 — 🎨 Özel baskılı poşet tasarımı (18 Aralık 2026)
- **Ne yapar:** Ajan görevi `ozelPoset` (Görevler → "Özel baskılı poşet tasarla", sabah, günde en çok 2 firma). Sektöre göre poşet türü: fırın/market/kasap… → atlet; butik/kozmetik… → kulplu; kuyumcu/elektronik… → takviyeli el geçme. Rulo poşete özel baskı yok: rulo kullananlara magpack fotoğrafları (`posetler/mp_*.jpg`) eklenir.
- **Nasıl:** firma bilgisi (kayıt + Google Haritalar anahtarı varsa + Gemini web araması + Geoapify adres) → web sitesinde logo varsa o; yoksa **Cloudflare Workers AI FLUX.2 [klein] 4B yalnızca yazısız ikon çizer**, firma adı **gerçek yazı tipiyle** dizilir (`.github/fontlar/`, Poppins + DM Serif Display, OFL) → logo, yapay zekâyla baskısı silinmiş boş şablona (`posetler/bos_*.jpg`) "multiply" ile basılır. Yazılar yapay zekâya yazdırılmaz: Türkçe harf/yazım hatası olamaz. Telefon yalnız doğrulanmış kaynaktan basılır.
- **Kod:** `.github/poset-tasarim.mjs` (akış), `.github/poset-baski.mjs` (dizgi + baskı), ajan bloğu `ajan-gece.mjs` → "🎨 Özel poşet". Görseller `ajan/gorsel/{firmaId}` (JPEG base64), taslak `ajan/onay/{firmaId}` (`gorsel:true`). Onaylanınca e-posta görsel ekli (HTML, cid) gider; deneme modunda yalnız sahibe.
- **Program:** ✅ Onay kartında görsel, 📥 İndir, 📤 Paylaş (telefonda WhatsApp'a dosya), 🎨 Yeniden tasarla; başlıkta "🎨 Özel poşet tasarla".
- **Deneme aracı:** Actions → "Özel poşet tasarımı" (varyant `cf` = normal akış, `goster` + kayıt no = kayıttaki görseli özel depoya yazar). Sonuçlar `mag-yonetim/tasarim-test/`.
- **Ücretsiz sınırlar:** Gemini görsel modelleri bu anahtarda ücretsiz değil (kota 0) → kullanılmıyor. Cloudflare anahtarına (id 20411d…) Workers AI izni eklendi; günlük 10.000 nöron ≈ çok sayıda ikon. Gemini Google Arama kotası dolunca web araştırması o turda atlanır.
- **Zincir koruması:** zincir marketlere (ZINCIR listesi; Anpagross vb. eklendi) tasarım/mesaj yapılmaz.

## v27 — 📞 Telefon bulucu (22 Aralık 2026)
> v29 ile kaldırıldı: telefon artık kendi işletme verimizden geliyor (📇 İletişim bilgisini tamamla görevi). Aşağısı yalnız tarihçe.
- Sorun: taramayla bulunan "Yeni" adayların neredeyse hiçbirinde telefon/e-posta yok (OSM verisi) → mesajla ulaşılamıyor.
- `.github/tel-bul.mjs` + workflow **Telefon bul** (her gün 11:23, ya da elle): telefonu olmayan Yeni / İletişim kuruldu / İlgileniyor kayıtlarını arar; `telefon`, `web`, `gUrl`, `gPuan`, `adres` (boşsa) yazar, `telDenendi` ile tekrar aramaz, kalıcı kapananları `kapandi:true` işaretler. Sonuç sayıları `ajan/telBul`.
- Kaynak: `ayar.googleKey` varsa Google Haritalar (Places, ücretsiz kota); yoksa Gemini + Google Arama (ücretsiz kota, günde az). **Google Haritalar anahtarı girilince asıl verim gelir.**
- Saha ziyaret listesi ve broşür üreticisi özel depoda: `mag-yonetim/saha/`.

## v28 — Son hâl: kullanıcı gözüyle düzeltmeler (23 Aralık 2026)
- **Çevrimdışı/yükleme onarıldı (önemli):** `sw.js` önbelleğe almaya çalıştığı `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` dosyaları depoda yoktu → hizmet çalışanı kurulamıyor, çevrimdışı mod / ana ekrana yükleme / bildirimler çalışmıyordu. Üç simge eklendi (`icon.svg`'den üretildi); `sw.js` artık dosyaları tek tek önbelleğe alır (biri eksikse bile kurulum bozulmaz), önbellek adı `mag-v48`, ağ isteği `no-cache`.
- **Sürüm + güncelleme:** Diğer → altta "Mag Pazar v28 • 23.12.2026" ve **🔄 Uygulamayı güncelle** (eski önbelleği silip yeniden yükler). Yeni sürüm gelince altta "🔔 Yeni sürüm hazır" şeridi çıkar. Tarayıcı izin veriyorsa **📲 Ana ekrana yükle** düğmesi görünür.
- **Açılış ekranı:** Hazır mesaj varsa ve henüz bir yere dokunulmadıysa **✅ Onay** açılır; sonra ekran kendiliğinden değişmez. Ajan paneli (Bugün) artık kapalı açılır (açık/kapalı tercihi hatırlanır). Alt menüdeki sahte rakam kaldırıldı.
- **Bugün özeti:** Üstte tarih + 4 kutu: ✅ Onay (hazır / bilgisiz), 📞 Aranacak (geciken), 🆕 Yeni aday, 🤝 Müşteri; dokununca ilgili liste filtrelenmiş açılır.
- **✅ Onay ekranı baştan:** Her firma tek satır (dokununca açılır; resimler yalnız açılan satırda yüklenir → ekran 29.000 px yerine ~2.000 px). Süzgeçler: **Hazır / Tümü / 🔎 Bilgisi yok / 💤 Ertelenen**; 20'şer sayfa. "Hazır" = geçerli e-posta ya da telefon var; en üstte. Telefon/e-posta, taslak yazıldıktan sonra tel-bul'un kayda yazdığı güncel bilgiyle de tamamlanır. Yazdığın metin ve açık satırlar yenilemede kaybolmaz; elle yazılan telefon/e-posta kayda da işlenir. Düğmeler: 📞 Ara, WhatsApp'ta aç, 🔎 Haritada bul, 🌐 Web'de ara, 🔗 Sitesi, 💤 7 gün ertele, 📋 Kayıt, 📋 Kopyala. **WhatsApp'a gidip dönünce "mesajı gönderdin mi?" sorulur**; "Gönderdim" denirse kayıt "İletişim kuruldu" olur, WhatsApp görüşmesi eklenir, taslak kalkar ("Henüz değil" → taslak durur). Bulut girişi yoksa "Giriş gerekli" uyarısı çıkar.
- **Tara varsayılanları:** Merkez boşsa **🏭 Fabrika çevresi** (ayar.otonom.merkez) ve ajanın sektörleri otomatik seçilir; "Kayıtlı yerler" satırında Fabrika çevresi çipi.
- **Telefon ayıklama:** Bir alanda birden çok numara varsa (`;`, `,`, "ve") WhatsApp için ilk cep numarası seçilir (905… cep). OSM'den `phone:mobile`, `contact:whatsapp`, `whatsapp`, `mobile` etiketleri de okunur.
- **Mobil tablolar:** Ürünler tablosu telefonda kart görünümü.
- **Ajan:** Sabah bildirimi "mesaj hazır" ise uygulamayı doğrudan ✅ Onay'da açar (`?git=onay`).
- **Hâlâ senin kararın:** Google Cloud faturalandırma hesabı (kart girişi sende) → ardından Places anahtarı + bütçe uyarısı + günlük kota; e-posta modu "deneme" kalır, sen onaylamadan firmalara hiçbir şey gitmez.

## v29 — Satışa çıkan program (23 Aralık 2026)
**Neden:** Adayların telefonu yoktu, Onay'daki mesajlar gönderilemiyordu; sahaya çıkmak için kâğıt liste gerekiyordu; fiyat hiçbir yerde hazır değildi.
- **Telefonlu işletme verisi:** `mag-veri` artık OpenStreetMap + **Overture Maps** (anahtarsız, ücretsiz; CDLA-Permissive-2.0). Fabrikanın 12 km çevresinde telefonu bilinen işletme 98 → 1.241. Tarama, ajan ve ziyaret aynı veriyi kullanır; satırda yeni alanlar: `[10] sosyal` (`i:`/`f:`), `[11] güven`.
- **🚗 Ziyaret (alt menüde):** Gün gün durak listesi. "✨ Listeyi hazırla" kayıtlar + çevredeki uygun işletmelerden birbirine yakın, poşet tüketimi yüksek 12 durak seçer, en kısa sıraya dizer. Durakta: yol tarifi, ara, fiyat gönder ve tek dokunuşla sonuç (sipariş / ilgileniyor / numune / yetkili yoktu / istemedi / kapanmış). Sonuç kayda işler, tekrar tarihini koyar; ↩ geri alınır. "Yetkili yoktu" kısa form açar (yetkilinin adı, ne zaman yerinde olacağı, tekrar tarihi). "＋ Firma ekle": kayıtlardan, 📍 yakındakilerden ya da yeni dükkân. Yazdırılabilir. Kayıt: `ajan/ziyaret/<gün>` = `{ids,tok,kim,t}`.
- **🔗 Sürücü bağlantısı:** `?ziyaret=<token>` — şifre istemez, yalnız o günün listesi, 2 gün sonra kapanır, internet yokken girilen sonuç telefonda bekler. `surucu/<token>` (liste) ve `surucuSonuc/<token>/<id>` (sonuç). Program açıksa programda, değilse gece ajanında işlenir; aynı sonuç iki kez işlenmez (`gorus[].zy`).
- **💰 Peşin fiyat kartı (Diğer):** Maliyet Fabrika'dan gelir; peşin/vadeli fiyat, KDV, koli kg ve canlı kâr. **Sahip onaylamadan hiçbir mesajda, teklifte fiyat geçmez.** Onaylanınca: yeni teklif/sipariş satırı, "💰 Fiyat gönder" (WhatsApp), ziyaret kartı, sürücü listesi, fiyat listesi çıktısı. Kayıt: `ayar.fiyatKart`.
- **🏠 Bugün:** 4 kutu özet, "Senden beklenen" (karar listesi), hatırlatmalar, bugünün ziyareti, ilk 5 iş, haftanın sayıları ve hedef. Ajanın yaptıkları ve ayarları kapalı durur.
- **✅ Onay:** v28 ekranı; ulaşılabilen kanal önce gelir. Telefonu da e-postası da olmayanlar için 📇 iletişim bilgisi ara, 🚗 ziyarete ekle, taslağı toplu kaldır.
- **Satış:** Teklif 💬 WhatsApp'tan gönderilir; sipariş 🏭 Fabrikaya iş emri taslağı olarak gider (`talep`, kaynak `program`; fiyat gitmez).
- **Müşteriler:** hızlı süzgeçler; kartta 🚗 Ziyarete ekle, 📇 Bilgisini tamamla, sosyal hesap. Araçlar'da mükerrer için "Ayrı firma". "Görüşme" sayısı artık ajanın iç notlarını, "yeni müşteri" fabrikadan aktarılan eski müşterileri saymaz.
- **Ajan görevleri:** 🚗 Günün ziyaret listesi (`rota`), 📇 İletişim bilgisini tamamla (`iletisim`), 🚚 Sürücü sonuçlarını işle (`surucu`). İlk mesaj yalnız telefonu (cep) ya da e-postası olan firmaya yazılır. Müşterilerin adres/telefon/konumu Fabrika'nın adres defterinden tamamlanır.
- **Müdür:** "yarın şu firmalara gidelim" → `ziyaret` eylemi; bugünkü ziyareti, haftanın işini ve onaylı fiyatları bilir.
- **Kod:** saf işlevler `v29 ÇEKİRDEK` bloğunda, ajan bu bloğu AYNEN kullanır (`/* ================= v29 ÇEKİRDEK` … `/* --- v29 ekran --- */`; bu işaretleri değiştirme). **Firebase kuralı değişti** (`surucu`, `surucuSonuc`): `rulesText` → yönetim deposundan `kural-yayinla`.
- **Test:** `mag-yonetim/test-duzenegi/` ve `test-duzenegi/v29/` (her ekranda her düğme, sürücü uçtan uca, gece ajanı sahte Firebase ile, güvenlik kuralı 21 durum).

## v30 — 📣 Görünürlük (24 Aralık 2026)
**Neden:** Sahibin isteği: müşteriler bizi bulsun, tamamen ücretsiz. Bulgu: site aramada iyi, ama Google Haritalar kaydı sahipsiz (iş kolu, telefon, site eksik).
- **Ekran (Diğer → 📣 Görünürlük):** sıradaki paylaşım (24 hazır görsel + metin, `paylasim/`; haftada iki; `📤 Paylaş` telefonun paylaş penceresini açar) • ⭐ Google yorumu iste (müşteri başına bir kez; ödül vaadi yok) • 👋 "Bizi nereden buldunuz?" (`lead.nereden`, kanal raporu) • 🧭 9 kanal için adımlar ve kopyalanacak metinler • 🖨 karekodlu koli etiketi, fatura kartı, araç yazısı.
- **Kayıt:** `ayar.gorunur = {kanal:{k:t}, pay:{id:t}}`, `lead.yorumT`, `lead.nereden`, `ajan/gorunurluk`.
- **Ajan görevi `site`:** her sabah magambalaj.com açılıyor mu, teklif formu ve WhatsApp düğmesi yerinde mi; sorun varsa Bugün'de uyarı.
- **Kısa bağlantılar:** `ajan/gorunurluk/yayin` doluysa karekodlar `magambalaj.com/k/<kod>` kullanır (tıklama sayılır); değilse doğrudan WhatsApp / Google adresi.
- Paylaşım görsellerini üreten kod: `mag-yonetim/araclar/paylasim/`.
- **v30.1 (24.12.2026):** Google Haritalar kaydı firmanın Google hesabıyla sahiplenildi ve dolduruldu (iş kolu: Plastik Poşet Toptancısı; ek: Plastik İmalat Şirketi, Plastik Torba Tedarikçisi, Paket Malzemeleri Mağazası). Google yalnız videoyla doğruluyor; ekrandaki adımlar ve Bugün'deki hatırlatma buna göre yazıldı.
- **v30.2 (24.12.2026):** `magambalaj.com/rehber` (15 sayfa) ve `/k` kısa adresleri yayında (`gorunurluk/kur.mjs`, iş akışı `gorunurluk.yml`; Pazartesi yenilenir). `gorunurluk/arama.mjs` her sabah Search Console'dan yalnız okur → `ajan/gorunurluk/arama`; ekranda 🔎 "Google'da nasıl bulunuyoruz?".
- **v30.3:** 🎬 Kısa videolar kartı (`paylasim/video.json`, `paylasim/video/*.mp4`; üretici `mag-yonetim/araclar/video/`: `node katman.js <klasör>` → `python3 uret.py <klasör> <çıktı>`). `sw.js` mp4'leri önbelleğe almaz.
- **v31.0 (29.12.2026):** günlük paylaşım. 54 yeni kısa film + 58 yeni gönderi/hikâye görseli; `sosyal/planla.mjs` her güne 1 gönderi (11:30) + 1 film (21:00) koyar, takvim azalınca kendisi uzatır. `sosyal/youtube.json` Shorts sırası; `gorunurluk/pinler.mjs` Pinterest'e her gün bir yeni pin açar.
- **v30.9 (29.12.2026):** numune verilmiyor. "Numune bıraktım" düğmeleri, arama ve ziyaret sonucundaki numune seçenekleri, numune takibi görevi, özet kutusu ve bütün mektup/mesaj metinlerindeki numune cümleleri kaldırıldı. Eski kayıtlar durur (`ZY_SONUC.numune` yalnız onlar için, `eski:1`). Bekleyen taslaklar `yonetim.yml` → `numune-temizle` ile düzeltilir.
- **v30.4:** şirket telefonu (0212 652 66 45) ve WhatsApp (0530 695 97 67) her yerde birlikte: 24 görsel ve metin, 7 video, 3 kart, rehber sayfalarında "Arayın" düğmesi, `/k`. YouTube kapağı/profil resmi: `paylasim/kanal/`.
- **v30.5:** kurumsal dil ve görünüm. Marka cümlesi "Siz isteyin, biz üretelim."; "üretenden alın / fabrikadan" sözleri ve öğretici (doğru boy, kalınlık seçimi, 1 kiloda kaç) paylaşım ile videolar kaldırıldı. 21 yeni paylaşım görseli, 7 film (müzikli, 6 dikey + 1 yatay), logolu baskı kartları, yeni YouTube kapağı. Üretici: `mag-yonetim/araclar/film/` (OKU.md). Rehber hesaplayıcısında "çift kat / tek kat" seçimi.
- **Görünürlük, 28.12 akşam:** yurt dışı alıcı için 6 dilde tanıtım + teklif sayfası (`gorunurluk/diller.mjs`): /rehber/de, bg, ro, el, sr, ru. Üst menü, form ve alt kısım sitenin İngilizce kalıbından sözlükle çevrilir; site metni değişirse sayfa yine çıkar, çevrilemeyen söz üretim günlüğünde ⚠ ile yazılır. hreflang zinciri: TR `/urunler/poset-imalati/`, EN `/rehber/en/plastic-bag-manufacturer-turkey/`. Ürün sayfaları kendi filmini gösterir (`FILM`).
- **v30.8:** haftalık Reels dizisi. 13 yeni kısa film (`paylasim/video/`, 12–17 sn, müzikli, en çok 3,75 MB) ve kapakları; takvim 53 paylaşım (Pzt-Çar-Cum 11:30 gönderi, Perşembe 21:00 Reels, 08.04.2027'ye kadar). `bs:1` = Meta Business Suite'te elle planlandı: `sosyal/yayin.mjs` onu yayınlamaz, metninden bulup yalnız sonucunu okur. Kartta ✅ planlandı. Üretici: `mag-yonetim/araclar/film/` (`uret.sh <film>:dikey`, sonra `yayina.sh <film>`).
- **v30.7:** 📅 Instagram + Facebook altyapısı. `sosyal/takvim.json` (31.12.2026 – 05.04.2027, 40 paylaşım; Pazartesi, Çarşamba, Cuma + özel günler), `sosyal/yayin.mjs` (Meta Graph API: gönderi, film, hikâye, beğeni/erişim/yorum toplama; `dene` = anahtar gerektirmeyen denetim), `.github/workflows/sosyal.yml` (günde 4 kez). Tek gizli değişken: `META_TOKEN` (sayfa ve Instagram hesabı kendiliğinden bulunur). Yayın yalnız `ajan/sosyal/ayar/durum = "acik"` iken yapılır; yarım kalan gönderi iki kez paylaşılmaz, özel gün kaçarsa atlanır. 13 yeni görsel, 34 hikâye görseli (`paylasim/hikaye/`), film kapakları (`paylasim/video/*-kapak.jpg`), Facebook kapağı (`paylasim/kanal/facebook-kapak.jpg`). Ekran: Görünürlük → 📅 Instagram ve Facebook.
- **v30.6:** ürün adıyla arayan bulsun. (1) `gorunurluk/urunler.mjs` + `kur.mjs`: `/urunler/*` artık `mag-gorunurluk` worker'ından geçer. Sitedeki 8 ürün sayfası ile ürün listesi sunucudan aynen gelir, worker başlık, açıklama, görsel adı, "nedir / çeşitler / ölçüler / sipariş" bölümleri, sorular, film ve yapısal veri ekler (`ekle()`; beklenen yer bulunmazsa sayfaya hiç dokunmaz, worker durursa sayfa siteden olduğu gibi açılır). 22 yeni sayfa yalnız worker'da: poset-imalati, baskili-poset, hisir-poset, ekmek-poseti, siyah-poset, kulplu-poset, el-gecmeli-poset, takviyeli-poset, palet-streci, gida-streci, bakliyat-poseti, kasa-torbasi, bardak-poseti, jelatin-poset, plast-kagit, agir-hizmet-torbasi, koruklu-poset, durum-poseti, lavas-poseti, cop-torbasi, naylon-torba, tek-kullanimlik-onluk. Aranabilir görsel adları `/urunler/foto/<ad>.webp` (kaynak: site görseli ya da `gorunurluk/foto/`). `sitemap-rehber.xml` ürünleri de içerir, `robots.txt`'ye worker ekler. (2) `arama.mjs`: her sabah 30 ürün adında ortalama sıra (7 ve 28 gün), 120 günlük geçmiş ve sayfaların Google'a girip girmediği → `ajan/gorunurluk/sira`; programda 📣 Görünürlük › "🏷 Ürün adlarında sıramız". 5'ten az gösterimde sıra "az veri" sayılır. Yeni ürün sayfası: `URUN` dizisine kayıt + `arama.mjs` içindeki `KEL` sözcüğü.
- **Teklif formu (29.12.2026):** `magambalaj.com/teklif/` telefonda doldurulan teklif formu, kaynağı `gorunurluk/teklif.html`, `mag-gorunurluk` worker'ı yayınlar. "WhatsApp'tan gönder" hazır mesajı açar ve kopyasını sitenin `/api/?i=teklif` kapısına (site paneli) yazar; "E-posta ile gönder" aynı mesajı info@magambalaj.com'a hazır yazar. Dosya yükleme ve doğrudan panele gönderme `HABER=0` ile gizli: panel hesabı açılmadığı için panele düşen teklifi kimse görmüyor (29.12). Panel açılıp bildirim maili denenince teklif.html başındaki `HABER` 1 yapılır. `/k/teklif` artık buraya gider. `?u=atlet` gibi bağlantı ürünü seçili açar.
