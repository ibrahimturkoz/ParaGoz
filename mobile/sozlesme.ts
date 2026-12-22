export const KONU = {
  tanima: 'paragoz/tanima',
  komut: 'paragoz/komut',
  durum: 'paragoz/durum',
} as const;
export type Deger = 5 | 10 | 20 | 50 | 100 | 200;
export type Tanima = { id: number; deger: Deger; guven: number; zaman: number };
export type KolDurum = 'hazir' | 'mesgul' | 'bitti' | 'hata' | 'durdu';
export type Durum = { id?: number; durum: KolDurum };
