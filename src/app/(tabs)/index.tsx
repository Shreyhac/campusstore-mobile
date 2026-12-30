import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import FloatingCartBar from '@/components/FloatingCartBar';
import RetryButton from '@/components/RetryButton';
import { colors } from '@/constants/colors';
import type { Category } from '@/types/category';

import { catalogue } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();

  // A2: controlled search input. The text lives in state, and the TextInput shows that state.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  // A9: categories come from Supabase. Without a client there is nothing to load, only an error to show.
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(catalogue !== null);
  const [errorMessage, setErrorMessage] = useState(
    catalogue ? '' : 'Supabase is not configured. Copy .env.example to .env and add your values.'
  );
  const [attempt, setAttempt] = useState(1);

  // A9: runs when Home mounts. A20: runs again when Retry raises the attempt number.
  useEffect(() => {
    if (!catalogue) return;

    // Set to false on cleanup, so a late response cannot update a screen that is gone.
    let active = true;

    async function loadCategories(client: NonNullable<typeof catalogue>) {
      const { data, error, status } = await client
        .from('category')
        .select('id, name, image')
        .order('id');
      if (!active) return;

      if (error) {
        // Status 0 means the request never reached the server, so the raw message would not help anyone.
        setErrorMessage(
          status === 0 ? 'Check your internet connection and try again.' : error.message
        );
      } else {
        // The database id is a number. Route params are strings, so we convert it here.
        setCategories(data.map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
      }
      setLoading(false);
    }

    loadCategories(catalogue);

    return () => {
      active = false;
    };
  }, [attempt]);

  // A20: back to the spinner, then load again. The spinner replaces the button, so it cannot be tapped twice.
  const handleRetry = () => {
    setErrorMessage('');
    setLoading(true);
    setAttempt((current) => current + 1);
  };

  // A3: a category tap now navigates to the dynamic category screen (A2 showed an Alert here).
  const handleCategoryPress = (category: Category) => {
    // A13: navigate, not push: a quick double tap must not open the category twice.
    router.navigate({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    // A1: SafeAreaView keeps content clear of the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={safeEdges}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* A1: header with app identity */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.appName} accessibilityRole="header">
              CampusStore
            </Text>
            {/* A18: opens the profile. Guests are sent on to the account form. */}
            <Pressable
              onPress={() => router.navigate('/profile')}
              accessibilityRole="button"
              accessibilityLabel="Account"
              style={({ pressed }) => [styles.accountButton, pressed && styles.accountButtonPressed]}>
              <Text style={styles.accountText}>Account</Text>
            </Pressable>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>

          {/* A1: a horizontal row using flexDirection: 'row' */}
          <View style={styles.locationRow}>
            <Text style={styles.locationText}>📍 North Campus · Hostel Block C</Text>
            <View style={styles.openBadge}>
              <Text style={styles.openBadgeText}>Open till 10 PM</Text>
            </View>
          </View>
        </View>

        {/* A1 + A2: search bar */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, chargers..."
            placeholderTextColor={colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            accessibilityLabel="Search CampusStore"
          />
          {/* A2: the clear button only appears when the input is not empty */}
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              style={styles.clearButton}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {/* A2: preview only. Data is NOT filtered yet. */}
        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
        )}

        {/* A1: category section title and intro */}
        <Text style={styles.sectionTitle} accessibilityRole="header">Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything you need between lectures, labs and late-night study sessions, delivered to
          your hostel gate.
        </Text>

        {/* A9: exactly one of these shows: loading, error, empty catalogue or the grid */}
        {loading ? (
          <View style={styles.messageBox}>
            <ActivityIndicator size="large" color={colors.navy} />
            <Text style={styles.messageText}>Loading categories...</Text>
          </View>
        ) : errorMessage ? (
          <View style={styles.messageBox}>
            <View accessibilityRole="alert">
              <Text style={[styles.messageTitle, styles.errorTitle]}>Could not load categories</Text>
              <Text style={styles.messageText}>{errorMessage}</Text>
            </View>
            {/* Without .env a retry cannot help, so there is no button. */}
            {catalogue && <RetryButton label="Retry loading categories" onPress={handleRetry} />}
          </View>
        ) : categories.length === 0 ? (
          <View style={styles.messageBox}>
            <Text style={styles.messageTitle}>No categories yet</Text>
            <Text style={styles.messageText}>The store has not added any categories. Check back soon.</Text>
          </View>
        ) : (
          // A2: grid built with map + a stable key
          <View style={styles.grid}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
            ))}
          </View>
        )}
      </ScrollView>

      {/* A13: below the ScrollView, so the last category can always be reached */}
      <FloatingCartBar />
    </SafeAreaView>
  );
}

// A13: on Android the tab navigator already keeps content above the tab bar. On iOS we do it here.
const safeEdges: Edge[] = Platform.OS === 'ios' ? ['top', 'bottom'] : ['top'];

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: colors.navy,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap', // with large text the button moves below the name instead of splitting it
    gap: 12,
  },
  accountButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 24,
  },
  accountButtonPressed: {
    opacity: 0.6,
  },
  accountText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    marginTop: 4,
    fontSize: 15,
    color: '#DCE6F2',
  },
  locationRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap', // on a narrow phone the badge moves to the next line instead of overflowing
    gap: 8,
  },
  locationText: {
    fontSize: 13,
    color: '#FFFFFF',
    flexShrink: 1,
  },
  openBadge: {
    backgroundColor: colors.amber,
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  openBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.navy,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 12,
    color: colors.text,
  },
  clearButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.navy,
  },
  searchPreview: {
    marginTop: 8,
    fontSize: 14,
    fontStyle: 'italic',
    color: colors.muted,
  },
  sectionTitle: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  sectionIntro: {
    marginTop: 6,
    marginBottom: 14,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
  messageBox: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 24,
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  errorTitle: {
    color: colors.danger,
  },
  messageText: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
