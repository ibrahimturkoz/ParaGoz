// Yüksek kontrast tema (siyah zemin, sarı vurgu, beyaz yazı).
export const colors = {
  background: '#000000',
  surface: '#1A1A1A',
  text: '#FFFFFF',
  textMuted: '#E0E0E0',
  accent: '#FFD400',
  onAccent: '#000000',
  success: '#00E676',
  error: '#FF5252',
  border: '#FFFFFF',
};

export const MIN_TOUCH_SIZE = 56; // dp
export const MIN_FONT_SIZE = 18; // pt

export const typography = {
  body: {fontSize: MIN_FONT_SIZE, color: colors.text},
  button: {fontSize: 20, fontWeight: '700' as const, color: colors.onAccent},
  title: {fontSize: 28, fontWeight: '700' as const, color: colors.text},
};

export const spacing = {sm: 8, md: 16, lg: 24};

export const touchTarget = {
  minHeight: MIN_TOUCH_SIZE,
  minWidth: MIN_TOUCH_SIZE,
};

export const theme = {colors, typography, spacing, touchTarget};
export default theme;
