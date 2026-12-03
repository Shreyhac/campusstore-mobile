import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';

// A3: ONE dynamic screen for every category. The [id] in the file name is the route parameter.
export default function CategoryScreen() {
  const router = useRouter();

  // Read the id from the URL, e.g. /category/snacks gives id = "snacks".
  const { id } = useLocalSearchParams<{ id: string }>();

  // find: we want ONE category (or undefined if the id is unknown).
  const category = categories.find((item) => item.id === id);

  const goBack = () => {
    // If the screen was opened directly by URL there is nothing to go back to, so go Home.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      {/* Optional chaining + nullish fallback: use the name if it exists, otherwise 'Category' */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Text style={styles.categoryName}>{category.name}</Text>
          <Text style={styles.categoryId}>Category ID: {category.id}</Text>

          {/* Placeholder until products are added in A4 */}
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderText}>
              Items for {category.name} will appear here in the next update.
            </Text>
          </View>
        </View>
      ) : (
        // A3: helpful message for an id that does not exist, e.g. /category/999.
        <View style={styles.notFound}>
          <Text style={styles.notFoundCode}>404</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no category with the ID &quot;{id}&quot;. It may have been removed or the link
            is wrong.
          </Text>
          <Pressable
            onPress={goBack}
            accessibilityRole="button"
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}>
            <Text style={styles.backButtonText}>Go back</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.navy,
  },
  categoryId: {
    marginTop: 4,
    fontSize: 14,
    color: colors.muted,
  },
  placeholderBox: {
    marginTop: 20,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  placeholderText: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFoundCode: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.amber,
  },
  notFoundTitle: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '700',
    color: colors.danger,
  },
  notFoundText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 21,
    color: colors.muted,
    textAlign: 'center',
  },
  backButton: {
    marginTop: 20,
    backgroundColor: colors.navy,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  backButtonPressed: {
    opacity: 0.8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
