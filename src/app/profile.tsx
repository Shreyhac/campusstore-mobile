import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

import { loadProfile, type ProfileResult } from '../../utils/loadProfile';
import type { Profile } from '../../utils/profileFromUser';

// A18: shows the signed-in student. Guests are sent to the account form.
// This is only for convenience. What someone may read or change is decided by RLS in the database.
export default function ProfileScreen() {
  const router = useRouter();
  // null means still checking. A new check starts from null, so old details never stay on screen.
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    // Set to false on cleanup, so a late answer cannot update a screen that is gone.
    let active = true;

    loadProfile().then((loaded) => {
      if (!active) return;
      if (loaded.status === 'guest') router.replace('/signup');
      else setResult(loaded);
    });

    return () => {
      active = false;
    };
  }, [attempt, router]);

  const retry = () => {
    setResult(null);
    setAttempt((current) => current + 1);
  };

  const goHome = () => router.dismissTo('/');

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {result === null || result.status === 'guest' ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={colors.navy} />
            <Text style={styles.text}>Checking your account...</Text>
          </View>
        ) : result.status === 'ready' ? (
          <>
            <ProfileCard profile={result.profile} />
            <ActionButton label="Go to Home" onPress={goHome} />
          </>
        ) : result.status === 'expired' ? (
          <ProblemView title="Please sign in again" text="Your session has ended.">
            <ActionButton label="Sign In" onPress={() => router.replace('/signup')} />
            <ActionButton label="Go to Home" onPress={goHome} secondary />
          </ProblemView>
        ) : result.status === 'notConfigured' ? (
          <ProblemView title="Accounts are not set up" text="You can still browse and fill your cart.">
            <ActionButton label="Go to Home" onPress={goHome} />
          </ProblemView>
        ) : (
          <ProblemView
            title={result.status === 'offline' ? 'Could not connect' : 'Could not load your profile'}
            text={
              result.status === 'offline'
                ? 'Check your internet and try again.'
                : 'Something went wrong. Please try again.'
            }>
            <ActionButton label="Retry" onPress={retry} />
            <ActionButton label="Go to Home" onPress={goHome} secondary />
          </ProblemView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <View style={styles.card}>
      {/* The name is right below, so a screen reader can skip the initials. */}
      <View style={styles.avatar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text style={styles.initials} maxFontSizeMultiplier={1.3}>
          {profile.initials}
        </Text>
      </View>
      <Text style={styles.name} accessibilityRole="header">
        {profile.name}
      </Text>
      <DetailRow label="Email" value={profile.email} />
      <DetailRow label="Member since" value={profile.memberSince} />
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row} accessible>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

type ProblemViewProps = {
  title: string;
  text: string;
  children: React.ReactNode;
};

function ProblemView({ title, text, children }: ProblemViewProps) {
  return (
    <View style={styles.center}>
      <View accessibilityRole="alert">
        <Text style={styles.problemTitle}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
      {children}
    </View>
  );
}

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  secondary?: boolean;
};

function ActionButton({ label, onPress, secondary = false }: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 84,
    height: 84,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 42,
    backgroundColor: colors.navy,
  },
  initials: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  name: {
    marginTop: 12,
    marginBottom: 12,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.navy,
  },
  row: {
    alignSelf: 'stretch',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowLabel: {
    fontSize: 13,
    color: colors.muted,
  },
  rowValue: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  problemTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  text: {
    marginTop: 8,
    fontSize: 15,
    textAlign: 'center',
    color: colors.muted,
  },
  button: {
    marginTop: 16,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  buttonSecondary: {
    marginTop: 10,
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonTextSecondary: {
    color: colors.navy,
  },
  pressed: {
    opacity: 0.7,
  },
});
