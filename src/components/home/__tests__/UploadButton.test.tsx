import * as DocumentPicker from 'expo-document-picker';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { createMockReader } from '@/test-utils/createMockReader';

import { UploadButton } from '../UploadButton';

let mockReader = createMockReader();

jest.mock('@/providers/ReaderProvider', () => ({
  useReader: () => mockReader,
}));

describe('UploadButton', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockReader = createMockReader();
  });

  it('opens the document picker for PDF and EPUB uploads', async () => {
    const assets = [
      {
        mimeType: 'application/pdf',
        name: 'Sample Book.pdf',
        size: 1024,
        uri: 'file:///sample-book.pdf',
      },
    ];

    jest.mocked(DocumentPicker.getDocumentAsync).mockResolvedValue({
      assets,
      canceled: false,
    } as never);

    const { getByLabelText } = await render(<UploadButton />);

    fireEvent.press(getByLabelText('Add PDF or EPUB'));

    await waitFor(() => {
      expect(DocumentPicker.getDocumentAsync).toHaveBeenCalledWith({
        copyToCacheDirectory: true,
        multiple: true,
        type: ['application/pdf', 'application/epub+zip'],
      });
      expect(mockReader.addDocuments).toHaveBeenCalledWith(assets);
    });
  });

  it('does not add documents when the picker is cancelled', async () => {
    jest.mocked(DocumentPicker.getDocumentAsync).mockResolvedValue({
      assets: null,
      canceled: true,
    } as never);

    const { getByLabelText } = await render(<UploadButton />);

    fireEvent.press(getByLabelText('Add PDF or EPUB'));

    await waitFor(() => {
      expect(DocumentPicker.getDocumentAsync).toHaveBeenCalled();
      expect(mockReader.addDocuments).not.toHaveBeenCalled();
    });
  });
});
