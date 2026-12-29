import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, spacing, touchTarget, typography} from '../theme';
import {yayinla} from '../services/mqtt';
import {KONU, type KolDurum} from '../services/sozlesme';
import {useStore} from '../store';

const KOL_ETIKETI: Record<KolDurum, string> = {
  hazir: 'Hazır',
  mesgul: 'Meşgul',
  bitti: 'Bitti',
  hata: 'Hata',
  durdu: 'Durdu',
};

export default function PanelScreen() {
  const {state} = useStore();
  const baglanti = state.bagli ? 'Bağlı' : 'Bağlı değil';
  const sonBanknot = (state.sonTanima ?? state.gecmis[0])?.deger;
  const kolDurumu = state.kolDurumu ? KOL_ETIKETI[state.kolDurumu] : 'Bilinmiyor';
  return (
    <View style={styles.container}>
      <Text style={typography.body} accessibilityLabel={`Bağlantı durumu: ${baglanti}`}>
        Bağlantı: {baglanti}
      </Text>
      <Text style={styles.label}>Son banknot</Text>
      <Text
        style={styles.value}
        accessibilityLabel={
          sonBanknot ? `Son tanınan banknot: ${sonBanknot} lira` : 'Henüz banknot tanınmadı'
        }
        accessibilityLiveRegion="polite">
        {sonBanknot ? `${sonBanknot} TL` : '—'}
      </Text>
      <Text style={typography.body} accessibilityLabel={`Kol durumu: ${kolDurumu}`}>
        Kol: {kolDurumu}
      </Text>
      <Pressable
        style={styles.stop}
        accessibilityRole="button"
        accessibilityLabel="Durdur. Kolu durdurur"
        onPress={() => yayinla(KONU.komut, {islem: 'dur'})}>
        <Text style={styles.stopText}>DURDUR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.md},
  label: {...typography.title, marginTop: spacing.md},
  value: {fontSize: 96, fontWeight: '900', color: colors.accent},
  stop: {
    ...touchTarget,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 80,
    marginTop: 'auto',
  },
  stopText: {...typography.button, color: colors.text, fontSize: 28},
});
