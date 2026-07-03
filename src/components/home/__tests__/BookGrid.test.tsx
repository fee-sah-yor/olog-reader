import { router } from 'expo-router';
import { fireEvent, render } from '@testing-library/react-native';

import type { LibraryItem } from '@/screens/home/types';
import { createMockReader } from '@/test-utils/createMockReader';

import { BookGrid } from '../BookGrid';

let mockReader = createMockReader();

jest.mock('@/providers/ReaderProvider', () => ({
  useReader: () => mockReader,
}));

const book: LibraryItem = {
  id: 'test-book',
  kind: 'pdf',
  progress: 42,
  readerType: 'pdf',
  source: 'sample',
  title: 'Test Book',
};

describe('BookGrid', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockReader = createMockReader();
  });

  it('renders book metadata and opens the reader route on press', async () => {
    const { getAllByText, getByLabelText, getByText } = await render(<BookGrid books={[book]} />);

    expect(getAllByText('Test Book').length).toBeGreaterThan(0);
    expect(getByText('PDF - 42%')).toBeTruthy();

    fireEvent.press(getByLabelText('Open Test Book'));

    expect(router.push).toHaveBeenCalledWith({
      pathname: '/reader/[id]',
      params: { id: 'test-book' },
    });
  });

  it('renders the empty state with the active query', async () => {
    mockReader = createMockReader({ searchQuery: 'missing' });

    const { getByText } = await render(<BookGrid books={[]} />);

    expect(getByText('No matching books')).toBeTruthy();
    expect(getByText('Nothing matches "missing". Try a title, format, or shelf name.')).toBeTruthy();
  });
});
