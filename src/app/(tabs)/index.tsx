import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { colors } from '@/constants/colors';
import { categories, Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();

  // A2: controlled search input. The text lives in state, and the TextInput shows that state.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  // A3: a category tap now navigates to the dynamic category screen (A2 showed an Alert here).
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    // A1: SafeAreaView keeps content clear of the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* A1: header with app identity */}
        <View style={styles.header}>
          <Text style={styles.appName}>CampusStore</Text>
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
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything you need between lectures, labs and late-night study sessions, delivered to
          your hostel gate.
        </Text>

        {/* A2: grid built from the categories array with map + a stable key */}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
