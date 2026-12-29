import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { baglan, baglantiyiKes } from '../services/mqtt';
import { ayarlarKaydet, gecmisKaydet, veriYukle } from './kayit';
import { baslangicDurumu, reducer, type Action, type State } from './reducer';

export * from './reducer';
export * from './temizle';

type Store = { state: State; dispatch: Dispatch<Action> };

const StoreContext = createContext<Store | null>(null);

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
    // Yazma bitene kadar bekle.
    const zamanlayici = setTimeout(() => {
      baglan(ip, port, bagli => dispatch({ type: 'BAGLANTI', bagli }));
    }, 800);
    return () => {
      clearTimeout(zamanlayici);
      baglantiyiKes();
      dispatch({ type: 'BAGLANTI', bagli: false });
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
