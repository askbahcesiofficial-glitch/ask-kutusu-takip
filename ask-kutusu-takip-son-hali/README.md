# Aşk Kutusu Kargo Takip Sitesi

Bu klasör Aşk Kutusu için hazırlanan son kargo takip sitesidir. Site statik çalışır; Vercel ve GitHub'a doğrudan yüklenebilir.

## Son durum

- Ana giriş ekranında kargo takip kutusu vardır; Aşk Kutusu logosu gösterilmez.
- Takip kodu girilmeden sonuç alanı gösterilmez.
- Yanlış kod girilirse form içinde "Sipariş kodu bulunamadı" mesajı çıkar.
- Geçerli kod girilirse takip sonucu açılır.
- Takip akışı 27 günlük süreçtir.
- Gün değişimi Türkiye saatine göre her gece 00:00'da yapılır.
- Tarihler Türkiye takvimine göre ilerler.
- Ürün rotası Çin, Dubai aktarma ve Türkiye gümrük/dağıtım sürecine göre ayarlanmıştır.
- Kodlar 1 Ağustos 2026 - 31 Ağustos 2026 tarihleri arasındadır.

## Dosyalar

- `index.html`: Sayfanın ana HTML yapısı.
- `styles.css`: Tüm tasarım, mobil uyum ve görünüm ayarları.
- `app.js`: Takip kodları, tarih hesabı, 27 günlük süreç ve form mantığı.
- `vercel.json`: Vercel yayınlama ayarı.
- `assets/`: Kargocu görseli, arka plan, ibre görseli ve diğer görseller.

## Takip kod sistemi

Kodlar 14 hanelidir ve `2153694` ile başlar.

Örnek:

```text
2153694010826
```

Kod yapısı:

```text
2153694 + GÜN + AY + YIL
```

Yani:

```text
2153694010826 = 1 Ağustos 2026 başlangıçlı takip kodu
```

## Shopify link formatı

Shopify sipariş e-postasında veya sipariş durumu sayfasında takip linki şu formatla kullanılabilir:

```text
https://DOMAININIZ.com/?order=TAKIP_KODU
```

Örnek:

```text
https://DOMAININIZ.com/?order=2153694010826
```
