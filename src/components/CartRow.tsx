import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import QuantitySelector from '@/components/QuantitySelector';
import { colors } from '@/constants/colors';
import type { CartItem } from '@/types/cart';

import { formatPrice, formatTotal } from '../../utils/formatPrice';

// A14: one product in the cart. The provider changes the cart; this row only asks for it.
type CartRowProps = {
  item: CartItem;
  onMinus: (item: CartItem) => void;
  onPlus: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
};

export default function CartRow({ item, onMinus, onPlus, onRemove }: CartRowProps) {
  const { product, count } = item;
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.row}>
      <View style={styles.top}>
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
        <View style={styles.details}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          {/* The pack size and the price of one pack */}
          <Text style={styles.muted}>{product.quantity}</Text>
          <Text style={styles.muted}>{formatPrice(product.price)} each</Text>
        </View>
        {/* Line total: worked out here, not stored */}
        <Text style={styles.lineTotal}>{formatTotal(product.price * count)}</Text>
      </View>

      <View style={styles.bottom}>
        <View style={styles.selector}>
          <QuantitySelector item={item} onMinus={() => onMinus(item)} onPlus={() => onPlus(item)} />
        </View>
        <Pressable
          onPress={() => onRemove(item)}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${product.name} from cart`}
          style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.card,
  },
  top: {
    flexDirection: 'row',
    gap: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  fallbackText: {
    fontSize: 11,
    color: colors.muted,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  muted: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  lineTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.navy,
  },
  bottom: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selector: {
    width: 140,
  },
  removeButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  pressed: {
    backgroundColor: colors.background,
  },
  removeText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.danger,
  },
});
