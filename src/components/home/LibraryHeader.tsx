import { Text, View } from 'react-native';

import { useReader } from '@/providers/ReaderProvider';

import { AvatarButton } from './AvatarButton';
import { SearchBar } from './SearchBar';
import { UploadButton } from './UploadButton';

type AppHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  showUpload?: boolean;
};

export function AppHeader({ eyebrow, title, subtitle, showUpload = true }: AppHeaderProps) {
  const { styles } = useReader();

  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.screenTitle}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        <View style={styles.headerActions}>
          {showUpload ? <UploadButton /> : null}
          <AvatarButton />
        </View>
      </View>

      <SearchBar />
    </View>
  );
}

export const LibraryHeader = AppHeader;
