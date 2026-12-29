import {Alert} from 'react-native';
import {createAsyncStorage} from '@react-native-async-storage/async-storage';
import {gecmisTemizleOnayla} from '../src/store/temizle';
import {ayarlarKaydet, gecmisKaydet, veriYukle} from '../src/store/kayit';
import {baslangicDurumu, reducer, type Kayit} from '../src/store/reducer';

jest.mock('@react-native-async-storage/async-storage', () => {
  const depo = new Map<string, string>();
  const depolama = {
    clear: async () => depo.clear(),
    setItem: async (k: string, v: string) => {
      depo.set(k, v);
    },
    getMany: async (keys: string[]) =>
      Object.fromEntries(keys.map(k => [k, depo.get(k) ?? null])),
  };
  return {createAsyncStorage: () => depolama};
});

const AsyncStorage = createAsyncStorage('paragoz');

const kayit = (id: number): Kayit => ({
  id,
  deger: 50,
  guven: 0.9,
  zaman: 1765876000 + id,
});

beforeEach(() => AsyncStorage.clear());

test('en fazla son 100 kayıt tutulur', () => {
  let state = baslangicDurumu;
  for (let i = 1; i <= 105; i++) {
    state = reducer(state, {type: 'KAYIT_EKLE', kayit: kayit(i)});
  }
  expect(state.gecmis).toHaveLength(100);
  expect(state.gecmis[0].id).toBe(105);
  expect(state.gecmis[99].id).toBe(6);
});

test('geçmiş ve ayarlar kaydedilip geri yüklenir', async () => {
  const ayarlar = {ip: '10.0.0.5', port: '9002'};
  await gecmisKaydet([kayit(1)]);
  await ayarlarKaydet(ayarlar);
  expect(await veriYukle()).toEqual({gecmis: [kayit(1)], ayarlar});
});

test('geçmiş yalnız onaydan sonra silinir', () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const dispatch = jest.fn();
  gecmisTemizleOnayla(dispatch);
  const butonlar = alert.mock.calls[0][2] ?? [];

  butonlar.find(b => b.text === 'Vazgeç')?.onPress?.();
  expect(dispatch).not.toHaveBeenCalled();

  butonlar.find(b => b.text === 'Sil')?.onPress?.();
  expect(dispatch).toHaveBeenCalledWith({type: 'GECMIS_TEMIZLE'});
});

test('temizlenen geçmiş boş kalır', async () => {
  await gecmisKaydet([]);
  expect((await veriYukle()).gecmis).toEqual([]);
});