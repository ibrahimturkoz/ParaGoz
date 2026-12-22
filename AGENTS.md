# ParaGöz: ajan kuralları
Görme engelliler için banknot tanıyıp ayıran robot kol. Yanıtlar Türkçe ve kısa.

## Token kuralları
1. Önce `DURUM.md` oku, sonra SADECE sıradaki `fazlar/Fxx.md` dosyasını.
2. Diğer faz dosyalarını ve `docs/PROJE.md`yi gerekmedikçe açma.
3. Mesaj/konu adları için tek kaynak `docs/SOZLESME.md`.
4. `node_modules, android/build, ai/dataset, ai/runs, .venv` klasörlerini tarama.
5. Dosyayı baştan yazma, yalnız değişen kısmı düzenle. Kodu sohbete kopyalama.
6. Faz dışı özellik ve gereksiz paket ekleme.

## Teknoloji
- mobile/: React Native (Community CLI) + TypeScript, Android, Android Studio
- ai/: Python, Ultralytics YOLO (sınıflandırma)
- pc/: Python, OpenCV, paho-mqtt, pyserial
- arduino/: Arduino Uno, Servo.h; PC ile USB seri (Wi-Fi yok)
- Aracı: Mosquitto (1883 TCP, 9001 WebSocket)

## Faz bitişi
"Bitti sayılır" maddelerini test et, `DURUM.md`de işaretle, 3 satırlık not yaz, dur.
