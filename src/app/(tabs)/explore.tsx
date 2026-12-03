import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

// Simple data for the "How CampusStore works" list, rendered with map.
const steps = [
  { id: '1', title: 'Pick a category', detail: 'Tap any card on Home to open that category.' },
  { id: '2', title: 'Browse products', detail: 'Each category only shows items linked to it.' },
  { id: '3', title: 'Tap ADD', detail: 'Cart is coming soon. For now ADD shows a reminder.' },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          A browsing app for campus essentials: stationery, snacks, bottles, room gear and more.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Store hours</Text>
          <Text style={styles.infoText}>Monday to Saturday, 8 AM to 10 PM</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Pick-up point</Text>
          <Text style={styles.infoText}>Hostel Block C gate, North Campus</Text>
        </View>

        <Text style={styles.sectionTitle}>How it works</Text>
        {steps.map((step) => (
          <View key={step.id} style={styles.stepCard}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{step.id}</Text>
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDetail}>{step.detail}</Text>
            </View>
          </View>
        ))}

        {/* A3/A5: quick ways to show the two special states in the demo video */}
        <Text style={styles.sectionTitle}>Try the special screens</Text>
        <Pressable
          style={styles.linkButton}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/category/[id]', params: { id: 'lab' } })}>
          <Text style={styles.linkText}>Open an empty category (Lab Supplies)</Text>
        </Pressable>
        <Pressable
          style={styles.linkButton}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/category/[id]', params: { id: '999' } })}>
          <Text style={styles.linkText}>Open an invalid category (/category/999)</Text>
        </Pressable>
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
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.navy,
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 6,
    fontSize: 15,
    lineHeight: 21,
    color: colors.muted,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginTop: 10,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  infoText: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 10,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.amber,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontWeight: '800',
    color: colors.navy,
  },
  stepBody: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  stepDetail: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  linkButton: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.navy,
    padding: 14,
    marginBottom: 10,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.navy,
  },
});
