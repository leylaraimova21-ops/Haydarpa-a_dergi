// ============================================================
// MENÜ VERİSİ — sitedeki TÜM menüler, kartlar ve liste sayfaları
// buradan oluşur. Başlık/alt başlık eklemek için sadece bu dosyayı düzenleyin.
//
//  baslik   : üst başlık (menüde görünen)
//  sayfa    : bu başlığın liste sayfası (alt başlıkların kartlarla göründüğü sayfa)
//  aciklama : liste sayfasının giriş yazısı
//  alt      : alt başlıklar
//     ad    : menüde görünen ad
//     url   : sayfanın dosya adı (küçük harf, Türkçe karakter yok)
//     ozet  : kartlarda görünen kısa açıklama
// ============================================================
const MENU = [
  {
    baslik: 'Katmanlaşma',
    sayfa: 'katmanlasma.html',
    aciklama: 'Khalkedon\'dan bugüne, Haydarpaşa ve çevresinin üst üste binen tarihsel katmanları.',
    alt: [
      { ad: 'Khalkedon', url: 'khalkedon.html',
        ozet: 'MÖ 7. yüzyılda kurulan, bölgenin bilinen en eski yerleşimi.' },
      { ad: 'Kadıköy Konsili', url: 'kadikoy-konsili.html',
        ozet: 'MS 451\'de Sainte Euphemie Kilisesi\'nde toplanan konsil.' },
      { ad: 'Selimiye Kışlası', url: 'selimiye-kislasi.html',
        ozet: '1799\'da inşa edilen kışla ve sonradan yapılan askeri hastane.' },
      { ad: 'Kırım Savaşı Olayları', url: 'kirim-savasi.html',
        ozet: 'Savaş yıllarında hastane, mezarlık ve Kraliçe Victoria\'nın anıtı.' },
      { ad: 'Haydarpaşa–İzmit Demiryolu', url: 'demiryolu.html',
        ozet: '1871\'de başlayan yapım ve 1872\'de açılan ilk hat.' },
      { ad: 'Lojmanlar', url: 'lojmanlar.html',
        ozet: 'İlk gar binasıyla birlikte yapılan memur ve işçi lojmanları.' },
      { ad: 'Liman ve Bağdat Demiryolu', url: 'liman-ve-demiryolu.html',
        ozet: 'Limanın imtiyazı ve liman şirketinin kuruluşu.' },
      { ad: 'Mekteb-i Tıbbiye-i Şahane', url: 'mekteb-i-tibbiye.html',
        ozet: '1903\'te hizmete giren tıp okulu.' },
      { ad: 'Haydarpaşa Garı', url: 'haydarpasa-gari.html',
        ozet: '1908\'de açılan gar binası, 1909 yangını ve tescil.' },
      { ad: 'Vapur İskelesi', url: 'vapur-iskelesi.html',
        ozet: '1915\'te Vedat Tek tarafından yapılan iskele.' },
      { ad: 'Yeldeğirmeni Mahallesi', url: 'yeldegirmeni.html',
        ozet: 'Garın yanı başındaki mahalle.' }
    ]
  },
  {
    baslik: 'İşlev Sorunu',
    sayfa: 'islev-sorunu.html',
    aciklama: 'Garın işlevinin zaman içinde nasıl değiştiği ve tartışıldığı.',
    alt: [
      { ad: 'Manhattan Projesi', url: 'manhattan-projesi.html',
        ozet: '"Haydarpaşa Manhattan Olacak" haberleri ve proje tartışması.' },
      { ad: 'Restorasyon', url: 'restorasyon.html',
        ozet: '1909\'dan 2026\'ya garın onarım ve restorasyon tarihi.' },
      { ad: 'Lojmanlar', url: 'lojmanlar-islev.html',
        ozet: '2026\'da lojmanların boşaltılması ve lojmanların işlev sorunu.' },
      { ad: 'Son Haberler', url: 'son-haberler.html',
        ozet: 'Garın işlevi ve geleceği üzerine basına yansıyan son gelişmeler.' }
    ]
  },
  {
    baslik: 'Katılımcılık',
    sayfa: 'katilimcilar.html',
    aciklama: 'Haydarpaşa\'nın geleceğine dair süreçte yer alan kişi ve gruplar.',
    alt: [
      { ad: 'Demiryolcular', url: 'demiryolcular.html',
        ozet: 'Garda çalışmış ve demiryolu işlevinin sürmesini isteyenler.' },
      { ad: 'Haydarpaşa Dayanışması', url: 'haydarpasa-dayanismasi.html',
        ozet: '2005\'te kurulan Haydarpaşa Dayanışması.' },
      { ad: 'Sanat', url: 'sanat.html',
        ozet: 'Arşiv fotoğrafları, videolar ve Haydarpaşa\'dan esinlenen sanat çalışmaları.' },
      { ad: 'Görüşmeler', url: 'gorusmeler.html',
        ozet: 'Süreçte yer alan kişilerle yaptığımız görüşmeler.' }
    ]
  }
];

// Sağ üstteki tek başlık: açılır panel yok, doğrudan sayfasına gider.
const MENU_SAG = { ad: 'KIRMIZI AKS görüşü', url: 'bizim-gorusumuz.html' };

// ---- yardımcılar ----
function menuEl(tag, sinif, metin) {
  const e = document.createElement(tag);
  if (sinif) e.className = sinif;
  if (metin) e.textContent = metin;
  return e;
}

// ---- Açılır menü (kapaktaki ve alt sayfalardaki) ----
function menuYaz() {
  let yol = location.pathname.split('/').pop() || 'index.html';
  if (yol.indexOf('.') === -1) yol += '.html'; // Netlify adresin sonundaki .html'i kaldırabiliyor

  document.querySelectorAll('[data-menu]').forEach(function (nav) {
    const ul = menuEl('ul', 'mn');

    // ---- En soldaki "Ana sayfa" bağlantısı ----
    const anaLi = menuEl('li', 'mn-ana-oge');
    const anaA = menuEl('a', 'mn-ana', 'Ana sayfa');
    anaA.href = 'index.html';
    if (yol === 'index.html') {
      anaA.classList.add('aktif');
      anaA.setAttribute('aria-current', 'page');
    }
    anaLi.appendChild(anaA);
    ul.appendChild(anaLi);

    MENU.forEach(function (g, i) {
      const li = menuEl('li', 'mn-oge');
      const panelId = 'mn-panel-' + i + '-' + Math.random().toString(36).slice(2, 6);

      const btn = menuEl('button', 'mn-baslik');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', panelId);
      btn.appendChild(document.createTextNode(g.baslik + ' '));
      btn.appendChild(menuEl('span', 'mn-ok', '▾'));

      const panel = menuEl('ul', 'mn-alt');
      panel.id = panelId;

      let buGrup = (yol === g.sayfa);
      g.alt.forEach(function (a) {
        const ali = document.createElement('li');
        const al = menuEl('a', '', a.ad);
        al.href = a.url;
        if (yol === a.url || (a.url === 'gorusmeler.html' && yol.indexOf('gorusme-') === 0)) { al.setAttribute('aria-current', 'page'); buGrup = true; }
        ali.appendChild(al);
        panel.appendChild(ali);
      });

      if (buGrup) btn.classList.add('aktif');

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const acik = li.classList.contains('acik');
        menuKapat();
        if (!acik) {
          li.classList.add('acik');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      li.appendChild(btn);
      li.appendChild(panel);
      ul.appendChild(li);
    });

    // ---- Sağ üstteki "KIRMIZI AKS görüşü" bağlantısı ----
    const sagLi = menuEl('li', 'mn-sag');
    const sagA = menuEl('a', 'mn-link', MENU_SAG.ad);
    sagA.href = MENU_SAG.url;
    if (yol === MENU_SAG.url) {
      sagA.classList.add('aktif');
      sagA.setAttribute('aria-current', 'page');
    }
    sagLi.appendChild(sagA);
    ul.appendChild(sagLi);

    nav.appendChild(ul);
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mn')) menuKapat();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menuKapat();
  });
}

function menuKapat() {
  document.querySelectorAll('.mn-oge.acik').forEach(function (li) {
    li.classList.remove('acik');
    const b = li.querySelector('.mn-baslik');
    if (b) b.setAttribute('aria-expanded', 'false');
  });
}

// ---- Ana sayfadaki üç başlık kartı: <div data-bolumler></div> ----
function bolumKartlariYaz() {
  document.querySelectorAll('[data-bolumler]').forEach(function (kutu) {
    MENU.forEach(function (g) {
      const kart = menuEl('div', 'grup-kart');
      const h = document.createElement('h2');
      const hl = menuEl('a', '', g.baslik);
      hl.href = g.sayfa;
      h.appendChild(hl);
      kart.appendChild(h);

      const ul = document.createElement('ul');
      g.alt.forEach(function (a) {
        const li = document.createElement('li');
        const l = menuEl('a', '', a.ad);
        l.href = a.url;
        li.appendChild(l);
        ul.appendChild(li);
      });
      kart.appendChild(ul);
      kutu.appendChild(kart);
    });
  });
}

// ---- Liste sayfalarındaki alt başlık kartları: <div data-grup="Katmanlaşma"></div> ----
function grupKartlariYaz() {
  document.querySelectorAll('[data-grup]').forEach(function (kutu) {
    const g = MENU.find(function (x) { return x.baslik === kutu.getAttribute('data-grup'); });
    if (!g) return;
    g.alt.forEach(function (a) {
      const k = menuEl('a', 'kart');
      k.href = a.url;
      k.appendChild(menuEl('h2', '', a.ad));
      k.appendChild(menuEl('p', '', a.ozet || ''));
      kutu.appendChild(k);
    });
  });
}

// ---- Logo: "Yaşayan Miras" üstte, "Haydarpaşa ve Çevresi" altta ----
// Kapaktaki (a.logo) ve alt sayfalardaki (.ust-bar a.baslik) logoyu değiştirir.
function logoYaz() {
  document.querySelectorAll('a.logo, .ust-bar a.baslik').forEach(function (a) {
    a.textContent = '';
    a.classList.add('lg-iki');
    a.appendChild(menuEl('span', 'lg-ust', 'Yaşayan Miras'));
    a.appendChild(menuEl('span', 'lg-alt', 'Haydarpaşa ve Çevresi'));
  });
}

function menuBaslat() {
  logoYaz();
  menuYaz();
  bolumKartlariYaz();
  grupKartlariYaz();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', menuBaslat);
} else {
  menuBaslat();
}
