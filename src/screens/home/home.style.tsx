import { Dimensions, StyleSheet } from 'react-native';

export const SCREEN_WIDTH = Dimensions.get('window').width;
export const HORIZONTAL_PADDING = 20;
export const GRID_GAP = 16;
export const GRID_COVER_WIDTH = (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - GRID_GAP) / 2;
export const GRID_COVER_HEIGHT = GRID_COVER_WIDTH * 1.34;
export const SHELF_COVER_WIDTH = 132;
export const SHELF_COVER_HEIGHT = 184;
export const SHELF_GAP = 18;
export const MAX_TOUCH_TILT = 17;
export const MAX_SCROLL_TILT = 18;

export type ReaderColors = {
  background: string;
  surface: string;
  elevated: string;
  ink: string;
  secondary: string;
  muted: string;
  border: string;
  accent: string;
  accentSoft: string;
  coverPalette: readonly string[];
};

export const accentOptions = ['#C9683F', '#635BFF', '#00A88F', '#B54708'] as const;

export function getReaderColors(theme: 'light' | 'dark', accent: string = accentOptions[0]): ReaderColors {
  if (theme === 'dark') {
    return {
      background: '#171412',
      surface: '#211D19',
      elevated: '#2A251F',
      ink: '#FAF8F4',
      secondary: '#C9BFB3',
      muted: '#8E8377',
      border: '#3A332C',
      accent,
      accentSoft: '#33231C',
      coverPalette: ['#4F624E', '#80623B', '#456171', '#8A482E', '#655B72', '#2E2B27'],
    };
  }

  return {
    background: '#FAF8F4',
    surface: '#FFFFFF',
    elevated: '#F1ECE3',
    ink: '#1B1A17',
    secondary: '#6E6A61',
    muted: '#A19A8F',
    border: '#E9E5DC',
    accent,
    accentSoft: '#F6E7DE',
    coverPalette: ['#B8C4B0', '#C9A97E', '#A9BFC9', '#C9683F', '#9E93A6', '#3C3A35'],
  };
}

export function createHomeStyles(colors: ReaderColors) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    pageContent: {
      paddingBottom: 36,
    },
    header: {
      paddingHorizontal: HORIZONTAL_PADDING,
      paddingTop: 16,
      paddingBottom: 14,
    },
    headerTopRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 14,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
    },
    screenTitle: {
      color: colors.ink,
      fontSize: 30,
      fontWeight: '600',
      letterSpacing: 0,
      lineHeight: 34,
      marginTop: 3,
    },
    subtitle: {
      color: colors.secondary,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 4,
      maxWidth: 310,
    },
    headerActions: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 10,
    },
    avatarButton: {
      alignItems: 'center',
      backgroundColor: colors.ink,
      borderRadius: 18,
      height: 36,
      justifyContent: 'center',
      width: 36,
    },
    avatarText: {
      color: colors.background,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 16,
    },
    iconButton: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      height: 36,
      justifyContent: 'center',
      width: 36,
    },
    addButton: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    addText: {
      color: '#FFFFFF',
      fontSize: 24,
      fontWeight: '400',
      lineHeight: 28,
      marginTop: -2,
    },
    searchRow: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      flexDirection: 'row',
      gap: 10,
      height: 44,
      paddingHorizontal: 12,
    },
    searchInput: {
      color: colors.ink,
      flex: 1,
      fontSize: 15,
      lineHeight: 18,
      padding: 0,
    },
    searchGlyph: {
      height: 18,
      position: 'relative',
      width: 18,
    },
    searchCircle: {
      borderColor: colors.ink,
      borderRadius: 7,
      borderWidth: 1.6,
      height: 13,
      left: 1,
      position: 'absolute',
      top: 1,
      width: 13,
    },
    searchHandle: {
      backgroundColor: colors.ink,
      borderRadius: 1,
      height: 7,
      left: 12,
      position: 'absolute',
      top: 12,
      transform: [{ rotate: '-45deg' }],
      width: 1.6,
    },
    emptyState: {
      alignItems: 'center',
      paddingHorizontal: HORIZONTAL_PADDING,
      paddingVertical: 60,
    },
    emptyTitle: {
      color: colors.ink,
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
    },
    emptyText: {
      color: colors.secondary,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 6,
      textAlign: 'center',
    },
    gridContent: {
      paddingBottom: 36,
      paddingHorizontal: HORIZONTAL_PADDING,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: GRID_GAP,
    },
    gridItem: {
      marginBottom: 10,
      width: GRID_COVER_WIDTH,
    },
    cover: {
      borderColor: 'rgba(27, 26, 23, 0.08)',
      borderRadius: 10,
      borderWidth: StyleSheet.hairlineWidth,
      justifyContent: 'space-between',
      overflow: 'hidden',
      padding: 12,
      shadowColor: colors.ink,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.14,
      shadowRadius: 18,
    },
    book3dStage: {
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'visible',
    },
    book3dWrap: {
      overflow: 'visible',
      position: 'relative',
    },
    bookPageBlock: {
      backgroundColor: '#F8F0E4',
      borderColor: 'rgba(27, 26, 23, 0.12)',
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      bottom: -8,
      position: 'absolute',
      right: -9,
      top: 8,
      width: 18,
      transform: [{ skewY: '10deg' }],
    },
    bookSpineBlock: {
      backgroundColor: 'rgba(27, 26, 23, 0.22)',
      borderBottomLeftRadius: 10,
      borderTopLeftRadius: 10,
      bottom: 0,
      left: -10,
      opacity: 0.65,
      position: 'absolute',
      top: 10,
      width: 16,
      transform: [{ skewY: '-12deg' }],
    },
    // book3dShadow: {
    //   backgroundColor: 'rgba(27, 26, 23, 0.16)',
    //   borderRadius: 999,
    //   bottom: -16,
    //   height: 20,
    //   left: 10,
    //   position: 'absolute',
    //   right: -10,
    //   transform: [{ scaleX: 0.94 }],
    // },
    coverImage: {
      bottom: 0,
      left: '-20%',
      opacity: 0.78,
      position: 'absolute',
      right: 0,
      top: '-20%',
      backgroundPosition:"contain"
    },
    coverSheen: {
      backgroundColor: 'rgba(255, 255, 255, 0.28)',
      bottom: -30,
      left: 22,
      position: 'absolute',
      top: -30,
      width: 34,
      transform: [{ rotate: '18deg' }],
    },
    coverTopRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    kindPill: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 7,
      borderWidth: StyleSheet.hairlineWidth,
      color: colors.ink,
      fontSize: 11,
      fontWeight: '500',
      lineHeight: 14,
      overflow: 'hidden',
      paddingHorizontal: 7,
      paddingVertical: 3,
    },
    coverDot: {
      backgroundColor: colors.surface,
      borderRadius: 4,
      height: 8,
      opacity: 0.68,
      width: 8,
    },
    coverSpine: {
      backgroundColor: colors.ink,
      bottom: 0,
      left: 0,
      opacity: 0.08,
      position: 'absolute',
      top: 0,
      width: 8,
    },
    coverTextWrap: {
      gap: 10,
    },
    coverTitle: {
      color: colors.ink,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 18,
    },
    progressTrack: {
      backgroundColor: colors.surface,
      borderRadius: 8,
      height: 5,
      overflow: 'hidden',
    },
    progressFill: {
      backgroundColor: colors.accent,
      borderRadius: 8,
      height: 5,
    },
    itemTitle: {
      color: colors.ink,
      fontSize: 13,
      fontWeight: '500',
      lineHeight: 17,
      marginTop: 10,
    },
    itemMeta: {
      color: colors.secondary,
      fontSize: 11,
      fontWeight: '400',
      lineHeight: 15,
      marginTop: 3,
    },
    readerRoot: {
      flex: 1,
      backgroundColor: colors.background,
    },
    readerHeader: {
      alignItems: 'center',
      borderBottomColor: colors.border,
      borderBottomWidth: StyleSheet.hairlineWidth,
      flexDirection: 'row',
      gap: 12,
      paddingHorizontal: HORIZONTAL_PADDING,
      paddingVertical: 12,
    },
    readerBackButton: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      height: 36,
      justifyContent: 'center',
      width: 36,
    },
    readerBackText: {
      color: colors.ink,
      fontSize: 22,
      lineHeight: 24,
    },
    readerTitleWrap: {
      flex: 1,
    },
    readerTitle: {
      color: colors.ink,
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 20,
    },
    readerMeta: {
      color: colors.secondary,
      fontSize: 12,
      lineHeight: 16,
      marginTop: 2,
    },
    readerWebView: {
      flex: 1,
      backgroundColor: colors.background,
    },
    readerFallback: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: HORIZONTAL_PADDING,
    },
    readerFallbackTitle: {
      color: colors.ink,
      fontSize: 22,
      fontWeight: '600',
      lineHeight: 28,
      textAlign: 'center',
    },
    readerFallbackText: {
      color: colors.secondary,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 8,
      textAlign: 'center',
    },
    readerFallbackButton: {
      backgroundColor: colors.accent,
      borderRadius: 8,
      marginTop: 18,
      paddingHorizontal: 16,
      paddingVertical: 11,
    },
    readerFallbackButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
      lineHeight: 18,
    },
    discoverContent: {
      paddingBottom: 36,
    },
    shelf: {
      marginBottom: 30,
    },
    shelfTitle: {
      color: colors.ink,
      fontSize: 22,
      fontWeight: '600',
      letterSpacing: 0,
      lineHeight: 26,
      marginBottom: 14,
      paddingHorizontal: HORIZONTAL_PADDING,
    },
    shelfContent: {
      gap: SHELF_GAP,
      paddingHorizontal: HORIZONTAL_PADDING,
      paddingRight: HORIZONTAL_PADDING + 28,
    },
    shelfItem: {
      width: SHELF_COVER_WIDTH,
    },
    shelfItemTitle: {
      color: colors.ink,
      fontSize: 13,
      fontWeight: '500',
      lineHeight: 17,
      marginTop: 10,
    },
    profileCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      marginHorizontal: HORIZONTAL_PADDING,
      padding: 16,
    },
    profileAvatar: {
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: colors.ink,
      borderRadius: 28,
      height: 56,
      justifyContent: 'center',
      marginBottom: 12,
      width: 56,
    },
    profileAvatarText: {
      color: colors.background,
      fontSize: 18,
      fontWeight: '700',
    },
    profileTitle: {
      color: colors.ink,
      fontSize: 22,
      fontWeight: '600',
      lineHeight: 27,
    },
    profileText: {
      color: colors.secondary,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 4,
    },
    settingGroup: {
      marginTop: 22,
    },
    settingLabel: {
      color: colors.ink,
      fontSize: 15,
      fontWeight: '600',
      lineHeight: 20,
      marginBottom: 10,
    },
    segmentedRow: {
      flexDirection: 'row',
      gap: 8,
    },
    settingButton: {
      alignItems: 'center',
      backgroundColor: colors.elevated,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: StyleSheet.hairlineWidth,
      flex: 1,
      paddingVertical: 10,
    },
    activeSettingButton: {
      backgroundColor: colors.accentSoft,
      borderColor: colors.accent,
    },
    settingButtonText: {
      color: colors.secondary,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 16,
      textTransform: 'capitalize',
    },
    activeSettingButtonText: {
      color: colors.accent,
    },
    accentRow: {
      flexDirection: 'row',
      gap: 12,
    },
    accentSwatch: {
      borderRadius: 18,
      height: 36,
      width: 36,
    },
    activeAccentSwatch: {
      borderColor: colors.ink,
      borderWidth: 3,
    },
  });
}

export const colors = getReaderColors('light');
export const styles = createHomeStyles(colors);
