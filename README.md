# pushlapmanager.com

PushLap Manager'ın tanıtım sitesi: sade HTML ve CSS, derleme adımı yok. GitHub Pages'te `main` dalının kökünden
yayınlanır; `CNAME` özel alan adını, `.nojekyll` dosyaların olduğu gibi sunulmasını sağlar. Kökteki her dosya
(ileride `app-ads.txt` gibi) `https://pushlapmanager.com/<dosya>` adresinden sunulur.

| Sayfa | Türkçe | English |
| --- | --- | --- |
| Ana sayfa | `/` | `/en/` |
| Gizlilik | `/gizlilik/` | `/en/privacy/` |
| Koşullar | `/kosullar/` | `/en/terms/` |

Çerez, analitik ya da izleme kodu yoktur. Yazı tipleri Barlow ve Barlow Condensed (SIL Open Font License 1.1,
`assets/fonts/OFL-Barlow.txt`), sitenin içinde sunulur. Gizlilik politikasında "Reklamlar ve
uygulama içi satın almalar" bölümü 22 Aralık 2026'da açıldı (AdMob, UMP, Play Faturalandırma); oyundaki bir kütüphane,
izin ya da oyunun reklam kartı değişirse iki dilde de güncellenir, "Son güncelleme" tarihi de değişir.

## app-ads.txt (henüz yok)

AdMob yayıncı kimliği (`pub-…`) belli olunca kökte `app-ads.txt` adıyla tek satırlık bir dosya açılır; satırı AdMob verir
(AdMob › Uygulamalar › app-ads.txt). Adresi `https://pushlapmanager.com/app-ads.txt` olur. Kimlik gelmeden dosya
eklenmez.
