import { NativeTabs } from 'expo-router/unstable-native-tabs';

import { useReader } from '@/providers/ReaderProvider';

export default function TabLayout() {
  const { colors } = useReader();

  return (
    <NativeTabs
      backgroundColor={colors.surface}
      iconColor={{ default: colors.secondary, selected: colors.accent }}
      indicatorColor={colors.accent}
      labelStyle={{
        default: { color: colors.secondary, fontSize: 12, fontWeight: '500' },
        selected: { color: colors.accent, fontSize: 12, fontWeight: '700' },
      }}
    >
      <NativeTabs.Trigger name="library">
        <NativeTabs.Trigger.Label>Library</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="discover">
        <NativeTabs.Trigger.Label>Discover</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

