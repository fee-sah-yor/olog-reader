import { useMemo } from 'react';
import { SafeAreaView, ScrollView } from 'react-native';

import { AppHeader, BookShelf, EmptyState } from '@/components/home';
import { useReader } from '@/providers/ReaderProvider';

import { discoverItems } from './data';

export default function DiscoverScreen() {
  const { searchQuery, styles } = useReader();
  const query = searchQuery.trim().toLowerCase();

  const shelves = useMemo(() => {
    return ['Recommended for you', 'New this week'].map((shelf) => ({
      title: shelf,
      data: discoverItems.filter((item) => {
        if (!query) {
          return item.shelf === shelf;
        }

        return (
          item.shelf === shelf &&
          (item.title.toLowerCase().includes(query) || item.shelf.toLowerCase().includes(query))
        );
      }),
    }));
  }, [query]);

  const hasResults = shelves.some((shelf) => shelf.data.length > 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader
        eyebrow="Stripe Press mood"
        title="Discover"
        subtitle="Editorial shelves, new ideas, and book-like cards with soft motion."
      />

      {hasResults ? (
        <ScrollView
          contentContainerStyle={styles.discoverContent}
          directionalLockEnabled
          showsVerticalScrollIndicator={false}
        >
          {shelves.map((shelf) =>
            shelf.data.length > 0 ? (
              <BookShelf key={shelf.title} title={shelf.title} items={shelf.data} />
            ) : null
          )}
        </ScrollView>
      ) : (
        <EmptyState
          title="No recommendations found"
          message={`Nothing matches "${searchQuery}". Try another title or shelf.`}
        />
      )}
    </SafeAreaView>
  );
}

