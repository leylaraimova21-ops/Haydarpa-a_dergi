// ============================================================
// HARİTA NOKTALARI — haritadaki tüm yerler buradan gelir.
//  ad     : haritada ve listede görünen ad
//  enlem  : kuzey-güney koordinatı (örn. 41.0003)
//  boylam : doğu-batı koordinatı   (örn. 29.0186)
//  ozet   : tıklayınca açılan kutudaki kısa açıklama
//  url    : ilgili sayfanın dosya adı (boş bırakılabilir)
//  tahmini: true ise kutuda "konum yaklaşıktır" notu görünür
//  renk   : (isteğe bağlı) işaretin rengi, örn. '#1f6feb'. Yazılmazsa aşağıdaki PIN_RENGI kullanılır.
//
// Koordinatları düzeltmek için: harita.html?duzenle adresini açın,
// işaretleri sürükleyin, alttaki kutuda çıkan yeni koordinatları buraya yazın.
// ============================================================
// Tüm işaretlerin ortak rengi. Değiştirmek için sadece bu satırı düzenleyin.
const PIN_RENGI = '#c8501e';

// İşaretin HTML'i: kesin konum dolu daire, yaklaşık konum içi beyaz daire olur.
function pinHtml(y) {
  const r = y.renk || PIN_RENGI;
  return y.tahmini
    ? '<div class="pin tahmini" style="border-color:' + r + '"></div>'
    : '<div class="pin" style="background:' + r + '"></div>';
}

const YERLER = [
  { ad: 'Khalkedon', enlem: 41.0010, boylam: 29.0235, url: 'khalkedon.html', tahmini: true,
    ozet: 'MÖ 7. yüzyılda kurulan, bölgenin bilinen en eski yerleşimi.' },
  { ad: 'Aziz Euphemia Kilisesi (Kadıköy)', enlem: 40.9899, boylam: 29.0236, url: 'kadikoy-konsili.html', tahmini: true,
    ozet: 'Kadıköy çarşısındaki bugünkü Ayia Euphemia Kilisesi. 451 konsilinin toplandığı kilise ile aynı yapı değildir.' },
  { ad: 'Konsil kilisesi için önerilen alan', enlem: 40.9965, boylam: 29.0290, url: 'kadikoy-konsili.html', tahmini: true,
    ozet: 'Kadıköy Konsili\'nin toplandığı Euphemia kilisesinin yeri kesin bilinmiyor. Yeldeğirmeni sırtları ve Duatepe Sokağı çevresi önerilen yerlerden biri.' },
  { ad: 'Selimiye Kışlası', enlem: 41.0093, boylam: 29.0150, url: 'selimiye-kislasi.html', tahmini: true,
    ozet: 'Osmanlı\'nın yeni ordusu için yapılan büyük kışla; Kırım Savaşı\'nda hastane olarak kullanıldı.' },
  { ad: 'Haydarpaşa Kırım Savaşı Mezarlığı', enlem: 41.0005, boylam: 29.0258, url: 'kirim-savasi.html', tahmini: true,
    ozet: 'Kırım Savaşı\'nda ölen askerlerin gömüldüğü mezarlık alanı.' },
  { ad: 'Lojmanlar', enlem: 41.0012, boylam: 29.0212, url: 'lojmanlar.html', tahmini: true,
    ozet: 'Demiryolu çalışanlarının yaşadığı memur ve işçi lojmanları.' },
  { ad: 'Haydarpaşa Limanı', enlem: 40.9985, boylam: 29.0160, url: 'liman-ve-demiryolu.html', tahmini: true,
    ozet: 'Bağdat Demiryolu\'nun denizle buluştuğu liman.' },
  { ad: 'Mekteb-i Tıbbiye-i Şahane', enlem: 41.0023, boylam: 29.0205, url: 'mekteb-i-tibbiye.html', tahmini: true,
    ozet: '1903\'te hizmete giren tıp okulu.' },
  { ad: 'Haydarpaşa Garı', enlem: 41.0003, boylam: 29.0186, url: 'haydarpasa-gari.html', tahmini: false,
    ozet: '1908\'de açılan gar binası; ilk gar 1872\'de aynı yerde yapılmıştı.' },
  { ad: 'Vapur İskelesi', enlem: 41.0008, boylam: 29.0172, url: 'vapur-iskelesi.html', tahmini: true,
    ozet: 'Garın denizle bağlantısını sağlayan iskele.' }
];
