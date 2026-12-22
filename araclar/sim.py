"""Kamera ve kol yerine geçen simülatör. Kullanım: python sim.py [araci_ip]"""
import json, random, sys, time
import paho.mqtt.client as mqtt

c = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)

def gonder(konu, veri, sakla=False):
    c.publish(konu, json.dumps(veri), retain=sakla)

c.connect(sys.argv[1] if len(sys.argv) > 1 else "localhost", 1883)
c.loop_start()
gonder("paragoz/durum", {"durum": "hazir"}, True)
i = int(time.time())
while True:
    input("Enter: banknot göster (Ctrl+C: çık) ")
    i, d = i + 1, random.choice([5, 10, 20, 50, 100, 200])
    gonder("paragoz/tanima", {"id": i, "deger": d, "guven": 0.97, "zaman": int(time.time())})
    gonder("paragoz/durum", {"id": i, "durum": "mesgul"}, True)
    time.sleep(2)
    gonder("paragoz/durum", {"id": i, "durum": "bitti"}, True)
    print(d, "TL gönderildi")
