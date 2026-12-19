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
- Zuno Pixel Engine ile metin komutlarından yerel, düzenlenebilir piksel tasarımları oluşturma (API veya model indirmesi yok)
- Görsel yapısı analizi: çözünürlük, renk sayısı, şeffaflık, yatay simetri, piksel doluluğu, sezgisel piksel-art olasılığı, kompozisyon tahmini, nesne alanı ve baskın renk paleti
- Yüklenen görselleri 8/16/32 renkli paletlerle piksel sanatına dönüştürme
- Çoklu nesne komutlarıyla sahne kompozisyonu, ortam ve stil ipuçları
- 7 çizim stili, genişletilmiş Türkçe/İngilizce nesne sözlüğü, olumsuz ifade kontrolü, sıfat/renk ipuçları ve dokuz sahne türüyle komut çözümleme
- Üretilen 16–64 px çizimleri doğrudan düzenlenebilir katman olarak içe aktarma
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
- Zuno Pixel Engine şu an cihaz içi, kural tabanlı bir çizim ve görüntü işleme motorudur; eğitilmiş üretken model veya nesne tanıma ağı değildir. Komutları nesne sözlüğü, eş anlamlılar, sıfatlar ve sahne ipuçlarıyla çözümler. Görsel analizindeki kompozisyon ve piksel-art olasılığı sezgiseldir; kesin nesne tanıma değildir. Görseli piksele dönüştürürken renk paleti uzaklık tabanlı başlangıç ve tekrarlı küme merkezleriyle iyileştirilir. Görsel analiz ve piksele dönüştürme tarayıcıda yapılır; görsel sunucuya yüklenmez.
- Animasyon oynatımı ve sprite sheet dışa aktarma vardır. Doğrudan GIF dışa aktarma sonraki sürüm için planlanmıştır.
