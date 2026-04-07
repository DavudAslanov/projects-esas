# 🌹 Beloved Website — Proje Klasörü

## 📁 Dosya Yapısı

```
beloved-website/
│
├── index.html          ← Ana sayfa (buraya çift tıkla, çalışır!)
│
├── css/
│   └── style.css       ← Tüm stiller, renkler, animasyonlar
│
├── js/
│   ├── data.js         ← ⭐ FOTOĞRAFLARINI ve metinleri buraya ekle!
│   ├── hearts.js       ← Uçan kalpler animasyonu
│   ├── slider.js       ← Galeri ve sinematik slider
│   ├── instagram.js    ← Instagram feed oluşturucu
│   └── main.js         ← Ana kontrol merkezi
│
└── images/             ← Kendi fotoğraflarını buraya koy!
    (boş — kendi foto  ğraflarını ekleyeceksin)
```

---

## 🚀 Nasıl Çalıştırırsın?

1. `index.html` dosyasına **çift tıkla** → Tarayıcıda açılır ✅
2. İnternet bağlantısı olmalı (Google Fonts için)

---

## 📸 Kendi Fotoğraflarını Eklemek

1. Fotoğraflarını `images/` klasörüne koy  
   Örnek: `images/foto1.jpg`, `images/foto2.jpg`

2. `js/data.js` dosyasını aç ve her satırı düzenle:

```javascript
// ÖNCE (örnek fotoğraflar):
{ url: 'https://picsum.photos/seed/bloom1/800/800', caption: 'Pure magic ✨' },

// SONRA (kendi fotoğrafın):
{ url: 'images/foto1.jpg', caption: 'Benim güzelim 🌹' },
```

3. Kaydet ve `index.html`'i tarayıcıda yenile — bitti! ✅

---

## 🎨 Renkleri Değiştirmek

`css/style.css` dosyasını aç, en üstte:

```css
:root {
  --pink: #ff6b8a;   /* Açık pembe */
  --rose: #e91e63;   /* Koyu gül rengi */
  --deep: #880e4f;   /* Çok koyu pembe */
  --gold: #ffd700;   /* Altın */
}
```

Bu değerleri istediğin renk kodlarıyla değiştir.

---

## ✏️ Mesajları Değiştirmek

| Ne değiştirmek istiyorsun? | Nerede? |
|---|---|
| Açılış mesajı | `index.html` → `<h1 class="landing-title">` |
| Fotoğraf altyazıları | `js/data.js` → `caption` alanları |
| Sinematik slayt sözleri | `js/data.js` → `QUOTES` dizisi |
| Aşk mektubu | `index.html` → `<div class="letter-body">` |
| Instagram kullanıcı adı | `js/data.js` → `INSTA_USERNAME` |
| Final mesajı | `index.html` → `<p class="final-text">` |

---

Made with ❤️ — Just for her.
