import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { aboneOl, baglan, baglantiyiKes } from '../services/mqtt';
import { KONU, type Durum, type Tanima } from '../services/sozlesme';
import { ayarlarKaydet, gecmisKaydet, veriYukle } from './kayit';
import { baslangicDurumu, reducer, type Action, type State } from './reducer';

export * from './reducer';
export * from './temizle';

type Store = { state: State; dispatch: Dispatch<Action> };

const StoreContext = createContext<Store | null>(null);

const DEGERLER = [5, 10, 20, 50, 100, 200];
const KOL_DURUMLARI = ['hazir', 'mesgul', 'bitti', 'hata', 'durdu'];

// Tanınan banknot, aynı id için "bitti" gelince geçmişe eklenir.
function olaylariDinle(dispatch: Dispatch<Action>): () => void {
  const bekleyen = new Map<number, Tanima>();

  const tanimaIptal = aboneOl<Tanima>(KONU.tanima, m => {
    if (
      typeof m?.id !== 'number' ||
      !DEGERLER.includes(m.deger) ||
      typeof m.zaman !== 'number'
    ) {
      return;
    }
    const { id, deger, guven, zaman } = m;
    const tanima = { id, deger, guven, zaman };
    bekleyen.set(id, tanima);
    dispatch({ type: 'TANIMA', tanima });
  });

  const durumIptal = aboneOl<Durum>(KONU.durum, m => {
    if (!KOL_DURUMLARI.includes(m?.durum)) {
      return;
    }
    dispatch({ type: 'KOL_DURUMU', kolDurumu: m.durum });
    const kayit = m.id === undefined ? undefined : bekleyen.get(m.id);
    if (kayit && m.durum === 'bitti') {
      bekleyen.delete(kayit.id);
      dispatch({ type: 'KAYIT_EKLE', kayit });
    }
  });

  return () => {
    tanimaIptal();
    durumIptal();
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, baslangicDurumu);
  const store = useMemo(() => ({ state, dispatch }), [state]);
  const { yuklendi, gecmis, ayarlar } = state;

  useEffect(() => {
    veriYukle()
      .catch(e => {
        console.warn('Yükleme hatası:', e);
        return baslangicDurumu;
      })
      .then(veri => dispatch({ type: 'YUKLE', veri }));
  }, []);

  useEffect(() => {
    if (yuklendi) {
      gecmisKaydet(gecmis);
    }
  }, [yuklendi, gecmis]);

  useEffect(() => {
    if (yuklendi) {
      ayarlarKaydet(ayarlar);
    }
  }, [yuklendi, ayarlar]);

  const { ip, port } = ayarlar;
  useEffect(() => {
    if (!yuklendi) {
      return;
    }
    const dinlemeyiBirak = olaylariDinle(dispatch);
    // Yazma bitene kadar bekle.
    const zamanlayici = setTimeout(() => {
      baglan(ip, port, bagli => dispatch({ type: 'BAGLANTI', bagli }));
    }, 800);
    return () => {
      clearTimeout(zamanlayici);
      dinlemeyiBirak();
      baglantiyiKes();
      dispatch({ type: 'BAGLANTI', bagli: false });
      dispatch({ type: 'KOL_DURUMU', kolDurumu: null });
    };
  }, [yuklendi, ip, port]);

  if (!yuklendi) {
    return null;
  }
  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore, StoreProvider içinde kullanılmalı');
  }
  return store;
}
