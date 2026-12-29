import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';

import { supabase } from '../../utils/supabase';

// A17: a temporary page that proves the sign in worked. A18 adds the real profile.
export default function ProfileScreen() {
  const router = useRouter();
  const [isSignedIn, setIsSignedIn] = useState(false);

  // This page can also be opened with a link, so it checks for a session itself.
  useEffect(() => {
    let active = true;

    async function checkSession() {
      const result = await supabase?.auth.getSession().catch(() => null);
      if (!active) return;
      if (result?.data.session) setIsSignedIn(true);
      else router.replace('/signup');
    }

    checkSession();
    return () => {
      active = false;
    };
  }, [router]);

  if (!isSignedIn) {
    return (
      <View style={styles.screen}>
        <ActivityIndicator color={colors.navy} accessibilityLabel="Checking your account" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title} accessibilityRole="header">
        You are signed in
      </Text>
      <Text style={styles.text}>Your profile details will be shown here soon.</Text>
      <Pressable
        onPress={() => router.dismissTo('/')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Go to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.navy,
  },
  text: {
    marginTop: 6,
    fontSize: 15,
    textAlign: 'center',
    color: colors.muted,
  },
  button: {
    marginTop: 20,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: colors.navy,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});
