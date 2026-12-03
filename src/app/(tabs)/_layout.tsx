import { NativeTabs } from 'expo-router/native-tabs';

import { colors } from '@/constants/colors';

// A3: the tab navigator that came with the Expo template, now inside the (tabs) group.
// Each NativeTabs.Trigger name matches a file in this folder: index.tsx and explore.tsx.
export default function TabLayout() {
  return (
    <NativeTabs
      backgroundColor={colors.card}
      indicatorColor={colors.amber}
      labelStyle={{ selected: { color: colors.navy } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
