# MQTT sözleşmesi (JSON)
| Konu | Yayınlayan | Örnek |
|---|---|---|
| paragoz/tanima | PC | {"id":1,"deger":50,"guven":0.97,"zaman":1765876000} |
| paragoz/komut | PC, telefon | {"id":1,"islem":"ayir","deger":50} veya {"islem":"dur"} |
| paragoz/durum | PC, Arduino adına (retained) | {"id":1,"durum":"hazir"} (hazir, mesgul, bitti, hata, durdu) |

- deger: 5, 10, 20, 50, 100, 200
- Geçmişte yalnız "bitti" gelen id "ayrıldı" sayılır.
- "dur" sonrası kol, Arduino yeniden başlatılana kadar hareket etmez.
