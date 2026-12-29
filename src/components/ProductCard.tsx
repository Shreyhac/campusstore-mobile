import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

import { formatPrice } from '../../utils/formatPrice';

// A4: one reusable product card. A11: ADD puts the product in the shared cart.
// A12: once it is in the cart, ADD becomes minus, count and plus.
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  // The count is read from the cart. This card has no count state of its own.
  const count = getProductCount(product.id);

  // Optional polish: show a simple placeholder if the image cannot load.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>No image</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel={product.name}
          onError={() => setImageFailed(true)}
        />
      )}

      {/* numberOfLines keeps long names to at most 2 lines */}
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      {/* product.quantity is the pack size. count is how many are in the cart. */}
      <Text style={styles.quantity}>{product.quantity}</Text>

      {/* price is a number in the data; the ₹ sign is added only here in the UI */}
      <Text style={styles.price}>{formatPrice(product.price)}</Text>

      {count === 0 ? (
        <Pressable
          onPress={() => addToCart(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name} to cart`}
          style={({ pressed }) => [styles.control, styles.addButton, pressed && styles.pressed]}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      ) : (
        <View style={[styles.control, styles.selector]}>
          <Pressable
            onPress={() => decrementQuantity(product.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove one ${product.name}`}
            style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}>
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.count} accessibilityLabel={`${count} in cart`}>
            {count}
          </Text>
          <Pressable
            onPress={() => addToCart(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add one more ${product.name}`}
            style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%', // two cards per row inside the FlatList's columnWrapperStyle
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 110,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  fallback: {
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    color: colors.muted,
    fontSize: 13,
  },
  name: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    minHeight: 38, // room for 2 lines so cards in a row line up
  },
  quantity: {
    marginTop: 2,
    fontSize: 12,
    color: colors.muted,
  },
  price: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '700',
    color: colors.navy,
  },
  // ADD and the selector share this size, so the card does not jump when they swap.
  control: {
    marginTop: 8,
    height: 40,
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 8,
    overflow: 'hidden',
  },
  addButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: {
    color: colors.navy,
    fontWeight: '700',
    fontSize: 13,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepButton: {
    width: 44, // wide enough to tap easily, also on a narrow card
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: {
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
  pressed: {
    backgroundColor: colors.amber,
  },
});
