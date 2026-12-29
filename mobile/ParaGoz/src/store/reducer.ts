import type { KolDurum, Tanima } from '../services/sozlesme';

export const GECMIS_LIMITI = 100;

export type Kayit = Tanima;
export type Ayarlar = { ip: string; port: string };
export type KaliciVeri = { gecmis: Kayit[]; ayarlar: Ayarlar };

export type State = KaliciVeri & {
  yuklendi: boolean;
  // Canlı durum (kalıcı değil, F04'te MQTT ile güncellenecek)
  bagli: boolean;
  kolDurumu: KolDurum | null;
  sonTanima: Tanima | null;
};

export type Action =
  | { type: 'YUKLE'; veri: KaliciVeri }
  | { type: 'KAYIT_EKLE'; kayit: Kayit }
  | { type: 'GECMIS_TEMIZLE' }
  | { type: 'AYAR_GUNCELLE'; ayarlar: Partial<Ayarlar> }
  | { type: 'BAGLANTI'; bagli: boolean }
  | { type: 'KOL_DURUMU'; kolDurumu: KolDurum | null }
  | { type: 'TANIMA'; tanima: Tanima };

export const baslangicDurumu: State = {
  gecmis: [], // en yeni kayıt başta
  ayarlar: { ip: '192.168.1.10', port: '9001' },
  yuklendi: false,
  bagli: false,
  kolDurumu: null,
  sonTanima: null,
};

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'YUKLE':
      return {
        ...state,
        gecmis: action.veri.gecmis.slice(0, GECMIS_LIMITI),
        ayarlar: { ...state.ayarlar, ...action.veri.ayarlar },
        yuklendi: true,
      };
    case 'KAYIT_EKLE':
      return {
        ...state,
        gecmis: [action.kayit, ...state.gecmis].slice(0, GECMIS_LIMITI),
      };
    case 'GECMIS_TEMIZLE':
      return { ...state, gecmis: [], sonTanima: null };
    case 'AYAR_GUNCELLE':
      return { ...state, ayarlar: { ...state.ayarlar, ...action.ayarlar } };
    case 'BAGLANTI':
      return { ...state, bagli: action.bagli };
    case 'KOL_DURUMU':
      return { ...state, kolDurumu: action.kolDurumu };
    case 'TANIMA':
      return { ...state, sonTanima: action.tanima };
    default:
      return state;
  }
}
