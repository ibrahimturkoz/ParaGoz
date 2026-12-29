import React from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, spacing, touchTarget, typography} from '../theme';
import {gecmisTemizleOnayla, useStore} from '../store';

// zaman: Unix saniyesi (docs/SOZLESME.md)
function saatYaz(zaman: number) {
  const t = new Date(zaman * 1000);
  const iki = (n: number) => String(n).padStart(2, '0');
  return `${iki(t.getHours())}:${iki(t.getMinutes())}`;
}

export default function GecmisScreen() {
  const {state, dispatch} = useStore();
  const {gecmis} = state;
  const bos = gecmis.length === 0;
  const toplam = gecmis.reduce((t, k) => t + k.deger, 0);
  return (
    <View style={styles.container}>
      <Text style={typography.title} accessibilityLabel={`Toplam tutar: ${toplam} lira`}>
        Toplam: {toplam} TL
      </Text>
      <FlatList
        data={gecmis}
        keyExtractor={(k, i) => `${k.id}-${k.zaman}-${i}`}
        ListEmptyComponent={<Text style={typography.body}>Henüz kayıt yok</Text>}
        renderItem={({item}) => (
          <View
            style={styles.row}
            accessible
            accessibilityLabel={`${item.deger} lira, saat ${saatYaz(item.zaman)}`}>
            <Text style={styles.text}>{item.deger} TL</Text>
            <Text style={styles.text}>{saatYaz(item.zaman)}</Text>
          </View>
        )}
      />
      <Pressable
        style={[styles.clear, bos && styles.disabled]}
        disabled={bos}
        accessibilityRole="button"
        accessibilityLabel="Geçmişi temizle"
        accessibilityHint="Silmeden önce onay ister"
        accessibilityState={{disabled: bos}}
        onPress={() => gecmisTemizleOnayla(dispatch)}>
        <Text style={styles.clearText}>Geçmişi Temizle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.md},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 56,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  text: {fontSize: 24, color: colors.text},
  clear: {
    ...touchTarget,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  disabled: {opacity: 0.5},
  clearText: {...typography.button, color: colors.text},
});
