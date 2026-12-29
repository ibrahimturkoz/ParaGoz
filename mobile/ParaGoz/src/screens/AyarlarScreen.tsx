import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {colors, MIN_TOUCH_SIZE, spacing, typography} from '../theme';
import {useStore} from '../store';

export default function AyarlarScreen() {
  const {state, dispatch} = useStore();
  const {ip, port} = state.ayarlar;
  const setIp = (yeni: string) => dispatch({type: 'AYAR_GUNCELLE', ayarlar: {ip: yeni}});
  const setPort = (yeni: string) => dispatch({type: 'AYAR_GUNCELLE', ayarlar: {port: yeni}});
  return (
    <View style={styles.container}>
      <Text style={typography.body}>Sunucu IP</Text>
      <TextInput
        style={styles.input}
        value={ip}
        onChangeText={setIp}
        keyboardType="numbers-and-punctuation"
        accessibilityLabel="Sunucu IP adresi"
      />
      <Text style={typography.body}>Port</Text>
      <TextInput
        style={styles.input}
        value={port}
        onChangeText={setPort}
        keyboardType="number-pad"
        accessibilityLabel="Sunucu port numarası"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.sm},
  input: {
    minHeight: MIN_TOUCH_SIZE,
    borderWidth: 2,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 22,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
});
