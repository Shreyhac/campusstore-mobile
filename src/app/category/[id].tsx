import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import RetryButton from '@/components/RetryButton';
import { colors } from '@/constants/colors';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

import { catalogue } from '../../../utils/supabase';

// A10: everything one load gives us. `id` records which category the result belongs to.
type LoadResult = {
  id: string;
  category: Category | null; // null means no category has this id
  products: Product[];
  errorMessage: string;
};

async function loadCategory(id: string): Promise<LoadResult> {
  const result: LoadResult = { id, category: null, products: [], errorMessage: '' };

  if (!catalogue) {
    result.errorMessage = 'Supabase is not configured. Copy .env.example to .env and add your values.';
    return result;
  }

  // Database ids are whole numbers, so an id like "abc" cannot exist.
  if (!/^\d+$/.test(id)) return result;

  // The two queries do not depend on each other, so Promise.all runs them at the same time.
  const [categoryResponse, productsResponse] = await Promise.all([
    // maybeSingle: one row, or null if the category does not exist.
    catalogue.from('category').select('id, name, image').eq('id', id).maybeSingle(),
    // eq: the server filters, so only this category's products are sent to the phone.
    catalogue
      .from('products')
      .select('id, name, image, category_id, quantity, price')
      .eq('category_id', id)
      .order('id'),
  ]);

  const failed = [categoryResponse, productsResponse].find((response) => response.error);
  if (failed?.error) {
    // Status 0 means the request never reached the server.
    result.errorMessage =
      failed.status === 0
        ? 'Check your internet connection and try again.'
        : failed.error.message;
    return result;
  }

  const row = categoryResponse.data;
  result.category = row ? { id: String(row.id), name: row.name, image: row.image } : null;
  result.products = (productsResponse.data ?? []).map((product) => ({
    id: String(product.id),
    name: product.name,
    image: product.image,
    category_id: String(product.category_id),
    quantity: product.quantity,
    price: Number(product.price),
  }));
  return result;
}

// A3: ONE dynamic screen for every category. The [id] in the file name is the route parameter.
export default function CategoryScreen() {
  const router = useRouter();

  // Read the id from the URL, e.g. /category/5 gives id = "5".
  const { id } = useLocalSearchParams<{ id: string }>();

  const [result, setResult] = useState<LoadResult | null>(null);
  const [attempt, setAttempt] = useState(1);

  // A10: load again whenever the id in the route changes. A20: or when Retry raises the attempt number.
  useEffect(() => {
    // Set to false on cleanup, so a slow response for an old id is ignored.
    let active = true;

    loadCategory(id).then((loaded) => {
      if (active) setResult(loaded);
    });

    return () => {
      active = false;
    };
  }, [id, attempt]);

  // A20: without a result the screen shows the spinner again.
  const handleRetry = () => {
    setResult(null);
    setAttempt((current) => current + 1);
  };

  // A result for a different id is out of date, so it counts as still loading.
  const current = result?.id === id ? result : null;
  const category = current?.category;
  const categoryProducts = current?.products ?? [];

  // A10: with an odd number of products, one empty cell keeps the last card at normal width.
  // It exists only in the layout: it is not a product and is not counted.
  const gridItems: (Product | null)[] =
    categoryProducts.length % 2 === 0 ? categoryProducts : [...categoryProducts, null];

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
        {/* A10: loading, error, products (or empty) and not found are four separate states */}
        {!current ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={colors.navy} />
            <Text style={styles.centeredText}>Loading products...</Text>
          </View>
        ) : current.errorMessage ? (
          <View style={styles.centered}>
            <View accessibilityRole="alert">
              <Text style={styles.notFoundTitle}>Could not load this category</Text>
              <Text style={styles.centeredText}>{current.errorMessage}</Text>
            </View>
            {/* Without .env a retry cannot help, so there is no button. */}
            {catalogue && <RetryButton label="Retry loading this category" onPress={handleRetry} />}
          </View>
        ) : category ? (
          // A5: FlatList renders the products in two columns.
          <FlatList
            data={gridItems}
            renderItem={({ item }) =>
              item ? <ProductCard product={item} /> : <View style={styles.emptyCell} />
            }
            keyExtractor={(item) => item?.id ?? 'empty-cell'}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <Text style={styles.categoryName} accessibilityRole="header">{category.name}</Text>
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
          <View style={styles.centered}>
            <Text style={styles.notFoundCode}>404</Text>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.centeredText}>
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

        {/* A13: below the list, so the last product can always be reached */}
        <FloatingCartBar />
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
  emptyCell: {
    width: '48%', // same width as a ProductCard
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
  centered: {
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
    textAlign: 'center',
    color: colors.danger,
  },
  centeredText: {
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
