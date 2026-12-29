import {connect, type MqttClient} from 'mqtt';

const VARSAYILAN_PORT = '9001';
const YENIDEN_BAGLANMA_MS = 2000;

type Dinleyici = (mesaj: any) => void;

let istemci: MqttClient | null = null;
// Abonelikler istemciden bağımsız tutulur; her bağlanışta yeniden kurulur.
const abonelikler = new Map<string, Dinleyici>();

function adresGecerli(ip: string, port: string): boolean {
  const no = Number(port);
  return (
    /^[a-zA-Z0-9.-]+$/.test(ip) &&
    /^\d{1,5}$/.test(port) &&
    no > 0 &&
    no <= 65535
  );
}

export function baglantiyiKes(): void {
  const eski = istemci;
  istemci = null;
  eski?.end(true);
}

// Kopunca mqtt istemcisi kendiliğinden yeniden bağlanır.
export function baglan(
  ip: string,
  port: string = VARSAYILAN_PORT,
  durumDegisti: (bagli: boolean) => void = () => {},
): void {
  baglantiyiKes();
  const host = ip.trim();
  const no = port.trim() || VARSAYILAN_PORT;
  if (!adresGecerli(host, no)) {
    durumDegisti(false);
    return;
  }

  let c: MqttClient;
  try {
    c = connect(`ws://${host}:${no}`, {
      reconnectPeriod: YENIDEN_BAGLANMA_MS,
      connectTimeout: 5000,
      keepalive: 15,
      resubscribe: false,
      queueQoSZero: false,
      timerVariant: 'native',
    });
  } catch (e) {
    console.log('MQTT bağlantısı kurulamadı:', e);
    durumDegisti(false);
    return;
  }
  istemci = c;

  const bildir = (bagli: boolean) => {
    if (istemci === c) {
      durumDegisti(bagli);
    }
  };

  c.on('connect', () => {
    if (istemci !== c) {
      return;
    }
    abonelikler.forEach((_, konu) => c.subscribe(konu));
    bildir(true);
  });
  c.on('close', () => bildir(false));
  c.on('offline', () => bildir(false));
  // 'error' dinlenmezse uygulama çökebilir.
  c.on('error', e => console.log('MQTT hatası:', e.message));

  c.on('message', (konu, veri) => {
    const dinleyici = abonelikler.get(konu);
    if (istemci !== c || !dinleyici) {
      return;
    }
    let mesaj: unknown;
    try {
      mesaj = JSON.parse(veri.toString());
    } catch {
      console.log('Geçersiz JSON:', konu);
      return;
    }
    dinleyici(mesaj);
  });
}

// Dönen fonksiyon aboneliği iptal eder.
export function aboneOl<T = unknown>(
  konu: string,
  dinleyici: (mesaj: T) => void,
): () => void {
  abonelikler.set(konu, dinleyici);
  if (istemci?.connected) {
    istemci.subscribe(konu);
  }
  return () => {
    if (abonelikler.get(konu) !== dinleyici) {
      return;
    }
    abonelikler.delete(konu);
    if (istemci?.connected) {
      istemci.unsubscribe(konu);
    }
  };
}

// Bağlı değilken mesaj kuyruğa alınmaz (eski komut sonradan gitmesin).
export function yayinla(konu: string, mesaj: object): boolean {
  if (!istemci?.connected) {
    return false;
  }
  istemci.publish(konu, JSON.stringify(mesaj));
  return true;
}
