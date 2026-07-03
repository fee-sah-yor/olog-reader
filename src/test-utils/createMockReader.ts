import {
  accentOptions,
  createHomeStyles,
  getReaderColors,
  type ReaderColors,
} from '@/screens/home/home.style';
import type { LibraryItem, ThemePreference } from '@/screens/home/types';

type MockReader = {
  accent: string;
  addDocuments: jest.Mock;
  colors: ReaderColors;
  getBook: jest.Mock<LibraryItem | undefined, [string]>;
  library: LibraryItem[];
  searchQuery: string;
  setAccent: jest.Mock;
  setSearchQuery: jest.Mock;
  setThemePreference: jest.Mock;
  styles: ReturnType<typeof createHomeStyles>;
  themePreference: ThemePreference;
  updateBookProgress: jest.Mock;
};

export function createMockReader(overrides: Partial<MockReader> = {}): MockReader {
  const colors = overrides.colors ?? getReaderColors('light');

  return {
    accent: accentOptions[0],
    addDocuments: jest.fn(),
    colors,
    getBook: jest.fn(),
    library: [],
    searchQuery: '',
    setAccent: jest.fn(),
    setSearchQuery: jest.fn(),
    setThemePreference: jest.fn(),
    styles: createHomeStyles(colors),
    themePreference: 'system',
    updateBookProgress: jest.fn(),
    ...overrides,
  };
}
