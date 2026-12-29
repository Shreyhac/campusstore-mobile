import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import type { Category } from '@/types/category';

// A2: one reusable card. Home passes in a category and a function to call on tap.
type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // Optional polish: if the image fails to load (e.g. no network), show the first letter instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
          onError={() => setImageFailed(true)}
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%', // two cards per row; the remaining 4% is the gap between them
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 90,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  fallback: {
    backgroundColor: colors.amber,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.navy,
  },
  name: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
});
