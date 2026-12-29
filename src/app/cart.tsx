import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';

// A13: a simple first version of the cart screen. A14 adds the list of products.
export default function CartScreen() {
  const { totalItems, totalAmount } = useCart();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Your cart</Text>
      <Text style={styles.text}>
        {totalItems} {totalItems === 1 ? 'item' : 'items'}, ₹{totalAmount.toFixed(2)}
      </Text>
      <Text style={styles.text}>The list of products is coming next.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.navy,
  },
  text: {
    marginTop: 8,
    fontSize: 15,
    color: colors.muted,
  },
});
