import { Pressable, StyleSheet, Text } from 'react-native';

import { JuicyColors, JuicyFonts, JuicyRadii } from '@/constants/juicy-theme';

interface MiniButtonProps {
  label: string;
  onPress: () => void;
}

export function MiniButton({ label, onPress }: MiniButtonProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, pressed && styles.pressed]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: JuicyColors.accentLight,
    borderRadius: JuicyRadii.sm,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: JuicyColors.primaryDark,
    fontFamily: JuicyFonts.bodySemiBold,
    fontSize: 11,
  },
});
