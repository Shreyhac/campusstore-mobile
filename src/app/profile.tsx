import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';

import { loadProfile, type ProfileResult } from '../../utils/loadProfile';
import type { Profile } from '../../utils/profileFromUser';
import { signOut } from '../../utils/signOut';

// A18: shows the signed-in student. Guests are sent to the account form.
// This is only for convenience. What someone may read or change is decided by RLS in the database.
export default function ProfileScreen() {
  const router = useRouter();
  // null means still checking. A new check starts from null, so old details never stay on screen.
  const [result, setResult] = useState<ProfileResult | null>(null);
  // Every check gets a number. Only the newest one may update the screen.
  const latestCheckRef = useRef(0);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');
  // Two fast taps can both arrive before the button is redrawn. The ref blocks the second one.
  const signingOutRef = useRef(false);
  const isInFrontRef = useRef(false);

  const checkProfile = useCallback(async () => {
    latestCheckRef.current += 1;
    const thisCheck = latestCheckRef.current;
    setResult(null);

    const loaded = await loadProfile();
    if (thisCheck !== latestCheckRef.current) return;
    if (loaded.status === 'guest') router.replace('/signup');
    else setResult(loaded);
  }, [router]);

  // A19: useFocusEffect, not useEffect, so coming back to this screen checks the session again.
  useFocusEffect(
    useCallback(() => {
      isInFrontRef.current = true;
      checkProfile();
      return () => {
        isInFrontRef.current = false;
        // Leaving: ignore a late answer, and forget the details. Someone else may sign in meanwhile.
        latestCheckRef.current += 1;
        setResult(null);
      };
    }, [checkProfile])
  );

  const goHome = () => router.dismissTo('/');

  const handleSignOut = async () => {
    if (signingOutRef.current) return;
    signingOutRef.current = true;
    setIsSigningOut(true);
    setSignOutError('');

    const outcome = await signOut();
    signingOutRef.current = false;
    setIsSigningOut(false);
    // Another screen is in front now. This one checks the session again when it comes back.
    if (!isInFrontRef.current) return;

    if (outcome === 'failed') {
      setSignOutError('Could not log out. You are still signed in. Please try again.');
      return;
    }

    // CartProvider empties the cart as soon as the session is gone.
    setResult(null);
    router.replace(
      outcome === 'signedOut' ? '/signup' : { pathname: '/signup', params: { notice: 'offline' } }
    );
  };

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
            <ActionButton
              label={isSigningOut ? 'Logging out...' : 'Log Out'}
              onPress={handleSignOut}
              disabled={isSigningOut}
              secondary
            />
            {signOutError !== '' && (
              <Text style={styles.error} accessibilityLiveRegion="polite">
                {signOutError}
              </Text>
            )}
            <Text style={styles.text}>Logging out also empties your cart.</Text>
          </>
        ) : result.status === 'expired' ? (
          <ProblemView title="Please sign in again" text="Your session has ended.">
            <ActionButton label="Sign In" onPress={() => router.replace('/signup')} />
            <ActionButton label="Go to Home" onPress={goHome} secondary />
          </ProblemView>
        ) : result.status === 'notConfigured' ? (
          <ProblemView
            title="Accounts are not set up"
            text="Copy .env.example to .env and add your values.">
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
            <ActionButton label="Retry" onPress={checkProfile} />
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
  disabled?: boolean;
};

function ActionButton({ label, onPress, secondary = false, disabled = false }: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled, busy: disabled }}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        (pressed || disabled) && styles.pressed,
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
  error: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
    color: colors.danger,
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
