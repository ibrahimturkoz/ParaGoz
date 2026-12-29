# Durum
Sıradaki: F06

- [x] F00 Kurulum
- [x] F01 React Native iskeleti
- [x] F02 Ekranlar ve gezinme
- [x] F03 Durum ve kayıt
- [x] F04 Mobil MQTT
- [x] F05 Donanımsız uçtan uca
- [ ] F06 Veri toplama
- [ ] F07 Model eğitimi
- [ ] F08 PC servisi
- [ ] F09 Mobil tamamlama
- [ ] F10 Arduino kol yazılımı
- [ ] F11 Test ve teslim

## Notlar
- F00: node, java, adb, python, mosquitto, git kuruldu; ANDROID_HOME/PATH ayarlı; .gitignore tamam.
- Emülatör (AVD ParaGoz_Pixel6, ParaGoz_API30_2G) bu makinede açılmadı (RAM ~1,5 GB boş, QEMU thread takılması).
- Karar: test için fiziksel Android telefon + USB hata ayıklama kullanılacak.
- F01: RN iskeleti (mobile/ParaGoz), src klasörleri, tema ve sozlesme.ts hazır.
- gradlew assembleDebug başarılı; npm run android ile telefonda (MIUI) açıldı.
- Not: MIUI otomatik açmayı engelledi, adb shell am start -n com.paragoz/.MainActivity ile açıldı.
- F02: React Navigation 7 ile Panel, Geçmiş, Ayarlar sekmeleri (src/screens) eklendi.
- Ekranlar sahte veriyle çalışıyor; Durdur butonu ve Ayarlar alanları henüz işlevsiz.
- Fiziksel telefonda gezinme ve TalkBack etiketleri test edildi; live region değer değişince okur.
- F03: Context + reducer store (src/store); geçmiş (son 100) ve ayarlar AsyncStorage 3 ile kalıcı, temizleme onaylı.
- src/store/kayit.ts içindeki geçici örnek geçmiş F04'te kaldırılmalı; bagli/kolDurumu MQTT ile güncellenecek.
- Fiziksel telefonda kalıcılık ve temizleme test edildi; derleme: gradlew app:installDebug --no-daemon --max-workers=2.
- F04: mqtt 5 ile src/services/mqtt.ts (baglan, aboneOl, yayinla, baglantiyiKes); polyfill gerekmedi, usesCleartextTraffic=true.
- Store, Ayarlar'daki IP:port'a bağlanıp bagli'yi günceller; örnek geçmiş kaldırıldı. kolDurumu ve olaylar F05'te bağlanacak.
- Fiziksel telefonda bağlantı ve yeniden bağlanma test edildi; telefon ve PC aynı Wi-Fi'de olmalı (mobil erişim noktası kullanıldı).
- F05: Store paragoz/tanima ve paragoz/durum'u dinler; Panel değeri hemen gösterir, kayıt geçmişe aynı id ile "bitti" gelince eklenir.
- Durdur butonu paragoz/komut'a {"islem":"dur"} yayınlar; araclar/sim.py değişmedi ve bu komuta tepki vermez.
- Fiziksel telefonda test edildi; localhost:1883'ü Windows Mosquitto servisi tuttuğundan simülatör PC'nin IP'siyle çalıştırılmalı.
