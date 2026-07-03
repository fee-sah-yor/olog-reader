import type { ImageSourcePropType } from 'react-native';

export type LibraryKind = 'doc' | 'audio' | 'epub' | 'notes' | 'pdf' | 'slides';

export type LibraryItem = {
  base64?: string;
  coverAsset?: ImageSourcePropType;
  coverUri?: string;
  fileName?: string;
  fileAsset?: number;
  id: string;
  lastOpenedPage?: number;
  title: string;
  kind: LibraryKind;
  progress: number;
  readerType?: 'pdf' | 'epub' | 'unsupported';
  mimeType?: string;
  size?: number;
  source: 'sample' | 'upload';
  uri?: string;
};

export type DiscoverItem = {
  coverAsset?: ImageSourcePropType;
  id: string;
  title: string;
  shelf: string;
};

export type TabKey = 'library' | 'discover';

export type ThemePreference = 'system' | 'light' | 'dark';
