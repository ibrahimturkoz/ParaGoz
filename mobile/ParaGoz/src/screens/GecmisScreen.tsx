import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {colors, spacing, typography} from '../theme';

// Sahte veri
const KAYITLAR = [
  {id: '1', deger: 50, saat: '14:02'},
  {id: '2', deger: 20, saat: '13:58'},
  {id: '3', deger: 100, saat: '13:40'},
  {id: '4', deger: 5, saat: '13:15'},
];
const toplam = KAYITLAR.reduce((t, k) => t + k.deger, 0);

export default function GecmisScreen() {
  return (
    <View style={styles.container}>
      <Text style={typography.title} accessibilityLabel={`Toplam tutar: ${toplam} lira`}>
        Toplam: {toplam} TL
      </Text>
      <FlatList
        data={KAYITLAR}
        keyExtractor={k => k.id}
        renderItem={({item}) => (
          <View
            style={styles.row}
            accessible
            accessibilityLabel={`${item.deger} lira, saat ${item.saat}`}>
            <Text style={styles.text}>{item.deger} TL</Text>
            <Text style={styles.text}>{item.saat}</Text>
          </View>
        )}
      />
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
});
