import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { JuicyColors, JuicyFonts, JuicyRadii, JuicyShadow } from '@/constants/juicy-theme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: object;
}

export function PrimaryButton({ label, onPress, disabled, loading, style }: PrimaryButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.btn,
        isDisabled && styles.btnDisabled,
        pressed && !isDisabled && styles.btnPressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={JuicyColors.white} />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    backgroundColor: JuicyColors.primary,
    borderRadius: JuicyRadii.lg,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    ...JuicyShadow.btn,
  },
  btnPressed: {
    transform: [{ scale: 0.98 }],
  },
  btnDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },
  label: {
    color: JuicyColors.white,
    fontFamily: JuicyFonts.displaySemiBold,
    fontSize: 14,
    letterSpacing: 0.2,
  },
});
