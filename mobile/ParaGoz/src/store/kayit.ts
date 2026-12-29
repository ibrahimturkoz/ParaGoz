import {createAsyncStorage} from '@react-native-async-storage/async-storage';
import {
  baslangicDurumu,
  GECMIS_LIMITI,
  type Ayarlar,
  type KaliciVeri,
  type Kayit,
} from './reducer';

const AsyncStorage = createAsyncStorage('paragoz');

const GECMIS_KEY = 'paragoz/gecmis';
const AYARLAR_KEY = 'paragoz/ayarlar';

function coz(ham: string | null): unknown {
  try {
    return ham ? JSON.parse(ham) : null;
  } catch {
    return null;
  }
}

export async function veriYukle(): Promise<KaliciVeri> {
  const ham = await AsyncStorage.getMany([GECMIS_KEY, AYARLAR_KEY]);
  const hamGecmis = ham[GECMIS_KEY] ?? null;
  const gecmis = coz(hamGecmis);
  const ayarlar = (coz(ham[AYARLAR_KEY] ?? null) ?? {}) as Partial<Ayarlar>;
  const varsayilan = baslangicDurumu.ayarlar;

  const liste: Kayit[] = Array.isArray(gecmis) ? gecmis : [];

  return {
    gecmis: liste.slice(0, GECMIS_LIMITI),
    ayarlar: {
      ip: typeof ayarlar.ip === 'string' ? ayarlar.ip : varsayilan.ip,
      port: typeof ayarlar.port === 'string' ? ayarlar.port : varsayilan.port,
    },
  };
}

// Hızlı yazarken eski değer yenisinin üstüne yazılmasın diye sırayla kaydet.
let kuyruk: Promise<void> = Promise.resolve();

function siraylaYaz(key: string, deger: unknown): Promise<void> {
  const json = JSON.stringify(deger);
  kuyruk = kuyruk
    .then(() => AsyncStorage.setItem(key, json))
    .catch(e => console.warn('Kayıt hatası:', e));
  return kuyruk;
}

export function gecmisKaydet(gecmis: Kayit[]): Promise<void> {
  return siraylaYaz(GECMIS_KEY, gecmis.slice(0, GECMIS_LIMITI));
}

export function ayarlarKaydet(ayarlar: Ayarlar): Promise<void> {
  return siraylaYaz(AYARLAR_KEY, ayarlar);
}
