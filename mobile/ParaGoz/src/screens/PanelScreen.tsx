import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, spacing, touchTarget, typography} from '../theme';

// Sahte veri (F03/F04'te gerçek durumla değişecek)
const baglanti = 'Bağlı';
const sonBanknot = 50;
const kolDurumu = 'Beklemede';

export default function PanelScreen() {
  return (
    <View style={styles.container}>
      <Text style={typography.body} accessibilityLabel={`Bağlantı durumu: ${baglanti}`}>
        Bağlantı: {baglanti}
      </Text>
      <Text style={styles.label}>Son banknot</Text>
      <Text
        style={styles.value}
        accessibilityLabel={`Son tanınan banknot: ${sonBanknot} lira`}
        accessibilityLiveRegion="polite">
        {sonBanknot} TL
      </Text>
      <Text style={typography.body} accessibilityLabel={`Kol durumu: ${kolDurumu}`}>
        Kol: {kolDurumu}
      </Text>
      <Pressable
        style={styles.stop}
        accessibilityRole="button"
        accessibilityLabel="Durdur. Kolu durdurur"
        onPress={() => {}}>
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
