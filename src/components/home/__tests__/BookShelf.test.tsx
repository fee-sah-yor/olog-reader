import { render } from '@testing-library/react-native';

import type { DiscoverItem } from '@/screens/home/types';
import { createMockReader } from '@/test-utils/createMockReader';

import { BookShelf } from '../BookShelf';

let mockReader = createMockReader();

jest.mock('@/providers/ReaderProvider', () => ({
  useReader: () => mockReader,
}));

const items: DiscoverItem[] = [
  {
    id: 'recommended-one',
    shelf: 'Recommended for you',
    title: 'Recommended One',
  },
  {
    id: 'recommended-two',
    shelf: 'Recommended for you',
    title: 'Recommended Two',
  },
];

describe('BookShelf', () => {
  beforeEach(() => {
    mockReader = createMockReader();
  });

  it('renders a horizontally scrollable shelf', async () => {
    const { getAllByText, getByTestId, getByText } = await render(
      <BookShelf title="Recommended for you" items={items} />
    );

    expect(getByText('Recommended for you')).toBeTruthy();
    expect(getAllByText('Recommended One').length).toBeGreaterThan(0);
    expect(getAllByText('Recommended Two').length).toBeGreaterThan(0);

    const scrollView = getByTestId('book-shelf-scroll');

    expect(scrollView.props.horizontal).toBe(true);
    expect(scrollView.props.nestedScrollEnabled).toBe(true);
  });
});
