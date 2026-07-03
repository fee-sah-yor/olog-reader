import { fireEvent, render } from '@testing-library/react-native';

import { createMockReader } from '@/test-utils/createMockReader';

import { SearchBar } from '../SearchBar';

let mockReader = createMockReader();

jest.mock('@/providers/ReaderProvider', () => ({
  useReader: () => mockReader,
}));

describe('SearchBar', () => {
  beforeEach(() => {
    mockReader = createMockReader({ searchQuery: 'neural' });
  });

  it('shows the current query and reports text changes', async () => {
    const { getByLabelText } = await render(<SearchBar />);
    const input = getByLabelText('Search library');

    expect(input.props.value).toBe('neural');

    fireEvent.changeText(input, 'epub');

    expect(mockReader.setSearchQuery).toHaveBeenCalledWith('epub');
  });
});
