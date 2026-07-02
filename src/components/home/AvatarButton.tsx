import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

import { useReader } from '@/providers/ReaderProvider';

export function AvatarButton() {
  const { styles } = useReader();

  return (
    <Pressable
      accessibilityLabel="Open profile"
      onPress={() => router.push('/profile')}
      style={styles.avatarButton}
    >
      <Text style={styles.avatarText}>OA</Text>
    </Pressable>
  );
}

