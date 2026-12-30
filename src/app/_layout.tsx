import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { colors } from '@/constants/colors';
import { CartProvider } from '@/context/CartContext';

import { supabase } from '../../utils/supabase';

// A3: the ROOT navigator is a Stack.
// - "(tabs)" holds the Home and Explore tabs (it has no header of its own).
// - "category/[id]" is ONE dynamic screen that is pushed on top of the tabs.
// - "cart" is opened from the floating cart bar.
// - "profile" is opened from the Account button on Home. Without a session, "signup" replaces it.
// A11: CartProvider wraps the whole Stack, so every screen shares one cart.
export default function RootLayout() {
  // A19: a session is renewed about every hour. Do that only while the app is on the screen.
  // In a browser the SDK takes care of this itself.
  useEffect(() => {
    if (!supabase || Platform.OS === 'web') return;
    const { auth } = supabase;

    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') auth.startAutoRefresh();
      else auth.stopAutoRefresh();
    });

    return () => {
      subscription.remove();
      auth.stopAutoRefresh();
    };
  }, []);

  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.navy,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category', headerBackTitle: 'Home' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart', headerBackTitle: 'Back' }} />
        <Stack.Screen name="signup" options={{ title: 'Account', headerBackTitle: 'Home' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile', headerBackTitle: 'Home' }} />
      </Stack>
    </CartProvider>
  );
}
