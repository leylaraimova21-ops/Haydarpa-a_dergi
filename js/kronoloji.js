// ============================================================
// KRONOLOJİ VERİSİ — hem ana sayfa hem kronoloji.html bunu kullanır.
// Her olay için bir satır.
//  yil     : yıl (MÖ için eksi sayı: -700)
//  ay, gun : biliniyorsa yazın, yoksa silin
//  bitis   : süreç ise bitiş yılı (ör. 1799 → 1825)
//  goster  : ekranda görünecek tarih yazısı (boş bırakılabilir)
//  baslik  : kısa başlık
//  metin   : açıklama
//  gorsel  : görsel yolu (ör. 'img/01-khalkedon.jpeg'), yoksa boş
//  kredi   : görselin kaynağı/telif sahibi
// ============================================================
const OLAYLAR = [
  { yil: -700, goster: 'MÖ 7. yy.',
    baslik: 'Khalkedon (Kadıköy) kurulur',
    metin: 'Bölgenin bilinen en eski yerleşimi olan Khalkedon (Kadıköy) kurulur.',
    gorsel: 'img/01-khalkedon.jpeg', kredi: 'Kaynak adı' },

  { yil: -400, goster: 'MÖ 5.–3. yy.',
    baslik: 'İlk sikkeler ve Helenistik anıt',
    metin: 'Khalkedon\'a ait ilk sikkeler ve Helenistik döneme tarihlenen anıt.',
    gorsel: 'img/02-sikke-helenistik.jpg', kredi: 'Kaynak adı' },

  { yil: 451, goster: 'MS 451',
    baslik: 'Kadıköy Konsili',
    metin: 'Kadıköy Konsili, Sainte Euphemie Kilisesi\'nde toplanır.',
    gorsel: 'img/03-kadikoy-konsili.jpeg', kredi: 'Kaynak adı' },

  { yil: 1799, bitis: 1825, goster: '1799–1825',
    baslik: 'Selimiye Kışlası',
    metin: 'Selimiye Kışlası 1799\'da inşa edilir, 1808 yangınında hasar görür, II. Mahmud 1825\'te yeniden yaptırır.',
    gorsel: 'img/04-selimiye-kislasi.png', kredi: 'Kaynak adı' },

  { yil: 1844, bitis: 1846, goster: '1844–1846',
    baslik: 'Askeri hastane',
    metin: 'Abdülmecid döneminde askeri hastane inşa edilir.',
    gorsel: 'img/05-askeri-hastane.jpg', kredi: 'Kaynak adı' },

  { yil: 1854, bitis: 1856, goster: '1854–1856',
    baslik: 'Kırım Savaşı',
    metin: 'Kırım Savaşı sırasında Selimiye hastanesi ve mezarlık kullanılır. Yaklaşık 6000 Kırım mezarı vardır, çoğu kolera salgınından.',
    gorsel: 'img/06-kirim-savasi.jpg', kredi: 'Kaynak adı' },

  { yil: 1857,
    baslik: 'Kraliçe Victoria\'nın anıtı',
    metin: 'Kraliçe Victoria\'nın yaptırdığı anıt mezarlığa dikilir.',
    gorsel: 'img/07-victoria-aniti.jpg', kredi: 'Kaynak adı' },

  { yil: 1871,
    baslik: 'Haydarpaşa–İzmit demiryolunun yapımı başlar',
    metin: 'Haydarpaşa–İzmit demiryolunun yapımına başlanır.',
    gorsel: 'img/08-demiryolu-yapimi.jpg', kredi: 'Kaynak adı' },

  { yil: 1872, ay: 3, gun: 11,
    baslik: 'İlk gar binasının temeli atılır',
    metin: '11 Mart\'ta ilk gar binasının temeli atılır. Yanında memur ve işçi lojmanları yapılır.',
    gorsel: '', kredi: '' },

  { yil: 1872, ay: 9, gun: 22,
    baslik: 'Haydarpaşa–Pendik hattı işletmeye açılır',
    metin: 'Haydarpaşa–Pendik hattı işletmeye açılır ve Haydarpaşa\'da tren seferleri başlar. (Tarihi kendi kaynaklarınızla doğrulayın.)',
    gorsel: '', kredi: '' },

  { yil: 1898, ay: 10,
    baslik: 'Liman ve telgraf hattı imtiyazı Almanlara verilir',
    metin: 'Kayzer II. Wilhelm\'in ikinci ziyareti sırasında Haydarpaşa limanı ve telgraf hattı imtiyazları Almanlara verilir.',
    gorsel: '', kredi: '' },

  { yil: 1899,
    baslik: 'Haydarpaşa Limanı ve Bağdat Demiryolu',
    metin: 'Haydarpaşa Limanı ve Bağdat Demiryolu. (Açıklama eklenecek.)',
    gorsel: '', kredi: '' },

  { yil: 1900, ay: 9,
    baslik: 'Liman şirketi kurulur',
    metin: 'Liman inşaatı için Société du Port de Haidar Pacha kurulur.',
    gorsel: '', kredi: '' },

  { yil: 1903, ay: 11, gun: 6,
    baslik: 'Mekteb-i Tıbbiye-i Şahane hizmete girer',
    metin: 'Mekteb-i Tıbbiye-i Şahane törenle hizmete girer.',
    gorsel: '', kredi: '' },

  { yil: 1906, bitis: 1908, goster: '1906–1908',
    baslik: 'Gar inşaatı ve açılış',
    metin: 'Gar inşaatı 1906–1908 arasında sürer. Gar 19 Ağustos 1908\'de açılır.',
    gorsel: '', kredi: '' },

  { yil: 1909, ay: 10, gun: 22,
    baslik: 'Yangın sonrası garın tamamı açılır',
    metin: '1909\'da yangın geçirilir. Onarımın ardından garın tamamı 22 Ekim 1909\'da açılır.',
    gorsel: '', kredi: '' },

  { yil: 1915,
    baslik: 'Vapur iskelesi',
    metin: 'Vapur iskelesi Mimar Vedat Tek tarafından yapılır.',
    gorsel: '', kredi: '' },

  { yil: 1917,
    baslik: 'Cephanelik patlaması',
    metin: 'Cephanelik patlaması sonucu gar ağır hasar görür.',
    gorsel: '', kredi: '' },

  { yil: 1918,
    baslik: 'İngiliz uçaklarının bombardımanı',
    metin: 'İngiliz uçakları garın çatısını bombalar.',
    gorsel: '', kredi: '' },

  { yil: 1931, bitis: 1932, goster: '1931–1932',
    baslik: 'Gar yenilenir',
    metin: 'Çatısı kalan gar eski haline yakın biçimde yenilenir.',
    gorsel: '', kredi: '' },

  { yil: 1969,
    baslik: 'Haydarpaşa–Gebze hattı elektrikleştirilir',
    metin: 'Haydarpaşa–Gebze hattı elektrikleştirilir.',
    gorsel: '', kredi: '' },

  { yil: 1979,
    baslik: 'Independenta tanker patlaması',
    metin: 'Independenta tankerinin patlaması sonucu garın vitrayları zarar görür.',
    gorsel: '', kredi: '' },

  { yil: 1997, ay: 8, gun: 21,
    baslik: 'Gar kültür varlığı olarak tescil edilir',
    metin: 'Gar binası 21 Ağustos 1997\'de I. Grup korunması gerekli kültür varlığı olarak tescil edilir.',
    gorsel: '', kredi: '' },

  { yil: 2004,
    baslik: '"Haydarpaşa Manhattan Olacak" haberleri',
    metin: '"Haydarpaşa Manhattan Olacak" haberleri çıkar.',
    gorsel: '', kredi: '' },

  { yil: 2005, ay: 5, gun: 13,
    baslik: 'Haydarpaşa Dayanışması kurulur',
    metin: '13 Mayıs 2005\'te "Toplum, Kent ve Çevre için Haydarpaşa Dayanışması" kurulur.',
    gorsel: '', kredi: '' },

  { yil: 2010, ay: 11, gun: 28,
    baslik: 'Çatı yangını',
    metin: '28 Kasım 2010\'da garın çatısında yangın çıkar. Yangın yaklaşık iki buçuk saatte söndürülür, çatı ve dördüncü kat büyük ölçüde zarar görür.',
    gorsel: '', kredi: '' },

  { yil: 2013, ay: 6, gun: 19,
    baslik: 'Gardan son tren kalkar',
    metin: '19 Haziran 2013\'te gardan son banliyö treni kalkar. Gar, Marmaray projesi kapsamında tren trafiğine kapatılır.',
    gorsel: '', kredi: '' },

  { yil: 2013, ay: 12,
    baslik: 'Yangın davasında karar',
    metin: 'Yangın davasında, yalıtım çalışması yapan iki işçi ve şirket sahibi 10 ay hapis cezasına çarptırılır.',
    gorsel: '', kredi: '' },

  { yil: 2016,
    baslik: 'Restorasyon başlar',
    metin: 'Yangında hasar gören çatı katı için restorasyon çalışmaları başlar.',
    gorsel: '', kredi: '' },

  { yil: 2018,
    baslik: 'Arkeolojik kazılar başlar',
    metin: 'Gar sahasında arkeolojik kazılar başlar. Sonraki yıllarda kazılarda MÖ 5. yüzyıla kadar inen katmanlara ulaşıldığı haberlere yansır.',
    gorsel: '', kredi: '' },

  { yil: 2019,
    baslik: 'Çatı aslına uygun yenilenir',
    metin: '2010 yangınında zarar gören çatı, aslına uygun biçimde yenilenir; tarihi saat çalışır hale getirilir.',
    gorsel: '', kredi: '' },

  { yil: 2020, ay: 11, gun: 28,
    baslik: 'Yangının 10. yılı',
    metin: 'Haydarpaşa Dayanışması, yangının üzerinden 10 yıl geçmesine rağmen garın kapalı kaldığını belirten bir açıklama yapar ve kent sakinlerini gara sahip çıkmaya çağırır.',
    gorsel: '', kredi: '' },

  { yil: 2024, ay: 1,
    baslik: 'Gar Kültür ve Turizm Bakanlığı\'na devredilir',
    metin: 'Haydarpaşa ve Sirkeci garları, Ocak 2024\'te Ulaştırma Bakanlığı\'ndan Kültür ve Turizm Bakanlığı\'na devredilir.',
    gorsel: '', kredi: '' },

  { yil: 2026, ay: 3,
    baslik: 'Gar içindeki yapılar boşaltılır',
    metin: 'Haberlere göre gar içindeki lokantalar, ofisler, atölyeler ve depolar boşaltılır; lojmanların 1 Nisan 2026\'ya kadar boşaltılması yönünde talimat verilir. Bu gelişme tepki çeker.',
    gorsel: '', kredi: '' },

  { yil: 2026, ay: 6, gun: 15,
    baslik: 'Cephelerde restorasyon tamamlanır',
    metin: 'Marmara Denizi\'ne bakan üç cephede restorasyon ve konservasyon uygulamaları tamamlanır, iş iskeleleri kaldırılır. Bazı balkon korkulukları yeniden yerine takılmak üzere ayrıldığı belirtilir.',
    gorsel: '', kredi: '' },

  { yil: 2026, ay: 9,
    baslik: 'Temel bulgusu ve açılış takvimi',
    metin: 'Kültür ve Turizm Bakanı, temeldeki ahşap kazıkların yaklaşık yüzde 80\'inin zamanla yok olduğunu açıklar; açılış takvimi yeniden düzenlenir.',
    gorsel: '', kredi: '' },

  { yil: 2026, ay: 12, gun: 12,
    baslik: '13 yıl sonra ilk tren',
    metin: '12 Aralık 2026\'da Söğütlüçeşme\'den hızlı trenle yapılan test sürüşü Haydarpaşa Garı\'nda sona erer. Gar, 13 yıl sonra yeniden trenle buluşur. Seferlerin ne zaman başlayacağı açıklanmamıştır.',
    gorsel: '', kredi: '' }
];

// ---- TimelineJS'i verilen kutuda başlat ----
function kronolojiBaslat(kutuId) {
  if (!window.TL) { return; } // TimelineJS yüklenemediyse sayfayı bozma

  // Not: "title" (kapak slaytı) bilerek yok; kronoloji ilk olaydan başlar.
  const veri = {
    events: OLAYLAR.map(function (o) {
      const e = {
        start_date: { year: o.yil },
        text: { headline: o.baslik, text: '<p>' + o.metin + '</p>' }
      };
      if (o.ay)  e.start_date.month = o.ay;
      if (o.gun) e.start_date.day = o.gun;
      if (o.bitis) e.end_date = { year: o.bitis };
      if (o.goster) e.display_date = o.goster;
      if (o.gorsel) {
        e.media = { url: o.gorsel, caption: o.baslik, credit: o.kredi || '' };
      }
      return e;
    })
  };

  window.timeline = new TL.Timeline(kutuId, veri, {
    language: 'tr',
    hash_bookmark: false,

    // Alt şerit: ekranın yaklaşık yarısı, en az 300 px (daha çok sıra = daha az üst üste binme)
    timenav_height_percentage: 50,
    timenav_height_min: 300,

    // Zaman ölçeği: yüksek yakınlık, olaylar birbirinden uzaklaşır
    zoom_sequence: [6, 8, 11, 15, 20, 30, 45, 70],
    initial_zoom: 3,

    // Olay kutuları: ince ve yeterince geniş
    marker_width_min: 150,
    marker_height_min: 30,
    marker_padding: 6
  });
}
