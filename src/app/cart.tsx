import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartRow from '@/components/CartRow';
import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/types/cart';

import { formatTotal } from '../../utils/formatPrice';

const REMOVE_PAUSE_MS = 500;

// A14: everything in the cart, with changes made through the shared context.
export default function CartScreen() {
  const router = useRouter();
  const { cartItems, totalItems, totalAmount, addToCart, decrementQuantity, removeFromCart, clearCart } =
    useCart();

  // A15: when a row disappears, the next row moves up under the finger. Without this pause,
  // a double tap on Remove (or on minus at 1) also removed the next product.
  const lastRemovedAt = useRef(0);
  const rowJustRemoved = () => Date.now() - lastRemovedAt.current < REMOVE_PAUSE_MS;

  const handleRemove = (item: CartItem) => {
    if (rowJustRemoved()) return;
    lastRemovedAt.current = Date.now();
    removeFromCart(item.product.id);
  };

  const handleMinus = (item: CartItem) => {
    if (rowJustRemoved()) return;
    if (item.count === 1) lastRemovedAt.current = Date.now(); // this tap removes the row
    decrementQuantity(item.product.id);
  };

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
        <Text style={styles.emptyTitle} accessibilityRole="header">Your cart is empty</Text>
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
        renderItem={({ item }) => (
          <CartRow
            item={item}
            onMinus={handleMinus}
            onPlus={(cartItem) => addToCart(cartItem.product)}
            onRemove={handleRemove}
          />
        )}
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
    minHeight: 48,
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
    minHeight: 48,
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
