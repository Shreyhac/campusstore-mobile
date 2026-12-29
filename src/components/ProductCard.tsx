import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

import { formatPrice } from '../../utils/formatPrice';

// A4: one reusable product card. A11: ADD puts the product in the shared cart.
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, getProductCount } = useCart();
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
      <Text style={styles.quantity}>
        {product.quantity}
        {count > 0 && ` · ${count} in cart`}
      </Text>

      <View style={styles.footer}>
        {/* price is a number in the data; the ₹ sign is added only here in the UI */}
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Pressable
          onPress={() => addToCart(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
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
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.navy,
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  addButtonPressed: {
    backgroundColor: colors.amber,
  },
  addText: {
    color: colors.navy,
    fontWeight: '700',
    fontSize: 13,
  },
});
