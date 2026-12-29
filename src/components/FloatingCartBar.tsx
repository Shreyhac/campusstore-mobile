import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';

import { formatTotal } from '../../utils/formatPrice';

// A13: the cart summary at the bottom of Home and the category screens.
// It is placed below the list, not on top of it, so it never covers the last product.
export default function FloatingCartBar() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  return (
    <View style={styles.bar}>
      <View style={styles.summary}>
        <Text style={styles.items}>
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </Text>
        <Text style={styles.amount}>{formatTotal(totalAmount)}</Text>
      </View>
      <Pressable
        // navigate, not push: a quick double tap must not open the cart twice.
        onPress={() => router.navigate('/cart')}
        accessibilityRole="button"
        accessibilityLabel="View cart"
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>View Cart</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 16,
    marginVertical: 10,
    paddingVertical: 10,
    paddingLeft: 16,
    paddingRight: 10,
    borderRadius: 14,
    backgroundColor: colors.navy,
    elevation: 6, // shadow on Android
    shadowColor: '#000000', // shadow on iOS
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  summary: {
    flex: 1,
  },
  items: {
    fontSize: 13,
    color: '#DCE6F2',
  },
  amount: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: colors.amber,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.navy,
  },
});
