# KERTERİZ YACHTING

**Marmaris Merkezli Lüks Yatçılık, Denizcilik Hizmetleri ve Marine Market Web Sitesi**

**Kerteriz Yachting**, Marmaris merkezli bir yatçılık ve denizcilik firmasının kurumsal kimliğini, yat kiralama filosunu, teknik bakım ve danışmanlık hizmetlerini ve 6 kategoride 27 denizcilik ürününden oluşan online **Marine Market** deneyimini sunan saf **HTML, CSS ve JavaScript** tabanlı web projesidir.

---

## Projenin Amacı

Herhangi bir derleme (build), sunucu veya paket kurulumu gerektirmeden doğrudan tarayıcıda (`file://` üzerinden) açılabilen; uluslararası lüks yatçılık markalarının görsel standartlarını, tipografik dengesini ve responsive kullanıcı deneyimini yansıtan, eksiksiz çalışan bir web sitesi sunmaktır.

---

## Kullanılan Teknolojiler

Proje tamamen **sıfır bağımlılıkla** ve standart web teknolojileriyle geliştirilmiştir:

- **HTML5:** Semantik, erişilebilir ve çok sayfalı yapı (`index.html`, `market.html`, `urun.html`, `sepet.html`).
- **CSS3:** Merkezi tasarım değişkenleri (`css/tokens.css`), CSS Grid & Flexbox, masaüstü/tablet/mobil duyarlı (responsive) tasarım.
- **Saf JavaScript (Vanilla JS):** Modüler IIFE yapısı, URL parametreleri ile dinamik ürün detayı, canlı kategori filtreleme, arama, sıralama ve `localStorage` tabanlı kalıcı sepet yönetimi.

> **Not:** Bu proje hiçbir harici kütüphane, framework, derleme aracı veya arka uç sunucusuna bağımlı değildir.

---

## Klasör ve Dosya Yapısı

```text
kerteriz-yachting/
├── index.html          # Ana sayfa (Hero, Marka, Filo, Hizmetler, Market Önizleme, İletişim)
├── market.html         # Marine Market (6 kategori, 27 ürün, filtreleme, arama, sıralama)
├── urun.html           # Dinamik ürün detay sayfası (?slug=... parametresi ile)
├── sepet.html          # Sepet, sipariş özeti ve örnek sipariş/teklif onay akışı
├── README.md           # Proje dokümantasyonu
├── css/
│   ├── tokens.css      # Renk paleti, tipografi ve boşluk değişkenleri
│   ├── global.css      # Temel sıfırlama, butonlar ve tipografi yardımcıları
│   ├── layout.css      # Üst menü, mobil çekmece, TR/EN seçici, WhatsApp, Modal ve Footer
│   ├── home.css        # Ana sayfa bölüm stilleri
│   ├── market.css      # Market sayfası ve ürün kartı stilleri
│   ├── product.css     # Ürün detay sayfası stilleri
│   └── cart.css        # Sepet, sipariş özeti ve onay ekranı stilleri
├── js/
│   ├── config.js       # Merkezi marka, iletişim ve WhatsApp numarası ayarları
│   ├── data.js         # Yat filosu, hizmetler ve 6 kategoride 27 ürün kataloğu
│   ├── cart.js         # localStorage tabanlı sepet veri yönetimi
│   ├── common.js       # Tüm sayfalarda ortak Header, Footer, Teklif Al modalı ve Toast
│   ├── home.js         # Ana sayfa etkileşimleri ve iletişim formu
│   ├── market.js       # Market filtreleme, arama, sıralama ve sepete ekleme
│   ├── product.js      # Dinamik ürün detayı, adet seçimi ve ilgili ürünler
│   └── cart-page.js    # Sepet kontrolleri, doğrulamalı form ve örnek onay ekranı
└── img/                # Yerel yüksek çözünürlüklü yat, Marmaris ve ürün görselleri
```

---

## Projeyi Çalıştırma Yöntemi

Projeyi çalıştırmak için hiçbir kurulum, terminal komutu veya yerel sunucu gerekmez:

1. Proje klasörünü bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone https://github.com/silaaggul/kerteriz-yachting.git
   ```
2. Klasör içindeki **`index.html`** dosyasına **çift tıklayın**.
3. Site doğrudan varsayılan web tarayıcınızda (`file://`) açılır. Üst menüden **Market (`market.html`)**, herhangi bir ürün kartından **Ürün Detayı (`urun.html`)** ve sepet simgesinden **Sepet (`sepet.html`)** sayfalarına kesintisiz geçiş yapabilirsiniz.

---

## Marine Market Kategorileri ve Ürünler (27 Ürün)

| Kategori | Ürün Sayısı | Örnek Ürünler |
| :--- | :---: | :--- |
| **Emniyet** | 4 | Şişme can yeleği, Can simidi, Emniyet halatı, İlk yardım çantası |
| **Halat ve Bağlama** | 5 | Bağlama halatı, Usturmaça, Çapa, Zincir, Kilit |
| **Yelken Ekipmanları** | 4 | Makara, Vinç kolu, Yelken halatı, Yelken tamir bandı |
| **Bakım ve Temizlik** | 5 | Zehirli boya, Tik yağı, Tekne şampuanı, Tekne cilası, Paslanmaz çelik parlatıcı |
| **Elektronik ve Navigasyon** | 5 | El telsizi VHF, Pusula, Seyir feneri, Güneş paneli, Sintine pompası |
| **Güverte ve Yaşam** | 4 | Tekne ayakkabısı, Yelken eldiveni, Su geçirmez çanta, Güverte minderi |

---

## WhatsApp Numarası Nereden Değiştirilir?

Projedeki tüm sayfalarda yer alan WhatsApp iletişim bağlantıları tek bir merkezi yapılandırma dosyasından yönetilir.

1. **`js/config.js`** dosyasını açın.
2. `whatsappNumber` satırını bulun:
   ```js
   whatsappNumber: '905XXXXXXXXX',
   ```
3. Yer tutucu değeri, işletmenizin gerçek telefon numarasıyla ülke kodu dâhil olacak şekilde (**boşluksuz ve `+` işareti olmadan**, örneğin `'905321234567'`) değiştirin ve kaydedin.
4. Değişiklik anında `index.html`, `market.html`, `urun.html` ve `sepet.html` sayfalarındaki tüm WhatsApp bağlantılarında geçerli olur.

---

## Örnek İçerik ve Ödeme Bilgilendirmesi

Bu proje bir arayüz ve kullanıcı deneyimi tasarım çalışmasıdır. Sitedeki tüm ürün fiyatları, stok adetleri ve sipariş onay numaraları örnek verilerdir; gerçek ödeme veya kredi kartı işlemi yapılmaz.

---

## GitHub Deposu

- **Depo:** [https://github.com/silaaggul/kerteriz-yachting](https://github.com/silaaggul/kerteriz-yachting)
