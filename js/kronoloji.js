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
    metin: 'Megara\'dan gelen Yunan kolonistlerin kurduğu Khalkedon, bugünkü Kadıköy\'dür. Geleneksel olarak MÖ 685 dolayında kuruldu ve Boğaz\'ın karşı kıyısındaki Byzantion\'dan yaklaşık on yedi yıl önce yerleşim görmeye başladı. Haydarpaşa\'nın içinde bulunduğu yakanın bilinen en eski yerleşimidir.',
    gorsel: 'img/01-khalkedon.jpeg', kredi: 'Kaynak adı' },

  { yil: -400, goster: 'MÖ 5.–3. yy.',
    baslik: 'İlk sikkeler ve Helenistik anıt',
    metin: 'Khalkedon\'un kendi adına basılan ilk sikkeleri ve Helenistik döneme tarihlenen anıt, kentin antik dönemdeki ticari ve siyasi varlığının izlerindendir.',
    gorsel: 'img/02-sikke-helenistik.jpg', kredi: 'Caner Cangül, 2023 · Kültür Envanteri (CC BY-NC-ND 4.0)' },

  { yil: 451, goster: 'MS 451',
    baslik: 'Kadıköy Konsili',
    metin: 'Hristiyan dünyasının dördüncü ekümenik konsili, İmparator Markianos\'un çağrısıyla Ekim 451\'de şehit Euphemia adına yapılmış kilisede toplandı. Beş yüzden fazla piskoposun katıldığı konsilde, Mesih\'in doğasına dair Kadıköy İnanç Tanımı kabul edildi.',
    gorsel: 'img/03-kadikoy-konsili.jpeg', kredi: 'Kaynak adı' },

  { yil: 1799, bitis: 1825, goster: '1799–1825',
    baslik: 'Selimiye Kışlası',
    metin: 'III. Selim, yeni kurduğu Nizam-ı Cedid ordusu için 1799\'da ahşap bir kışla yaptırdı. Kışla 1808 yangınında zarar gördü; II. Mahmud 1825\'te yeniden yaptırdı. Selimiye bugünkü taş yapısıyla İstanbul\'un en tanınmış kışlalarından biridir.',
    gorsel: 'img/04-selimiye-kislasi.png', kredi: 'E. Walker, W. Simpson\'ın çiziminden, litografi, 1855-56 · Wellcome Collection (Public Domain)' },

  { yil: 1844, bitis: 1846, goster: '1844–1846',
    baslik: 'Askeri hastane',
    metin: 'Abdülmecid döneminde Selimiye çevresinde askeri hastane inşa edilir. Bölge, askeri ve sağlık işlevleriyle kentin bu yakasının önemli bir kurumsal merkezi hâline gelir.',
    gorsel: 'img/05-askeri-hastane.jpg', kredi: 'James Robertson, 1854 · Kültür Envanteri' },

  { yil: 1854, bitis: 1856, goster: '1854–1856',
    baslik: 'Kırım Savaşı',
    metin: 'Savaş yıllarında Selimiye Kışlası İngiliz askerlerine hastane olarak ayrıldı; Florence Nightingale yaralı ve hasta askerlerin bakımını burada yürüttü. Yaklaşık 6000 asker, çoğu kolera salgınından, yaşamını yitirdi ve kışlanın yanındaki alana gömüldü.',
    gorsel: 'img/06-kirim-savasi.jpg', kredi: 'Kaynak adı' },

  { yil: 1857,
    baslik: 'Kraliçe Victoria\'nın anıtı',
    metin: 'Kraliçe Victoria\'nın yaptırdığı anıt, savaşta ölen İngiliz askerlerini anmak için mezarlığa dikilir. Kırım şehitlerinin gömüldüğü bu alan, sonraki yıllarda Haydarpaşa Mezarlığı olarak bilinir.',
    gorsel: 'img/07-victoria-aniti.png', kredi: 'Kaynak adı' },

  { yil: 1871,
    baslik: 'Haydarpaşa–İzmit demiryolunun yapımı başlar',
    metin: 'Sultan Abdülaziz\'in emriyle Haydarpaşa\'dan İzmit\'e uzanan demiryolunun yapımına başlanır. Hat, Osmanlı topraklarında devlet olanaklarıyla yapılan ilk demiryolu olarak kabul edilir. 1888\'de Anadolu Osmanlı Demiryolları Şirketi (CFOA) hattı devralır ve hat sonradan Anadolu demiryolu ağının başlangıcı olur.',
    gorsel: 'img/08-demiryolu-yapimi.jpg', kredi: 'Kaynak adı' },

  { yil: 1872, ay: 3, gun: 11,
    baslik: 'İlk gar binasının temeli atılır',
    metin: '11 Mart\'ta ilk gar binasının temeli atılır. İki katlı merkez bina ile tek katlı yan kanatlardan oluşan bu yapının yanında memur ve işçi lojmanları da yapılır. Bugün ayakta olan gar binası bu ilk yapının yerine, 1900\'lerde inşa edilecektir.',
    gorsel: '', kredi: '' },

  { yil: 1872, ay: 9, gun: 22,
    baslik: 'Haydarpaşa–Pendik hattı işletmeye açılır',
    metin: '22 Eylül 1872\'de Haydarpaşa–Pendik hattı işletmeye açılır ve Haydarpaşa\'da tren seferleri başlar. Hattın İzmit\'e kadar olan bölümü ise 3 Mayıs 1873\'te ulaşıma açılır.',
    gorsel: '', kredi: '' },

  { yil: 1898, ay: 10,
    baslik: 'Liman ve telgraf hattı imtiyazı Almanlara verilir',
    metin: 'Kayzer II. Wilhelm\'in ikinci ziyareti sırasında Haydarpaşa limanı ve telgraf hattı imtiyazları Almanlara verilir. Bu adım, bölgeyi Anadolu ve Bağdat demiryolu projeleriyle bağlantılı bir liman ve ulaşım merkezine dönüştürür.',
    gorsel: '', kredi: '' },

  { yil: 1899,
    baslik: 'Haydarpaşa Limanı ve Bağdat Demiryolu',
    metin: 'Haydarpaşa, Anadolu\'yu Bağdat\'a bağlamayı hedefleyen demiryolunun İstanbul\'daki başlangıç noktası olarak anılmaya başlar. Liman ile gar, aynı hattın denizle ve karayla buluştuğu iki ucu olarak planlanır.',
    gorsel: '', kredi: '' },

  { yil: 1900, ay: 9,
    baslik: 'Liman şirketi kurulur',
    metin: 'Liman inşaatı için Société du Port de Haidar Pacha kurulur. Şirket, Haydarpaşa\'nın yük ve yolcu trafiğini karşılayacak liman tesislerinin yapımını ve işletmesini üstlenir.',
    gorsel: '', kredi: '' },

  { yil: 1903, ay: 11, gun: 6,
    baslik: 'Mekteb-i Tıbbiye-i Şahane hizmete girer',
    metin: 'Sultan II. Abdülhamid döneminde Haydarpaşa\'da yaptırılan tıp okulu, 6 Kasım 1903\'te törenle hizmete girer. Yapı bugün Marmara Üniversitesi Haydarpaşa Külliyesi olarak bilinir.',
    gorsel: '', kredi: '' },

  { yil: 1906, bitis: 1908, goster: '1906–1908',
    baslik: 'Gar inşaatı ve açılış',
    metin: 'Bugünkü gar binasının temeli 30 Mayıs 1906\'da atılır. Alman mimarlar Otto Ritter ve Helmuth Cuno\'nun tasarladığı yapıyı Philipp Holzmann firması inşa eder. Gar 19 Ağustos 1908\'de hizmete açılır ve İstanbul–Bağdat demiryolunun başlangıç noktası olur.',
    gorsel: '', kredi: '' },

  { yil: 1909, ay: 10, gun: 22,
    baslik: 'Yangın sonrası garın tamamı açılır',
    metin: 'Gar, açılışından kısa süre sonra 1909\'da yangın geçirir. Onarımın ardından binanın tamamı 22 Ekim 1909\'da yeniden hizmete açılır.',
    gorsel: '', kredi: '' },

  { yil: 1915,
    baslik: 'Vapur iskelesi',
    metin: 'Vapur iskelesi Mimar Vedat Tek tarafından yapılır. Kütahya çinileriyle süslenen yapı, vapurdan inen yolcuları doğrudan gara bağlayan bir karşılama noktasıdır.',
    gorsel: '', kredi: '' },

  { yil: 1917,
    baslik: 'Cephanelik patlaması',
    metin: 'Birinci Dünya Savaşı sırasında yaşanan cephanelik patlaması sonucu gar ağır hasar görür.',
    gorsel: '', kredi: '' },

  { yil: 1918,
    baslik: 'İngiliz uçaklarının bombardımanı',
    metin: 'Birinci Dünya Savaşı\'nın son yılında İngiliz uçakları garın çatısını bombalar.',
    gorsel: '', kredi: '' },

  { yil: 1931, bitis: 1932, goster: '1931–1932',
    baslik: 'Gar yenilenir',
    metin: 'Çatısı kalan gar, 1931–1932 yıllarında eski haline yakın biçimde yenilenir.',
    gorsel: '', kredi: '' },

  { yil: 1969,
    baslik: 'Haydarpaşa–Gebze hattı elektrikleştirilir',
    metin: 'Haydarpaşa–Gebze hattı elektrikleştirilir. Hat, banliyö işletmeciliğinin gelişmesinde önemli bir adım olur.',
    gorsel: '', kredi: '' },

  { yil: 1979,
    baslik: 'Independenta tanker patlaması',
    metin: '15 Kasım 1979\'da Boğaz\'da yaşanan Independenta tankerinin patlaması sonucu garın vitrayları zarar görür.',
    gorsel: '', kredi: '' },

  { yil: 1997, ay: 8, gun: 21,
    baslik: 'Gar kültür varlığı olarak tescil edilir',
    metin: 'Gar binası 21 Ağustos 1997\'de I. Grup korunması gerekli kültür varlığı olarak tescil edilir. Bu karar, yapının hukuken koruma altına alındığı en önemli adımdır.',
    gorsel: '', kredi: '' },

  { yil: 2004,
    baslik: '"Haydarpaşa Manhattan Olacak" haberleri',
    metin: 'Gar ve liman bölgesinin yeniden geliştirilmesine dair haberler kamuoyunda büyük tartışma yaratır. Tartışma, bir yıl sonra Haydarpaşa Dayanışması\'nın kurulmasına giden sürecin başlangıcı olarak okunur.',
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

    // Alt şerit: ekranın ~%30'u (en az 210 px)
    timenav_height_percentage: 30,
    timenav_height_min: 210,

    // Zaman ölçeği
    zoom_sequence: [6, 8, 11, 15, 20, 30, 45, 70],
    initial_zoom: 3,

    // Olay kutuları
    marker_width_min: 150,
    marker_height_min: 30,
    marker_padding: 6
  });
}
