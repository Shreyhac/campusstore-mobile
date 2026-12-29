import { useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartRow from '@/components/CartRow';
import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';

import { formatTotal } from '../../utils/formatPrice';

// A14: everything in the cart, with changes made through the shared context.
export default function CartScreen() {
  const router = useRouter();
  const { cartItems, totalItems, totalAmount, removeFromCart, clearCart } = useCart();

  const confirmClear = () => {
    Alert.alert('Clear cart?', 'This removes every product from your cart.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  // The empty view replaces the whole screen, so no old total can stay behind.
  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={[styles.screen, styles.empty]} edges={['bottom']}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptyText}>Add something from a category and it will show up here.</Text>
        <Pressable
          // Closes the screens above Home, so Back does not lead to an empty cart.
          onPress={() => router.dismissTo('/')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.shopButton, pressed && styles.pressed]}>
          <Text style={styles.shopText}>Start Shopping</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <FlatList
        data={cartItems}
        renderItem={({ item }) => <CartRow item={item} onRemove={removeFromCart} />}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.list}
      />

      <View style={styles.footer}>
        <View style={styles.summary}>
          <Text style={styles.items}>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </Text>
          <Text style={styles.total}>Total {formatTotal(totalAmount)}</Text>
        </View>
        <Pressable
          onPress={confirmClear}
          accessibilityRole="button"
          style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
          <Text style={styles.clearText}>Clear Cart</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 16,
    paddingBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
  },
  summary: {
    flex: 1,
  },
  items: {
    fontSize: 13,
    color: colors.muted,
  },
  total: {
    marginTop: 2,
    fontSize: 20,
    fontWeight: '800',
    color: colors.navy,
  },
  clearButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: 10,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.danger,
  },
  empty: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.navy,
  },
  emptyText: {
    marginTop: 8,
    fontSize: 15,
    textAlign: 'center',
    color: colors.muted,
  },
  shopButton: {
    marginTop: 20,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: colors.amber,
  },
  shopText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.navy,
  },
  pressed: {
    opacity: 0.7,
  },
});
