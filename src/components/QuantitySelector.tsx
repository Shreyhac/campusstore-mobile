import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { CartItem } from '@/types/cart';

// A14: minus, count and plus, moved out of ProductCard so the cart screen can use the same one.
// A15: the parent says what the buttons do, because the cart screen needs an extra check on minus.
type QuantitySelectorProps = {
  item: CartItem;
  onMinus: () => void;
  onPlus: () => void;
};

export default function QuantitySelector({ item, onMinus, onPlus }: QuantitySelectorProps) {
  const { product, count } = item;

  return (
    <View style={styles.selector}>
      <Pressable
        onPress={onMinus}
        accessibilityRole="button"
        accessibilityLabel={`Remove one ${product.name}`}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>−</Text>
      </Pressable>
      <Text style={styles.count} accessibilityLabel={`${count} in cart`}>
        {count}
      </Text>
      <Pressable
        onPress={onPlus}
        accessibilityRole="button"
        accessibilityLabel={`Add one more ${product.name}`}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 8,
    overflow: 'hidden',
  },
  button: {
    width: 44, // wide enough to tap easily, also on a narrow card
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    backgroundColor: colors.amber,
  },
  buttonText: {
    color: colors.navy,
    fontWeight: '700',
    fontSize: 20,
  },
  count: {
    flex: 1,
    textAlign: 'center',
    color: colors.navy,
    fontWeight: '700',
    fontSize: 15,
  },
});
