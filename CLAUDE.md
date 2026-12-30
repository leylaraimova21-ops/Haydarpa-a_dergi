# Haydarpaşa ve Çevresi (Yaşayan Miras)

KIRMIZI AKS grubunun (Kocaeli Üniversitesi, Tarihi Çevre Koruma ve Restorasyon Tasarımı) dergi sitesi.
Düz HTML, CSS ve JavaScript; derleme adımı yok. Site dili Türkçe.

## Çalışma biçimi
- Site sahibi kod yazmıyor: sade anlat, teknik terimleri açıkla. Türkçe ya da Rusça yazabilir; yazdığı dilde yanıt ver.
- Değişikliği önce tarayıcıda (bilgisayar ve telefon genişliği) kontrol et, ekran görüntüsünü göster.
- `main` dalına ancak site sahibi onaylayınca gönder.
- Site sahibi GitHub'dan doğrudan dosya yüklüyor: işe başlamadan önce `main`'in son halini çek.

## Yapı
- `js/menu.js`: bütün menüler ve kartlar buradan oluşur. Yeni sayfa eklenince ya da adı değişince burayı güncelle.
- `js/kronoloji.js`: zaman çizelgesindeki olaylar. Sayfalardaki tarihlerle tutarlı olmalı.
- `css/style.css`: genel stiller. `css/menu.css`: menü ve alt sayfalar (fotoğraf sütunu, olay listesi).
- `kaynakca.html`: genel kaynakça ve PDF kitaplığı.

## Alt sayfa düzeni
Örnek: `restorasyon.html`, `liman-ve-demiryolu.html`.
- Üstte yol bağlantısı (`.yol`), `h1.sayfa-baslik`, giriş (`.sayfa-giris`).
- Sonra "Kronolojiden" (`ul.olay-liste`), "Ayrıntılı anlatım" (`h3` alt başlıklar), "Kaynakça" (`ul.kaynak-liste`).
- Kaynaklar çelişiyorsa sona "Tarihlere dair not" eklenir.
- Fotoğraflar solda: `.kapsayici.fotolu` içinde `aside.foto-sutun`.

## Görseller
- `img/` klasöründe, `sayfa-adi-1.jpg` biçiminde: küçük harf, boşluk ve Türkçe karakter yok.
- Alt yazıda kaynak belirtilir. Görselleri kırpma ya da değiştirme (bazıları CC BY-NC-ND).

## Metinler
- Site sahibinin metnini koru; eklenen bilgiyi kaynağa dayandır.
- Doğrulanamayan bilgiyi ekleme, site sahibine bildir.

## Yapılacaklar (27 Aralık 2026; bitenleri sil)
- Boş sayfa: `yanginlar.html` (menüde yok).
  Bölümlerin liste sayfaları (`katmanlasma.html`, `islev-sorunu.html`, `katilimcilar.html`): kartlar `<div data-grup="Bölüm adı"></div>` ile oluşur.
- Netlify ücretsiz plan: ayda 300 kredi, her yayın 15 kredi. Kredi biterse site kapanır; düzeltmeleri biriktirip tek seferde yayınla.
- `haydarpasa-dayanismasi.html`: metin site sahibinin PDF'inden + araştırmadan. Hrant Dink Ödülü (2018) cümlesi doğrulanamadığı için konmadı.
- Görüşmeler (sıra: Tugay Kartal, Ezgi Cemre Er, Ayça Yüksel): her sayfada önce kısa özet, sonra soru-cevap. Üç metin de hazır. Tugay Kartal ve Ayça Yüksel uzun metinlerin yayınını onayladı (30 Aralık 2026); metin değişirse yeniden onay gerekir; Ayça Yüksel kesintisiz metni de onayladı; görüşme videolarının (YouTube, ana sayfa) yayınına da izin var (site sahibi bildirdi).
  Ezgi Cemre Er sayfadaki metni onayladı (site sahibi bildirdi); metin değişirse yeniden onayı gerekir. Video ve ses hiç yayınlanmaz; "aramızda" dedikleri kullanılmaz.
- `sanat.html`: yalnızca sanatla ilgili görsel ve metin olsun; `sanat-10..12.jpg` film kareleri (site sahibi gönderdi), nereden alındığı eksik; `sanat-9.jpg` (afiş) küçük, büyüğü bulunursa değişsin; `sanat-2..8.jpg` Kent ve Demiryolu sitesinden alındı, kullanım izni sorulmadı; videodaki dans buluşmasının tarihi bilinmiyor; K24 yazısının yazarı eksik.
- `son-haberler.html`: haberler yeniden eskiye; hepsi açılıp okundu (30 Aralık 2026). Yeni haber en üste eklenir, "Son güncelleme" tarihi değiştirilir.
- "Metin buraya..." yazan sayfalar: `gorusme-sablon.html`, `savas-yillari.html`.
- `haydarpasa-gari.html`: `haydarpasa-gari-1.jpg` – `haydarpasa-gari-10.jpg` grubun Canva sunumundan (DAHXPPEfZVM); kaynaklar sunumdaki gibi, Manap (2019) tezi açılmadı. Metin Kösebay Erkan (2013), Bilgili (2016), Mimarlar Odası raporu ve sunumdan (30 Aralık 2026).
  Sunumdan alınmayanlar: peron ve hat sayıları, Linneman vitrayları, deprem için delikli taş (doğrulanmadı).
- `lojmanlar-islev.html`: metin ve haberler araştırmadan (30 Aralık 2026, hepsi açılıp okundu). 1 Nisan 2026'dan sonra lojmanlara ne olduğu ve mahkemenin son kararı bulunamadı. `lojmanlar.html` talimatı hâlâ "Mart 2026" diye veriyor (haberler: 23 Temmuz 2025).
- `yeldegirmeni.html`: metin site sahibinden, tarihler araştırmadan. Fotoğraf yok. Limanın başlangıcı burada 1900, `liman-ve-demiryolu.html`'de 1899: hangisinin kalacağı sorulacak.
- `restorasyon.html`: `restorasyon-1.jpg` – `restorasyon-9.jpg` grubun Canva sunumundan alındı; kaynaklar sunumdaki gibi, tezler açılıp bakılmadı. Kaynakçadaki bağlantılar
  açılıp kontrol edilmedi. Doğrulanmayanlar: vitraylarda O. Linneman adı, 23 Eylül 2026 günü, projenin 2014 tarihi.
- `vapur-iskelesi.html`: `vapur-iskelesi-1.jpg` – `vapur-iskelesi-4.jpg` eskiden yeniye sıralı; 2 ve 3 Aksan İnşaat'ın proje sayfasından (karşılaştırıldı); 1 ve 4'ün kaynağı bulunamadı (Wikimedia Commons ve SALT bakılamadı). 1. fotoğraf 1928 sonrası (vapurun adı Latin harfleriyle). Akademik kaynaklar eklendi (29 Aralık 2026); "Erişim tarihi" olanlar açılıp okundu,
  diğerleri kontrol edilmeli. Sakarya Üniversitesi'ndeki Vedat Tek çinileri çalışması (Başak Özerkan) okunamadı.
- Kaynağı bulunamayan fotoğraflara "Kaynağı bilinmiyor" yazıldı (30 Aralık 2026): `demiryolu-2,3`, `selimiye-kislasi-1,3`, `vapur-iskelesi-1,4`, `haber-cati-duman`, `haber-test-surusu-2`; `demiryolu-1` de kaynaksız. `selimiye-kislasi-2`: Francis Bedford (imza fotoğrafta, Royal Collection kaydıyla uyuşuyor; kayıttaki görsel açılamadı).
- `bizim-gorusumuz.html`: "Görüşmelerden sonra" bölümü üç görüşmeden yola çıkılarak yazıldı; alıntılar sayfalardaki metinle birebir aynı kalmalı.
- `bizim-gorusumuz.html` sonunda "Dergilerimiz": kapağa (`img/dergi-N.jpg`) tıklayınca FlipHTML5 dergisi yeni sekmede açılır.
