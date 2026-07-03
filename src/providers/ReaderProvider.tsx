import { Asset } from 'expo-asset';
import * as SystemUI from 'expo-system-ui';
import * as FileSystem from 'expo-file-system/legacy';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { libraryItems } from '@/screens/home/data';
import {
  accentOptions,
  createHomeStyles,
  getReaderColors,
  type ReaderColors,
} from '@/screens/home/home.style';
import type { LibraryItem, LibraryKind, ThemePreference } from '@/screens/home/types';
import { extractBookCover } from '@/utils/bookAssets';

type PickedDocument = {
  mimeType?: string;
  name: string;
  size?: number;
  uri: string;
};

type ReaderContextValue = {
  accent: string;
  addDocuments: (documents: PickedDocument[]) => Promise<void>;
  colors: ReaderColors;
  getBook: (id: string) => LibraryItem | undefined;
  library: LibraryItem[];
  updateBookProgress: (id: string, progress: number, lastOpenedPage?: number) => void;
  searchQuery: string;
  setAccent: (accent: string) => void;
  setSearchQuery: (query: string) => void;
  setThemePreference: (preference: ThemePreference) => void;
  styles: ReturnType<typeof createHomeStyles>;
  themePreference: ThemePreference;
};

const ReaderContext = createContext<ReaderContextValue | null>(null);

function inferKind(document: PickedDocument): LibraryKind {
  const name = document.name.toLowerCase();
  const mimeType = document.mimeType?.toLowerCase() ?? '';

  if (mimeType.includes('epub') || name.endsWith('.epub')) {
    return 'epub';
  }

  return 'pdf';
}

function inferReaderType(document: PickedDocument): LibraryItem['readerType'] {
  const kind = inferKind(document);
  return kind === 'pdf' || kind === 'epub' ? kind : 'unsupported';
}

function cleanTitle(name: string) {
  return name.replace(/\.(pdf|epub)$/i, '').replace(/[-_]+/g, ' ').trim() || 'Untitled book';
}

export function ReaderProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [themePreference, setThemePreference] = useState<ThemePreference>('system');
  const [accent, setAccent] = useState<string>(accentOptions[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sampleItems, setSampleItems] = useState<LibraryItem[]>(libraryItems);
  const [uploads, setUploads] = useState<LibraryItem[]>([]);

  const resolvedTheme =
    themePreference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : themePreference;
  const colors = useMemo(() => getReaderColors(resolvedTheme, accent), [accent, resolvedTheme]);
  const styles = useMemo(() => createHomeStyles(colors), [colors]);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => undefined);
  }, [colors.background]);

  useEffect(() => {
    let isMounted = true;

    async function loadBundledBooks() {
      const resolvedItems = await Promise.all(
        libraryItems.map(async (book) => {
          if (!book.fileAsset || book.base64) {
            return book;
          }

          try {
            const asset = Asset.fromModule(book.fileAsset);
            await asset.downloadAsync();
            const uri = asset.localUri ?? asset.uri;
            const base64 = await FileSystem.readAsStringAsync(uri, {
              encoding: FileSystem.EncodingType.Base64,
            });

            return {
              ...book,
              base64,
              uri,
            };
          } catch {
            return book;
          }
        })
      );

      if (isMounted) {
        setSampleItems(resolvedItems);
      }
    }

    loadBundledBooks();

    return () => {
      isMounted = false;
    };
  }, []);

  const library = useMemo(() => [...uploads, ...sampleItems], [sampleItems, uploads]);

  const addDocuments = async (documents: PickedDocument[]) => {
    const mappedDocuments = await Promise.all(
      documents.map(async (document) => {
        let base64: string | undefined;

        try {
          base64 = await FileSystem.readAsStringAsync(document.uri, {
            encoding: FileSystem.EncodingType.Base64,
          });
        } catch {
          base64 = undefined;
        }

        const readerType = inferReaderType(document);
        const coverUri = await extractBookCover(base64, readerType);

        return {
          base64,
          fileName: document.name,
          coverUri,
          id: `upload-${document.uri}-${Date.now()}`,
          kind: inferKind(document),
          lastOpenedPage: 0,
          mimeType: document.mimeType,
          progress: 0,
          readerType,
          size: document.size,
          source: 'upload' as const,
          title: cleanTitle(document.name),
          uri: document.uri,
        };
      })
    );

    setUploads((currentUploads) => [
      ...mappedDocuments,
      ...currentUploads,
    ]);
  };

  const getBook = (id: string) => library.find((book) => book.id === id);

  const updateBookProgress = (id: string, progress: number, lastOpenedPage?: number) => {
    const nextProgress = Math.max(0, Math.min(100, Math.round(progress)));

    setUploads((currentUploads) =>
      currentUploads.map((book) =>
        book.id === id
          ? {
              ...book,
              lastOpenedPage,
              progress: nextProgress,
            }
          : book
      )
    );
    setSampleItems((currentSamples) =>
      currentSamples.map((book) =>
        book.id === id
          ? {
              ...book,
              lastOpenedPage,
              progress: nextProgress,
            }
          : book
      )
    );
  };

  const value = useMemo(
    () => ({
      accent,
      addDocuments,
      colors,
      getBook,
      library,
      searchQuery,
      setAccent,
      setSearchQuery,
      setThemePreference,
      styles,
      themePreference,
      updateBookProgress,
    }),
    [accent, colors, library, searchQuery, styles, themePreference]
  );

  return <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>;
}

export function useReader() {
  const context = useContext(ReaderContext);

  if (!context) {
    throw new Error('useReader must be used within ReaderProvider');
  }

  return context;
}
