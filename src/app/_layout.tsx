import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/constants/colors';

// A3: the ROOT navigator is a Stack.
// - "(tabs)" holds the Home and Explore tabs (it has no header of its own).
// - "category/[id]" is ONE dynamic screen that is pushed on top of the tabs.
export default function RootLayout() {
  return (
    <>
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
      </Stack>
    </>
  );
}
