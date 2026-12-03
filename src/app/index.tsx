import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

export default function HomeScreen() {
  return (
    // A1: SafeAreaView keeps content clear of the notch and status bar.
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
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

        {/* A1: search bar (uncontrolled for now: no state yet) */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, chargers..."
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            accessibilityLabel="Search CampusStore"
          />
        </View>

        {/* A1: category section title and intro (cards come in A2) */}
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything you need between lectures, labs and late-night study sessions, delivered to
          your hostel gate.
        </Text>
        <Text style={styles.sectionIntro}>
          Browse stationery, snacks and drinks, bottles and tiffins, hostel room gear, study tech
          and sports equipment, all from one place on campus.
        </Text>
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
  sectionTitle: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  sectionIntro: {
    marginTop: 6,
    marginBottom: 8,
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  },
});
