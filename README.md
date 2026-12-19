# Zuno Pixel Art

Tarayıcıda çalışan, mobil uyumlu piksel çizim ve sprite stüdyosu.

## Özellikler
- 8–256 px arası özel tuval ve hazır boyutlar
- Kalem, silgi, boya kovası, damlalık, çizgi, dikdörtgen ve elips
- Renk seçici ve Retro, Pastel, Game Boy, Monokrom, Neon paletleri
- Katman ekleme, çoğaltma, silme, görünürlük ve opaklık
- Animasyon kareleri, kare çoğaltma, FPS ayarı ve oynatma
- Geri al / yinele, simetri, piksel ızgarası, görsel içe aktarma
- PNG, SVG vektör piksel ve sprite sheet dışa aktarma
- Düzenlenebilir .zpx proje dosyası ve otomatik yerel kayıt
- PWA manifesti ve önbellek tabanlı çevrimdışı uygulama kabuğu

## GitHub Pages ile yayınlama
1. Repository Settings bölümünü aç.
2. Pages sekmesine gir.
3. Source olarak Deploy from a branch seç.
4. Branch listesinden gh-pages, klasör olarak /(root) seç ve Save'e bas.
5. Bu ayar bir kez yapıldıktan sonra main dalına her push otomatik olarak gh-pages dalını günceller ve site yayınlanır.

## Yerelde çalıştırma
Kök klasörde `python -m http.server 8080` komutunu çalıştır ve `http://localhost:8080` adresini aç.

## Önemli notlar
- Çizimler tarayıcının localStorage alanında otomatik saklanır. Önemli çalışmalar için .zpx proje dosyasını ayrıca indir.
- Bu sürüm istemci tarafında çalışır; hesap/senkronizasyon sunucusu veya AI görsel üretimi henüz bağlı değildir.
- Animasyon oynatımı ve sprite sheet dışa aktarma vardır. Doğrudan GIF dışa aktarma sonraki sürüm için planlanmıştır.
