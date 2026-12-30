import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/colors';

type RetryButtonProps = {
  label: string; // for screen readers, e.g. "Retry loading categories"
  onPress: () => void;
};

// A20: shown under a loading error, so nobody has to reopen the app or the screen.
export default function RetryButton({ label, onPress }: RetryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.text}>Retry</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 16,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 32,
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
