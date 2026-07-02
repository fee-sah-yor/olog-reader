import * as DocumentPicker from 'expo-document-picker';
import { Pressable, Text } from 'react-native';

import { useReader } from '@/providers/ReaderProvider';

export function UploadButton() {
  const { addDocuments, styles } = useReader();

  const handleUpload = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      multiple: true,
      type: ['application/pdf', 'application/epub+zip'],
    });

    if (!result.canceled) {
      addDocuments(result.assets);
    }
  };

  return (
    <Pressable
      accessibilityLabel="Add PDF or EPUB"
      onPress={handleUpload}
      style={[styles.iconButton, styles.addButton]}
    >
      <Text style={styles.addText}>+</Text>
    </Pressable>
  );
}
