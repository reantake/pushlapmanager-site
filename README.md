# pushlapmanager.com

PushLap Manager'ın tanıtım sitesi: sade HTML ve CSS, derleme adımı yok. GitHub Pages'te `main` dalının kökünden
yayınlanır; `CNAME` özel alan adını, `.nojekyll` dosyaların olduğu gibi sunulmasını sağlar. Kökteki her dosya
(`app-ads.txt` gibi) `https://pushlapmanager.com/<dosya>` adresinden sunulur.

| Sayfa | Türkçe | English |
| --- | --- | --- |
| Ana sayfa | `/` | `/en/` |
| Gizlilik | `/gizlilik/` | `/en/privacy/` |
| Koşullar | `/kosullar/` | `/en/terms/` |
| Web demosu (yalnız `demo` dalında) | `/oyna/` | `/en/play/` |

Çerez, analitik ya da izleme kodu yoktur. Yazı tipleri Barlow ve Barlow Condensed (SIL Open Font License 1.1,
`assets/fonts/OFL-Barlow.txt`), sitenin içinde sunulur. Gizlilik politikasında "Reklamlar ve
uygulama içi satın almalar" bölümü 22 Aralık 2026'da açıldı (AdMob, UMP, Play Faturalandırma); oyundaki bir kütüphane,
izin ya da oyunun reklam kartı değişirse iki dilde de güncellenir, "Son güncelleme" tarihi de değişir.

## Web demosu

Oyunun bir sezonluk tarayıcı sürümü. Yayın gününe kadar yalnız `demo` dalında durur; `main` ve canlı site değişmez.

- `oyna/index.html`, `en/play/index.html`: oyunun çevresindeki sayfa (`assets/oyna.css`, `assets/oyna.js`).
- `oyna/oyun/`: derlenmiş oyun. Elle değiştirilmez; oyun deposunda `npm run demo:site` yeniden üretir.
- `assets/ayar.js`: tek ayar, oyunun Google Play adresi. Boşken bütün düğmeler “Yakında Google Play'de” yazar, QR kod çıkmaz.

Mac'te denemek: oyun deposunda `npm run demo:site -- serve`, sonra `http://localhost:5180/oyna/` ve `http://localhost:5180/en/play/`.

### Yayın günü

1. Oyun Google Play'de herkese açık olsun; mağaza sayfası telefonda açılıyor mu bak.
2. Oyun deposu yayındaki sürümdeyken `npm run demo:site` çalıştır. Demo, Play'deki sürümden yeni olmamalı: eski uygulama yeni
   sürümün kaydını açmaz.
3. `assets/ayar.js` içindeki `play` adresini doldur (örnek dosyada yazar).
4. `gizlilik/index.html` ve `en/privacy/index.html`: “Son güncelleme” / “Last updated” tarihini o güne çek.
5. `npm run demo:site -- serve` ile bak: düğmeler Google Play'i açıyor, sezon sonunda QR kod çıkıyor, telefonla okununca mağaza açılıyor.
6. `demo` dalına commit et, sonra yayınla: `git checkout main`, `git merge demo`, `git push`.
7. Birkaç dakika sonra canlı sayfalara bak: `/`, `/en/`, `/oyna/`, `/en/play/`, `/gizlilik/`, `/en/privacy/`. Demoda bir yarış
   başlat; bir telefondan da gir (önce Google Play düğmesi çıkmalı).
8. İlk günlerde trafiğe dikkat: GitHub Pages'in sınırı ayda yaklaşık 100 GB'dir, ilk giriş yaklaşık 1,2 MB indirir.

Geri almak: `main` dalında birleştirme commit'ini `git revert -m 1 <commit>` ile geri al ve gönder.

## app-ads.txt

Yayında: `https://pushlapmanager.com/app-ads.txt`. Tek satırdır, AdMob yayıncı kimliğini taşır (AdMob › Uygulamalar ›
app-ads.txt). Yayıncı kimliği değişirse ya da başka bir reklam ağı eklenirse satırlar güncellenir.
