import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { kindLabels } from '@/screens/home/data';
import {
  GRID_COVER_HEIGHT,
  GRID_COVER_WIDTH,
} from '@/screens/home/home.style';
import type { LibraryItem } from '@/screens/home/types';
import { useReader } from '@/providers/ReaderProvider';

import { BookCover } from './BookCover';
import { EmptyState } from './EmptyState';

type BookGridProps = {
  books: LibraryItem[];
};

export function BookGrid({ books }: BookGridProps) {
  const { searchQuery, styles } = useReader();

  if (books.length === 0) {
    return (
      <EmptyState
        title="No matching books"
        message={`Nothing matches "${searchQuery}". Try a title, format, or shelf name.`}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.gridContent} showsVerticalScrollIndicator={false}>
      <View style={styles.grid}>
        {books.map((item) => (
          <View key={item.id} style={styles.gridItem}>
            <Pressable
              accessibilityLabel={`Open ${item.title}`}
              onPress={() => router.push({ pathname: '/reader/[id]', params: { id: item.id } } as never)}
            >
              <BookCover
                book={item}
                id={item.id}
                title={item.title}
                kind={item.kind}
                progress={item.progress}
                width={GRID_COVER_WIDTH}
                height={GRID_COVER_HEIGHT}
                tiltMode="touch"
              />
            </Pressable>

            <Text style={styles.itemTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.itemMeta}>
              {kindLabels[item.kind]} - {item.progress}%
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
