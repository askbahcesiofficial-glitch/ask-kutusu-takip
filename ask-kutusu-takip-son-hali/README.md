# Aşk Kutusu Kargo Takip Sitesi

Bu klasör Aşk Kutusu için hazırlanan son kargo takip sitesidir. Site statik çalışır; Vercel ve GitHub'a doğrudan yüklenebilir.

## Son durum

- Ana giriş ekranında Aşk Kutusu logosu ve kargo takip kutusu vardır.
- Takip kodu girilmeden sonuç alanı gösterilmez.
- Yanlış kod girilirse form içinde "Sipariş kodu bulunamadı" mesajı çıkar.
- Geçerli kod girilirse takip sonucu açılır.
- Takip akışı 17 günlük süreçtir.
- Gün değişimi Türkiye saatine göre her gece 00:00'da yapılır.
- Tarihler Türkiye takvimine göre ilerler.
- Ürün rotası Çin, Dubai aktarma ve Türkiye gümrük/dağıtım sürecine göre ayarlanmıştır.
- Takip sonucu ekranında son eklenen net ibre görseli kullanılır.

## Dosyalar

- `index.html`: Sayfanın ana HTML yapısı.
- `styles.css`: Tüm tasarım, mobil uyum ve görünüm ayarları.
- `app.js`: Takip kodları, tarih hesabı, 17 günlük süreç ve form mantığı.
- `vercel.json`: Vercel yayınlama ayarı.
- `assets/`: Kargocu görseli, arka plan, ibre görseli ve diğer görseller.

## Takip kod sistemi

Kodlar 14 hanelidir ve `2153694` ile başlar.

Örnek:

```text
2153694260626
```

Kod yapısı:

```text
2153694 + GÜN + AY + YIL
```

Örnek:

```text
2153694 26 06 26
```

Yani:

```text
2153694260626 = 26 Haziran 2026 başlangıçlı takip kodu
```

Kullanılan kod listesi ayrıca masaüstündeki `kargo takip/kargo-takip-kodlari.txt` dosyasında yer alır.

## Shopify link formatı

Shopify sipariş e-postasında veya sipariş durumu sayfasında takip linki şu formatla kullanılabilir:

```text
https://DOMAININIZ.com/?order=TAKIP_KODU
```

Örnek:

```text
https://DOMAININIZ.com/?order=2153694260626
```

## Yerel test

Bu klasör içinde basit bir sunucu açılabilir:

```bash
python3 -m http.server 8080
```

Sonra şu adres açılır:

```text
http://127.0.0.1:8080/
```

## Vercel yayınlama

1. Bu klasörü GitHub reposuna yükle.
2. Vercel'de `New Project` seç.
3. GitHub reposunu bağla.
4. Framework preset olarak `Other` bırak.
5. Build command ve output directory boş kalabilir.
6. Deploy bittikten sonra domaini Vercel `Domains` bölümünden bağla.
