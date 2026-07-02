import { Image, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { kindLabels } from '@/screens/home/data';
import {
  HORIZONTAL_PADDING,
  MAX_SCROLL_TILT,
  MAX_TOUCH_TILT,
  SCREEN_WIDTH,
  SHELF_COVER_WIDTH,
  SHELF_GAP,
} from '@/screens/home/home.style';
import type { LibraryItem, LibraryKind } from '@/screens/home/types';
import { useReader } from '@/providers/ReaderProvider';

type BookCoverProps = {
  book?: LibraryItem;
  coverAsset?: LibraryItem['coverAsset'];
  coverUri?: string;
  id: string;
  title: string;
  width: number;
  height: number;
  kind?: LibraryKind;
  progress?: number;
  tiltMode: 'touch' | 'scroll';
  scrollX?: SharedValue<number>;
  scrollIndex?: number;
};

function getCoverColor(seed: string, palette: readonly string[]) {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % palette.length;
  }

  return palette[Math.abs(hash)];
}

export function BookCover({
  book,
  coverAsset,
  coverUri,
  id,
  title,
  width,
  height,
  kind,
  progress,
  tiltMode,
  scrollX,
  scrollIndex = 0,
}: BookCoverProps) {
  const { colors, styles } = useReader();
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const coverColor = getCoverColor(id, colors.coverPalette);

  const gesture = Gesture.Pan()
    .onBegin((event) => {
      if (tiltMode !== 'touch') {
        return;
      }

      rotateY.value = interpolate(event.x, [0, width], [-MAX_TOUCH_TILT, MAX_TOUCH_TILT]);
      rotateX.value = interpolate(event.y, [0, height], [MAX_TOUCH_TILT, -MAX_TOUCH_TILT]);
    })
    .onUpdate((event) => {
      if (tiltMode !== 'touch') {
        return;
      }

      rotateY.value = interpolate(event.x, [0, width], [-MAX_TOUCH_TILT, MAX_TOUCH_TILT]);
      rotateX.value = interpolate(event.y, [0, height], [MAX_TOUCH_TILT, -MAX_TOUCH_TILT]);
    })
    .onFinalize(() => {
      rotateX.value = withSpring(0, { damping: 14, stiffness: 130 });
      rotateY.value = withSpring(0, { damping: 14, stiffness: 130 });
    });

  const animatedStyle = useAnimatedStyle(() => {
    if (tiltMode === 'scroll' && scrollX) {
      const itemCenter =
        HORIZONTAL_PADDING + scrollIndex * (SHELF_COVER_WIDTH + SHELF_GAP) + SHELF_COVER_WIDTH / 2;
      const viewportCenter = scrollX.value + SCREEN_WIDTH / 2;
      const distance = itemCenter - viewportCenter;
      const rotate = interpolate(
        distance,
        [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
        [MAX_SCROLL_TILT, 0, -MAX_SCROLL_TILT],
        'clamp'
      );

      return {
        transform: [{ perspective: 900 }, { rotateY: `${rotate}deg` }],
      };
    }

    return {
      transform: [
        { perspective: 900 },
        { rotateX: `${rotateX.value}deg` },
        { rotateY: `${rotateY.value}deg` },
      ],
    };
  });

  const cover = (
    <View style={[styles.book3dStage, { width: width + 18, height: height + 28 }]}>
      <View style={styles.book3dShadow} />
      <Animated.View style={[styles.book3dWrap, animatedStyle]}>
        <View style={[styles.bookPageBlock, { height: height - 8 }]} />
        <View style={[styles.bookSpineBlock, { height: height - 10 }]} />
        <View
          style={[
            styles.cover,
            {
              width,
              height,
              backgroundColor: coverColor,
            },
          ]}
        >
          {coverAsset || book?.coverAsset || coverUri || book?.coverUri ? (
            <Image
              source={coverAsset ?? book?.coverAsset ?? { uri: coverUri ?? book?.coverUri }}
              resizeMode="cover"
              style={styles.coverImage}
            />
          ) : null}
          <View style={styles.coverSheen} />
          <View style={styles.coverTopRow}>
            {kind ? <Text style={styles.kindPill}>{kindLabels[kind]}</Text> : <View />}
            <View style={styles.coverDot} />
          </View>

          <View style={styles.coverSpine} />

          <View style={styles.coverTextWrap}>
            <Text style={styles.coverTitle} numberOfLines={3}>
              {title}
            </Text>

            {typeof progress === 'number' ? (
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
            ) : null}
          </View>
        </View>
      </Animated.View>
    </View>
  );

  if (tiltMode === 'scroll') {
    return cover;
  }

  return <GestureDetector gesture={gesture}>{cover}</GestureDetector>;
}

export const Book3D = BookCover;
