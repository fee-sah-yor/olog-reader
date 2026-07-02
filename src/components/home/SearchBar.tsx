import { TextInput, View } from 'react-native';

import { useReader } from '@/providers/ReaderProvider';

export function SearchBar() {
  const { colors, searchQuery, setSearchQuery, styles } = useReader();

  return (
    <View style={styles.searchRow}>
      <View style={styles.searchGlyph}>
        <View style={styles.searchCircle} />
        <View style={styles.searchHandle} />
      </View>

      <TextInput
        accessibilityLabel="Search library"
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={setSearchQuery}
        placeholder="Search books, notes, and shelves"
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={styles.searchInput}
        value={searchQuery}
      />
    </View>
  );
}

