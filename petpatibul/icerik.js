// petpatibul.com — yönetim panelinden düzenlenebilen site içeriği (bannerlar, görseller, metinler, menüler, iletişim, sayfalar).
// İçerik Supabase'deki "site_icerik" tablosunda bölüm bölüm durur. Bir bölüm hiç kaydedilmediyse aşağıdaki varsayılanlar kullanılır.
// app.js'ten sonra yüklenir.
"use strict";

const VARSAYILAN_ICERIK = {
  genel: {
    logo_yazi: "petpatibul",
    logo_gorsel: "",
    ana_renk: "",
    site_basligi: "petpatibul.com | Ücretsiz kedi ve köpek sahiplendirme ilanları",
    site_aciklama: "Türkiye'nin ücretsiz evcil hayvan sahiplendirme platformu. İline göre kedi, köpek ve kuş sahiplendirme ilanlarını incele, kayıp hayvan ilanı ver.",
  },
  duyuru: { aktif: false, metin: "", link: "", renk: "ana" },
  kahraman: {
    rozet: "Hayvan satışı yok, yalnızca ücretsiz sahiplendirme",
    baslik: "Bir dost sahiplen,\nbir hayat değiştir.",
    aciklama: "Yuva arayan kedi, köpek ve diğer dostlarımızı bulunduğun ile göre keşfet. Tüm ilanlar yayına girmeden önce kontrol edilir.",
    arama_goster: true,
    arka_gorsel: "", arka_soluk: "orta",
    gorsel1: "", gorsel2: "", gorsel3: "", gorsel4: "",
  },
  bannerlar: { aktif: true, sure: 6, liste: [] },
  kategoriler: {
    goster: true,
    baslik: "Kimi arıyorsun?",
    liste: [
      { baslik: "Kedi sahiplen", metin: "Yavru ve yetişkin kediler", link: "/kedi-sahiplendirme", gorsel: "" },
      { baslik: "Köpek sahiplen", metin: "Her boyda köpek dostlar", link: "/kopek-sahiplendirme", gorsel: "" },
      { baslik: "Kuş sahiplen", metin: "Muhabbet kuşu, kanarya ve diğerleri", link: "/kus-sahiplendirme", gorsel: "" },
      { baslik: "Diğer dostlar", metin: "Tavşan, hamster, kaplumbağa", link: "/diger-sahiplendirme", gorsel: "" },
      { baslik: "Kayıp ve bulunan", metin: "Kaybolan dostlar için ilanlar", link: "/kayip-ilanlari", gorsel: "" },
    ],
  },
  ilanlar: {
    vitrin_baslik: "Öne çıkan ilanlar",
    vitrin_aciklama: "Bu ilanlar sahipleri tarafından öne çıkarıldı.",
    bekleyen_goster: true,
    bekleyen_baslik: "Yuvasını bekleyenler",
    bekleyen_aciklama: "En uzun süredir bekleyenler önce gösterilir, böylece her dost görünür olur.",
    bekleyen_link_yazi: "Tüm ilanları gör",
    bekleyen_link: "/sahiplendirme",
  },
  adimlar: {
    goster: true,
    baslik: "Sahiplenme nasıl işler?",
    liste: [
      { baslik: "Keşfet", metin: "Türe, ile, yaşa ve karaktere göre filtreleyerek sana uygun dostu bul." },
      { baslik: "Ulaş", metin: "İlan sahibini ara ya da WhatsApp'tan yaz. Numarası ilan sayfasında." },
      { baslik: "Tanış", metin: "İlan sahibiyle konuşun, karar vermeden önce mutlaka tanışın." },
      { baslik: "Yuvaya kavuş", metin: "Sahiplendikten sonra bakım rehberlerimizle yanındayız." },
    ],
  },
  bantlar: {
    liste: [
      { aktif: true, renk: "mavi", ust_yazi: "MAĞAZA", baslik: "Mama ve ekipman", metin: "Yeni dostun için mama, kum, tasma, taşıma çantası ve oyuncak. Belirli tutar üstüne kargo bedava.", gorsel: "",
        buton1_yazi: "Mağazaya git", buton1_link: "/magaza", buton2_yazi: "", buton2_link: "" },
      { aktif: true, renk: "turuncu", ust_yazi: "KAYIP VE BULUNAN", baslik: "Dostunu mu kaybettin, sahipsiz birini mi buldun?", metin: "Fotoğraf ve son görüldüğü yerle ücretsiz ilan ver.", gorsel: "",
        buton1_yazi: "Kayıp ilanı ver", buton1_link: "/ilan-ver?kategori=kayip", buton2_yazi: "Bulduğum hayvanı bildir", buton2_link: "/ilan-ver?kategori=bulunan" },
    ],
  },
  guven: {
    goster: true,
    baslik: "Neden güvenli?",
    liste: [
      { baslik: "Her ilan kontrol edilir", metin: "İlanlar ekibimiz onaylamadan yayına girmez." },
      { baslik: "Aracı yok", metin: "İlan sahibiyle doğrudan konuşursun. Görüşmeye kimse karışmaz, kimse komisyon almaz." },
      { baslik: "Satış ve ücret yok", metin: "Para istenen ilanlar kaldırılır. Tek tıkla şikayet edebilirsin." },
    ],
  },
  menu: {
    ust: [
      { yazi: "Sahiplen", link: "/sahiplendirme" },
      { yazi: "Kayıp ve bulunan", link: "/kayip-ilanlari" },
      { yazi: "Mağaza", link: "/magaza" },
    ],
    cta_yazi: "Ücretsiz ilan ver",
    cta_link: "/ilan-ver",
    sepet_goster: true,
    alt_aciklama: "Türkiye'nin ücretsiz evcil hayvan sahiplendirme platformu. Hayvan satışına izin verilmez.",
    alt: [
      { yazi: "Kedi sahiplendirme", link: "/kedi-sahiplendirme" },
      { yazi: "Köpek sahiplendirme", link: "/kopek-sahiplendirme" },
      { yazi: "Kuş sahiplendirme", link: "/kus-sahiplendirme" },
      { yazi: "Kayıp ilanları", link: "/kayip-ilanlari" },
      { yazi: "Mama ve ekipman", link: "/magaza" },
      { yazi: "Petshop olarak satış yap", link: "/petshop-ol" },
      { yazi: "Hakkımızda", link: "/hakkimizda" },
      { yazi: "Sıkça sorulan sorular", link: "/sss" },
      { yazi: "KVKK", link: "/kvkk" },
      { yazi: "Kullanım koşulları", link: "/kullanim-kosullari" },
      { yazi: "İletişim", link: "/iletisim" },
    ],
    telif: "",
  },
  iletisim: { telefon: "", eposta: "", whatsapp: "", adres: "", instagram: "", facebook: "", x: "", youtube: "", tiktok: "" },
  sayfalar: {
    hakkimizda: { baslik: "Hakkımızda", metin: "petpatibul.com, sahipsiz ve yuva arayan hayvanları onları sevecek ailelerle buluşturmak için kurulmuş ücretsiz bir sahiplendirme platformudur.\n\nSitemizde hayvan satışına izin verilmez. İlan vermek ve ilan sahiplerine ulaşmak ücretsizdir. İlan sahipleri isterlerse ilanlarını ücretli olarak öne çıkarabilir; bu gelir sitenin işletilmesi için kullanılır." },
    sss: { baslik: "Sıkça sorulan sorular", metin: "## Sahiplenme nasıl işler?\nBeğendiğin ilanda ilan sahibinin telefon numarası yazar. Onu arar ya da WhatsApp'tan yazarsın, tanışırsınız ve sahiplendirmeye birlikte karar verirsiniz. Site görüşmeye aracılık yapmaz.\n\n## Sahiplenmek ücretli mi?\nHayır. Sitemizdeki tüm sahiplendirmeler ücretsizdir. Senden para isteyen bir ilan görürsen lütfen şikayet et.\n\n## İlan vermek ücretli mi?\nHayır, ilan vermek ücretsizdir. İlanını daha çok kişiye göstermek istersen ücretli öne çıkarma paketlerinden birini seçebilirsin.\n\n## Öne çıkarma nedir?\nÖne çıkarılan ilanlar seçilen süre boyunca ana sayfadaki vitrinde ve tüm listelerin en üstünde gösterilir. Ödemeden sonra ekibimiz ilanı kontrol edip onaylar; süre onay anından başlar. Uygun bulunmayan ilanların ücreti iade edilir.\n\n## İlanım neden hemen yayına girmedi?\nSahte ve satış ilanlarını engellemek için her ilan ekibimiz tarafından kontrol edilir. Bu genellikle kısa sürer.\n\n## Kayıp hayvanımı nasıl ilan ederim?\n\"Ücretsiz ilan ver\" sayfasında \"Kaybettim\" seçeneğini seç, fotoğraf ve kaybolduğu yeri ekle.\n\n## Mağazadan aldığım ürün ne zaman gelir?\nSiparişler genellikle 1-3 iş günü içinde kargoya verilir. Kargo takip numarasını Hesabım sayfasında görebilirsin." },
    kvkk: { baslik: "KVKK aydınlatma metni", metin: "Son güncelleme: 30 Kasım 2026\n\npetpatibul.com olarak kişisel verilerinizin güvenliğine önem veriyoruz. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (\"KVKK\") 10. maddesi ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, üye olduğunuzda ve siteyi kullandığınızda kişisel verilerinizin nasıl işlendiği hakkında sizi bilgilendirmek için hazırlanmıştır.\n\n## 1. Veri sorumlusu\nTicaret unvanı: GK GROUP TEKNOLOJİ İNŞAAT TURİZM VE DANIŞMANLIK ANONİM ŞİRKETİ\nAdres: İstasyon Mah. Bahçe Cad. No: 2 A Sincan / Ankara\nVergi dairesi ve numarası: Sincan Vergi Dairesi, 3961689332\nMERSİS no: 0396168933200001\nTicaret sicil no: Ankara Ticaret Sicili Müdürlüğü, 520917\nE-posta: info@petpatibul.com\n\n## 2. İşlenen kişisel veriler\nKimlik: ad soyad (sahiplenme başvurusu, sipariş, bağış ve petshop başvurusu sırasında).\nİletişim: e-posta adresi, telefon numarası, teslimat adresi, il ve ilçe.\nÜyelik ve işlem bilgileri: verdiğiniz ilanlar ve fotoğrafları, sahiplenme başvurularınız (ev tipi, evde başka hayvan veya çocuk olup olmadığı, mesajınız), şikayetleriniz, siparişleriniz, bağışlarınız ve öne çıkarma ödemeleriniz.\nFinansal bilgiler: ödeme tutarı ve sipariş numarası. Petshop satıcıları için ayrıca vergi dairesi, vergi numarası, IBAN ve hesap sahibi bilgisi. Kart bilgileriniz ödeme kuruluşu PayTR tarafından alınır, bizim sistemlerimizde saklanmaz.\nİşlem güvenliği: şifreniz (şifrelenmiş olarak), IP adresi, giriş ve oturum kayıtları.\n\n## 3. İşleme amaçları\nÜyelik hesabınızı açmak ve yönetmek.\nİlanlarınızı kontrol edip yayınlamak, sahte ve hayvan satışı içeren ilanları engellemek.\nSahiplenme başvurularını ilan sahibine iletmek.\nMağaza siparişlerini, öne çıkarma ödemelerini ve bağışları almak, faturalandırmak ve teslim etmek.\nTalep ve şikayetlerinizi yanıtlamak.\nSite güvenliğini sağlamak, kötüye kullanımı önlemek ve yasal yükümlülüklerimizi yerine getirmek.\n\n## 4. Hukuki sebepler ve toplama yöntemi\nKişisel verileriniz, site üzerindeki üyelik, ilan, başvuru, sipariş ve bağış formları ile oturum çerezleri aracılığıyla elektronik ortamda toplanır. Verileriniz KVKK'nın 5. maddesinin 2. fıkrasında yer alan şu hukuki sebeplere dayanılarak işlenir:\n(c) bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (üyelik, sipariş ve ödeme işlemleri),\n(ç) veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi (vergi, ticaret ve elektronik ticaret mevzuatı ile 5651 sayılı Kanun),\n(d) ilgili kişinin kendisi tarafından alenileştirilmiş olması (ilanınızda herkese açık yayınlamayı seçtiğiniz telefon numarası),\n(e) bir hakkın tesisi, kullanılması veya korunması,\n(f) temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatlerimiz (site güvenliği, sahte ilanların engellenmesi).\n\n## 5. Kişisel verilerin aktarılması\nKişisel verileriniz yalnızca yukarıdaki amaçlar için gerekli olduğu kadarıyla şu taraflara aktarılır:\nSahiplenme başvurunuz: başvurduğunuz ilanın sahibine (ad, telefon, il ve başvuru bilgileri).\nMağaza siparişiniz: siparişi gönderecek petshop satıcısına ve kargo şirketine (ad, telefon, teslimat adresi).\nÖdemeleriniz: ödeme kuruluşu PayTR Ödeme ve Elektronik Para Kuruluşu A.Ş.'ye.\nTalep edilmesi halinde yetkili kamu kurum ve kuruluşlarına ve yargı mercilerine.\nSitemizin veritabanı ve barındırma hizmetleri yurt dışında bulunan hizmet sağlayıcılardan (Supabase, Avrupa Birliği sunucuları; Vercel) alınmaktadır. Bu nedenle verileriniz, KVKK'nın 9. maddesinde öngörülen şartlara uygun olarak yurt dışına aktarılmaktadır.\n\n## 6. Saklama süresi\nVerileriniz üyeliğiniz devam ettiği sürece ve sonrasında ilgili mevzuatta öngörülen süreler (örneğin vergi ve ticaret mevzuatı gereği 10 yıl, 5651 sayılı Kanun gereği trafik bilgileri için 2 yıl) boyunca saklanır. Bu sürelerin sonunda silinir, yok edilir veya anonim hale getirilir.\n\n## 7. KVKK'nın 11. maddesi kapsamındaki haklarınız\nKişisel veri sahibi olarak bize başvurarak:\na) kişisel verilerinizin işlenip işlenmediğini öğrenme,\nb) işlenmişse buna ilişkin bilgi talep etme,\nc) işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,\nç) yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,\nd) eksik veya yanlış işlenmişse düzeltilmesini isteme,\ne) KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,\nf) (d) ve (e) bentleri uyarınca yapılan işlemlerin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,\ng) işlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,\nğ) kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme\nhaklarına sahipsiniz.\n\n## 8. Başvuru yöntemi\nHaklarınızı kullanmak için, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca başvurunuzu yazılı olarak yukarıdaki adresimize iletebilir ya da sitemize kayıtlı e-posta adresinizden info@petpatibul.com adresine gönderebilirsiniz. Başvurunuzda adınız soyadınız, imzanız (yazılı başvurularda), T.C. kimlik numaranız, tebligata esas adresiniz veya e-posta adresiniz ve talebiniz yer almalıdır. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi halinde Kişisel Verileri Koruma Kurulu'nca belirlenen tarife uygulanabilir.\n\n## 9. Çerezler\nSitemiz yalnızca çalışması için zorunlu olan çerezleri ve tarayıcı depolamasını kullanır: oturumunuzu açık tutmak, sepetinizi hatırlamak ve site ayarlarını hızlı yüklemek. Reklam veya takip amaçlı çerez kullanılmaz. Tarayıcı ayarlarınızdan çerezleri silebilirsiniz; bu durumda oturumunuz kapanır ve sepetiniz boşalır." },
    "kullanim-kosullari": { baslik: "Kullanım koşulları", metin: "Son güncelleme: 30 Kasım 2026\n\npetpatibul.com, GK GROUP TEKNOLOJİ İNŞAAT TURİZM VE DANIŞMANLIK ANONİM ŞİRKETİ tarafından işletilir. Siteyi kullanan herkes bu koşulları kabul etmiş sayılır.\n\n## 1. Hizmet\npetpatibul.com, evcil hayvanların ücretsiz sahiplendirilmesi, kayıp ve bulunan hayvan ilanları ve evcil hayvan ürünleri satışı için aracılık eden bir platformdur. Sahiplendirme görüşmeleri ilan sahibi ile sahiplenmek isteyen kişi arasında doğrudan yapılır; petpatibul.com bu görüşmelere taraf değildir.\n\n## 2. Üyelik\nÜye olurken doğru bilgi vermeniz ve şifrenizi gizli tutmanız gerekir. Hesabınızla yapılan işlemlerden siz sorumlusunuz. 18 yaşından küçükler veli izniyle üye olabilir.\n\n## 3. İlan kuralları\nHayvan satışı yapmak, sahiplendirme karşılığında ücret, bağış veya masraf adı altında para istemek yasaktır.\nHer ilan yayına girmeden önce ekibimizce kontrol edilir. Gerçeğe aykırı, yanıltıcı, hayvan refahına aykırı veya kurallara uymayan ilanlar yayınlanmaz ya da kaldırılır.\nİlanda paylaştığınız telefon numarası herkese açık görünür.\nKurallara aykırı davranan üyelerin hesabı uyarı yapılmadan kısıtlanabilir veya kapatılabilir.\n\n## 4. Ücretli hizmetler ve mağaza\nİlan vermek ücretsizdir. İlanlar isteğe bağlı olarak ücretli öne çıkarma paketleriyle öne çıkarılabilir. Mağazadan yapılan alışverişlerde ve öne çıkarma paketlerinde Mesafeli satış sözleşmesi, Ön bilgilendirme formu ve İptal ve iade koşulları geçerlidir. Tüm fiyatlara KDV dahildir.\n\n## 5. İçerik ve sorumluluk\nKullanıcıların yüklediği ilan, fotoğraf ve yazılardan yükleyen kişi sorumludur. Bu içerikleri yükleyerek, site üzerinde yayınlanmaları için petpatibul.com'a izin vermiş olursunuz. Sahiplendirilen hayvanın sağlığı ve sahiplendirme sonrası süreçten petpatibul.com sorumlu tutulamaz.\n\n## 6. Kişisel veriler\nKişisel verileriniz KVKK aydınlatma metninde açıklandığı şekilde işlenir.\n\n## 7. Değişiklikler ve uyuşmazlıklar\nBu koşullar gerektiğinde güncellenebilir; güncel metin her zaman bu sayfada yayınlanır. Uyuşmazlıklarda Türkiye Cumhuriyeti hukuku uygulanır; tüketici işlemlerinde Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri, diğer hallerde Ankara Mahkemeleri ve İcra Daireleri yetkilidir." },
    "mesafeli-satis": { baslik: "Mesafeli satış sözleşmesi", metin: "Son güncelleme: 30 Kasım 2026\n\n## 1. Taraflar\nBu sözleşme, petpatibul.com üzerinden sipariş veren alıcı (\"Alıcı\") ile aşağıda bilgileri yer alan satıcı arasında, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümlerine uygun olarak elektronik ortamda kurulmuştur.\n\n## 2. Satıcı ve platform bilgileri\nUnvan: GK GROUP TEKNOLOJİ İNŞAAT TURİZM VE DANIŞMANLIK ANONİM ŞİRKETİ\nAdres: İstasyon Mah. Bahçe Cad. No: 2 A Sincan / Ankara\nTelefon: {TELEFON}\nE-posta: info@petpatibul.com\nVergi dairesi ve numarası: Sincan Vergi Dairesi, 3961689332\nMERSİS no: 0396168933200001\nMağazada petshop satıcılarına ait ürünler de satılır. Bu ürünlerde satıcı, ürün sayfasında ve sipariş özetinde adı yazan petshoptur; petpatibul.com bu siparişlerde aracı hizmet sağlayıcı olarak ödemeyi alır ve siparişi satıcıya iletir. Satıcısı belirtilmeyen ürünlerde ve ilan öne çıkarma paketlerinde satıcı yukarıda bilgileri yer alan şirkettir.\n\n## 3. Alıcı bilgileri\nAlıcının sipariş sırasında girdiği ad soyad, teslimat adresi, telefon ve üyelik e-posta adresidir.\n\n## 4. Sözleşmenin konusu\nSözleşmenin konusu, Alıcının petpatibul.com üzerinden sipariş verdiği mal veya hizmetin satışı ve teslimidir. Malın veya hizmetin türü, miktarı, KDV dahil satış fiyatı, kargo ücreti ve toplam tutarı ödeme öncesinde sipariş özetinde gösterilir ve bu sözleşmenin ayrılmaz parçasıdır.\n\n## 5. Ödeme\nÖdeme, PayTR Ödeme ve Elektronik Para Kuruluşu A.Ş. güvenli ödeme sayfasında kredi kartı veya banka kartı ile yapılır. Kart bilgileri petpatibul.com'a ulaşmaz. Tüm fiyatlara KDV dahildir.\n\n## 6. Teslimat\nMallar, ödemenin onaylanmasından sonra genellikle 1-3 iş günü içinde kargoya verilir ve her halükarda yasal 30 günlük süreyi aşmamak üzere Alıcının bildirdiği adrese teslim edilir. Kargo takip numarası Hesabım sayfasında görünür. Farklı satıcıların ürünleri ayrı kargolarla gönderilebilir. Teslimat ücreti sipariş özetinde gösterilir. Teslim sırasında hasarlı paketi teslim almayıp kargo görevlisine tutanak tutturmanızı öneririz.\nİlan öne çıkarma hizmeti, ödemeden sonra ilan ekibimizce onaylandığı anda başlar ve seçilen paket süresi boyunca sürer. Kurallara uymadığı için onaylanmayan ilanların ücreti iade edilir.\n\n## 7. Cayma hakkı\nAlıcı, malın kendisine veya gösterdiği kişiye tesliminden itibaren 14 gün içinde hiçbir gerekçe göstermeden ve cezai şart ödemeden sözleşmeden cayabilir. Cayma bildirimi info@petpatibul.com adresine yapılabilir. Malın iadesi için gereken kargo ücretini satıcı karşılar.\nMesafeli Sözleşmeler Yönetmeliği'nin 15. maddesi uyarınca şu hallerde cayma hakkı kullanılamaz: tesliminden sonra ambalajı, bandı, mührü veya paketi açılmış olan ve iadesi sağlık ve hijyen açısından uygun olmayan mallar (açılmış mama, ödül maması ve bakım ürünleri gibi); çabuk bozulabilen veya son kullanma tarihi geçebilecek mallar; cayma süresi bitmeden Alıcının onayıyla ifasına başlanan hizmetler (onaylanıp yayına giren öne çıkarma paketleri).\nCayma hakkının kullanılmasında satıcı, bildirimin kendisine ulaştığı tarihten itibaren 14 gün içinde toplam bedeli, ödemenin yapıldığı kartın bankasına iade eder. İade edilen tutarın karta yansıma süresi bankaya bağlıdır.\nAyrıntılar için İptal ve iade koşulları sayfasına bakabilirsiniz.\n\n## 8. Ayıplı mal\nTeslim edilen malın ayıplı olması halinde Alıcı, 6502 sayılı Kanun'un 11. maddesindeki seçimlik haklarını (sözleşmeden dönme, bedelden indirim, ücretsiz onarım veya ayıpsız misliyle değişim) kullanabilir.\n\n## 9. Uyuşmazlıkların çözümü\nBu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığınca her yıl ilan edilen parasal sınırlar dahilinde Alıcının veya satıcının yerleşim yerindeki Tüketici Hakem Heyetleri, bu sınırları aşan uyuşmazlıklarda Tüketici Mahkemeleri yetkilidir.\n\n## 10. Yürürlük\nAlıcı, ödeme öncesinde ön bilgilendirme formunu ve bu sözleşmeyi okuyup onayladığını kabul eder. Sözleşme, ödemenin tamamlanmasıyla yürürlüğe girer." },
    "on-bilgilendirme": { baslik: "Ön bilgilendirme formu", metin: "Bu form, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği'nin 5. maddesi uyarınca, siparişinizi onaylamadan önce sizi bilgilendirmek amacıyla hazırlanmıştır.\n\n## 1. Satıcı bilgileri\nUnvan: GK GROUP TEKNOLOJİ İNŞAAT TURİZM VE DANIŞMANLIK ANONİM ŞİRKETİ\nAdres: İstasyon Mah. Bahçe Cad. No: 2 A Sincan / Ankara\nTelefon: {TELEFON}\nE-posta: info@petpatibul.com\nVergi dairesi ve numarası: Sincan Vergi Dairesi, 3961689332\nMERSİS no: 0396168933200001\nPetshop satıcılarına ait ürünlerde satıcının adı ürün sayfasında ve sipariş özetinde yazar.\n\n## 2. Mal veya hizmetin temel nitelikleri ve fiyatı\nSiparişinizdeki ürünlerin adı, adedi, KDV dahil birim ve toplam fiyatı, kargo ücreti ve ödenecek toplam tutar, ödeme sayfasındaki sipariş özetinde yer alır. Tüm fiyatlara KDV dahildir.\n\n## 3. Ödeme\nÖdeme, PayTR güvenli ödeme sayfasında kredi kartı veya banka kartı ile yapılır. Kart bilgileriniz bize ulaşmaz.\n\n## 4. Teslimat\nMallar genellikle 1-3 iş günü içinde kargoya verilir; teslim süresi 30 günü aşamaz. Kargo ücreti sipariş özetinde gösterilir; belirtilen tutarın üstündeki siparişlerde kargo ücretsizdir.\n\n## 5. Cayma hakkı\nMalın tesliminden itibaren 14 gün içinde gerekçe göstermeden cayma hakkınız vardır. Bildirimi info@petpatibul.com adresine yapabilirsiniz. Ambalajı açılmış ve sağlık/hijyen açısından iadesi uygun olmayan mallar ile onayınızla başlatılan hizmetlerde cayma hakkı kullanılamaz. Bedel, bildirimden itibaren 14 gün içinde kartınıza iade edilir.\n\n## 6. Şikayet ve itirazlar\nŞikayetlerinizi yukarıdaki iletişim bilgilerinden bize iletebilirsiniz. Parasal sınırlar dahilinde Tüketici Hakem Heyetlerine, sınırı aşan uyuşmazlıklarda Tüketici Mahkemelerine başvurabilirsiniz." },
    "iptal-iade": { baslik: "İptal ve iade koşulları", metin: "## Siparişi iptal etmek\nSiparişiniz kargoya verilmeden önce info@petpatibul.com adresine yazarak iptal edebilirsiniz. İptal edilen siparişin tutarı kartınıza iade edilir.\n\n## Cayma hakkı (14 gün)\nÜrünü teslim aldığınız günden itibaren 14 gün içinde gerekçe göstermeden iade edebilirsiniz.\n1. info@petpatibul.com adresine sipariş numaranızla birlikte iade talebinizi yazın.\n2. Size iade için kargo bilgisi gönderilir. İade kargo ücretini satıcı karşılar.\n3. Ürünü, faturası ve kutusuyla birlikte gönderin.\n4. Ürün satıcıya ulaştıktan sonra, en geç 14 gün içinde tutar ödeme yaptığınız karta iade edilir. Tutarın kartınıza yansıma süresi bankanıza bağlıdır.\n\n## İade edilemeyen ürünler\nAmbalajı veya koruyucu bandı açılmış mama, ödül maması, kum ve bakım ürünleri gibi sağlık ve hijyen açısından iadesi uygun olmayan ürünler ile son kullanma tarihi geçebilecek ürünler iade edilemez (Mesafeli Sözleşmeler Yönetmeliği md. 15).\n\n## Hasarlı veya hatalı ürün\nÜrün hasarlı, eksik veya hatalı geldiyse teslimattan sonra fotoğrafıyla birlikte bize yazın. Ürün ücretsiz olarak değiştirilir veya bedeli iade edilir.\n\n## İlan öne çıkarma paketleri\nÖne çıkarma ücreti, ilanınız ekibimizce onaylanana kadar iade edilebilir. Kurallara uymadığı için onaylanmayan ilanların ücreti otomatik olarak iade edilir. İlan onaylanıp öne çıkarma başladıktan sonra hizmet ifa edilmeye başlandığı için iade yapılmaz." },
    "iletisim": { baslik: "İletişim", metin: "Soru, öneri, sipariş ve iade talepleriniz için bize ulaşabilirsiniz.\n\n## Şirket bilgileri\nUnvan: GK GROUP TEKNOLOJİ İNŞAAT TURİZM VE DANIŞMANLIK ANONİM ŞİRKETİ\nAdres: İstasyon Mah. Bahçe Cad. No: 2 A Sincan / Ankara\nTelefon: {TELEFON}\nE-posta: info@petpatibul.com\nVergi dairesi ve numarası: Sincan Vergi Dairesi, 3961689332\nMERSİS no: 0396168933200001\nTicaret sicil no: Ankara Ticaret Sicili Müdürlüğü, 520917" },
  },
};

const kopya = o => JSON.parse(JSON.stringify(o));
// Kaydedilen bölümü varsayılanın üstüne yazar (listeler olduğu gibi alınır, alanlar tek tek).
function icerikBirlestir(varsayilan, kayit) {
  if (!kayit || typeof kayit !== "object" || Array.isArray(kayit)) return kopya(varsayilan);
  const s = kopya(varsayilan);
  for (const [k, v] of Object.entries(kayit)) {
    if (v && typeof v === "object" && !Array.isArray(v) && s[k] && typeof s[k] === "object" && !Array.isArray(s[k])) s[k] = icerikBirlestir(s[k], v);
    else s[k] = v;
  }
  return s;
}
let C = kopya(VARSAYILAN_ICERIK);
const ICERIK_ONBELLEK = "petpatibul_icerik";
function icerikUygula(satirlar) {
  const yeni = kopya(VARSAYILAN_ICERIK);
  (satirlar || []).forEach(r => { if (yeni[r.anahtar] !== undefined) yeni[r.anahtar] = icerikBirlestir(VARSAYILAN_ICERIK[r.anahtar], r.deger); });
  C = yeni;
}
// Önce bu tarayıcıdaki son kopyayı uygula (sayfa hemen doğru görünsün), sonra güncelini getir.
try { const v = JSON.parse(localStorage.getItem(ICERIK_ONBELLEK) || "null"); if (Array.isArray(v)) icerikUygula(v); } catch (_) {}

async function icerikYukle() {
  try {
    const { data, error } = await sb.from("site_icerik").select("anahtar, deger");
    if (!error && data) {
      icerikUygula(data);
      try { localStorage.setItem(ICERIK_ONBELLEK, JSON.stringify(data)); } catch (_) {}
    }
  } catch (_) {}
  kabukCiz();
}

// Bağlantılar yalnızca site içi adres, http(s), e-posta ya da telefon olabilir.
function guvenliLink(u) {
  u = String(u || "").trim();
  if (!u) return "";
  if (u.startsWith("/") && !u.startsWith("//")) return u;
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u)) return "https://" + u;
  return "";
}
const disLink = u => /^https?:/i.test(u) && !u.startsWith(location.origin);
const aEtiket = (u, ic, sinif) => {
  const h = guvenliLink(u);
  if (!h) return sinif ? `<span class="${sinif}">${ic}</span>` : ic;
  return `<a href="${esc(h)}"${sinif ? ` class="${sinif}"` : ""}${disLink(h) ? ' target="_blank" rel="noopener"' : ""}>${ic}</a>`;
};
const gorselUrl = u => { u = String(u || "").trim(); return /^https:\/\//i.test(u) || (u.startsWith("/") && !u.startsWith("//")) ? u : ""; };
const satirlar = s => esc(s).replace(/\n/g, "<br>");
// Sayfa metni: boş satır yeni paragraf, "## " ile başlayan satır ara başlık.
function metinHtml(m) {
  return String(m || "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
    const sat = p.split("\n"); let h = "";
    while (sat.length && sat[0].startsWith("## ")) h += `<h2>${esc(sat.shift().slice(3))}</h2>`;
    return h + (sat.length ? `<p>${satirlar(sat.join("\n"))}</p>` : "");
  }).join("");
}

// ---------- üst menü, alt bilgi, duyuru bandı, logo, renk ----------
function kabukCiz() {
  const g = C.genel, m = C.menu, il = C.iletisim, d = C.duyuru;
  // renk
  const kok = document.documentElement.style;
  if (/^#[0-9a-f]{6}$/i.test(g.ana_renk || "")) {
    kok.setProperty("--ana", g.ana_renk);
    kok.setProperty("--ana-koyu", `color-mix(in srgb, ${g.ana_renk} 78%, black)`);
    kok.setProperty("--ana-acik", `color-mix(in srgb, ${g.ana_renk} 10%, white)`);
  } else ["--ana", "--ana-koyu", "--ana-acik"].forEach(k => kok.removeProperty(k));
  // logo
  const logo = gorselUrl(g.logo_gorsel);
  $$(".logo-yazi").forEach(x => { x.textContent = g.logo_yazi || ""; x.hidden = !g.logo_yazi; });
  const li = $(".ust .logo-ikon");
  if (li) li.innerHTML = logo ? `<img src="${esc(logo)}" alt="">` : ikon.pati.replace('width="24" height="24"', 'width="22" height="22"');
  if (li) li.classList.toggle("resimli", !!logo);
  // duyuru
  let du = $("#duyuru");
  if (!du) { du = document.createElement("div"); du.id = "duyuru"; document.body.insertBefore(du, $(".ust")); }
  du.className = "duyuru d-renk-" + (d.renk || "ana");
  du.hidden = !(d.aktif && d.metin);
  du.innerHTML = d.aktif && d.metin ? `<div class="kap">${aEtiket(d.link, esc(d.metin))}</div>` : "";
  // üst menü
  const ml = $("#menu-linkleri");
  if (ml) ml.innerHTML = (m.ust || []).filter(x => x.yazi).map(x => aEtiket(x.link, esc(x.yazi))).join("");
  const cta = $("#menu-cta");
  if (cta) { cta.textContent = m.cta_yazi || ""; cta.hidden = !m.cta_yazi; cta.setAttribute("href", guvenliLink(m.cta_link) || "/ilan-ver"); }
  const sp = $(".sepet-link"); if (sp) sp.hidden = m.sepet_goster === false;
  // alt bilgi
  const aa = $("#alt-aciklama"); if (aa) aa.textContent = m.alt_aciklama || "";
  const am = $("#alt-menu"); if (am) am.innerHTML = (m.alt || []).filter(x => x.yazi).map(x => aEtiket(x.link, esc(x.yazi))).join("");
  const ai = $("#alt-iletisim");
  if (ai) {
    const wp = String(il.whatsapp || "").replace(/[^\d]/g, "");
    const sosyal = [["instagram", "Instagram"], ["facebook", "Facebook"], ["x", "X"], ["youtube", "YouTube"], ["tiktok", "TikTok"]]
      .filter(([k]) => guvenliLink(il[k])).map(([k, a]) => aEtiket(il[k], a)).join("");
    const satir = [
      il.telefon ? `<a href="tel:${esc(String(il.telefon).replace(/[^\d+]/g, ""))}">${esc(il.telefon)}</a>` : "",
      wp ? `<a href="https://wa.me/${esc(wp)}" target="_blank" rel="noopener">WhatsApp</a>` : "",
      il.eposta ? `<a href="mailto:${esc(il.eposta)}">${esc(il.eposta)}</a>` : "",
      il.adres ? `<span>${satirlar(il.adres)}</span>` : "",
    ].filter(Boolean).join("");
    ai.innerHTML = satir || sosyal ? `${satir}${sosyal ? `<div class="sosyal">${sosyal}</div>` : ""}` : "";
    ai.hidden = !(satir || sosyal);
  }
  const yt = $("#yasal-tel");
  if (yt) { const tel = String(il.telefon || SIRKET_TELEFON).trim(); yt.hidden = !tel; const a = $("a", yt); a.textContent = tel; a.href = "tel:" + tel.replace(/[^\d+]/g, ""); }
  const t = $("#alt-telif"); if (t) { t.textContent = m.telif || ""; t.hidden = !m.telif; }
}
