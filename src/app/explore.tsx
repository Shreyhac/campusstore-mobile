import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

export default function ExploreScreen() {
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
    marginBottom: 16,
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
    marginBottom: 10,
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
});
