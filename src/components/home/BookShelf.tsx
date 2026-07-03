import { Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

import {
  SHELF_COVER_HEIGHT,
  SHELF_COVER_WIDTH,
} from '@/screens/home/home.style';
import type { DiscoverItem } from '@/screens/home/types';
import { useReader } from '@/providers/ReaderProvider';

import { BookCover } from './BookCover';

type BookShelfProps = {
  title: string;
  items: DiscoverItem[];
};

export function BookShelf({ title, items }: BookShelfProps) {
  const { styles } = useReader();
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  return (
    <View style={styles.shelf}>
      <Text style={styles.shelfTitle}>{title}</Text>

      <Animated.ScrollView
        horizontal
        bounces
        decelerationRate="fast"
        nestedScrollEnabled
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        testID="book-shelf-scroll"
        contentContainerStyle={styles.shelfContent}
      >
        {items.map((item, index) => (
          <View key={item.id} style={styles.shelfItem}>
            <BookCover
              coverAsset={item.coverAsset}
              id={item.id}
              title={item.title}
              width={SHELF_COVER_WIDTH}
              height={SHELF_COVER_HEIGHT}
              tiltMode="scroll"
              scrollX={scrollX}
              scrollIndex={index}
            />

            <Text style={styles.shelfItemTitle} numberOfLines={2}>
              {item.title}
            </Text>
          </View>
        ))}
      </Animated.ScrollView>
    </View>
  );
}
