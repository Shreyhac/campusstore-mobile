import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/colors';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

// A3: ONE dynamic screen for every category. The [id] in the file name is the route parameter.
export default function CategoryScreen() {
  const router = useRouter();

  // Read the id from the URL, e.g. /category/snacks gives id = "snacks".
  const { id } = useLocalSearchParams<{ id: string }>();

  // find: we want ONE category (or undefined if the id is unknown).
  const category = categories.find((item) => item.id === id);

  // A4: filter: we want ALL products whose categoryId matches this id.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // A4: ADD is only a placeholder alert. There is no cart state.
  const handleAdd = (product: Product) => {
    Alert.alert(
      'Cart coming soon',
      `${product.name} (${product.quantity}, ₹${product.price}) will go into your cart once the cart feature is ready.`
    );
  };

  const goBack = () => {
    // If the screen was opened directly by URL there is nothing to go back to, so go Home.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <>
      {/* Optional chaining + nullish fallback: use the name if it exists, otherwise 'Category' */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {/* A5: safe-area edges: the Stack header already covers the top, so we only protect the bottom */}
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        {category ? (
          // A5: FlatList renders the products in two columns.
          <FlatList
            data={categoryProducts}
            renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.itemCount}>
                  {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}{' '}
                  available on campus
                </Text>
              </View>
            }
            ListEmptyComponent={
              // A valid category that simply has no products yet.
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>Nothing here yet</Text>
                <Text style={styles.emptyText}>
                  {category.name} is a real category, but it has no products right now. Check back
                  after the next restock.
                </Text>
              </View>
            }
          />
        ) : (
          // A3/A5: a DIFFERENT view for an id that does not exist, e.g. /category/999.
          <View style={styles.notFound}>
            <Text style={styles.notFoundCode}>404</Text>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.notFoundText}>
              There is no category with the ID &quot;{id}&quot;. It may have been removed or the
              link is wrong.
            </Text>
            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}>
              <Text style={styles.backButtonText}>Go back</Text>
            </Pressable>
          </View>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listHeader: {
    marginBottom: 16,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.navy,
  },
  itemCount: {
    marginTop: 4,
    fontSize: 14,
    color: colors.muted,
  },
  emptyBox: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  emptyText: {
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
