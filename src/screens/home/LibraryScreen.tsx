import { SafeAreaView } from 'react-native';

import { AppHeader, BookGrid } from '@/components/home';
import { useReader } from '@/providers/ReaderProvider';

import { kindLabels } from './data';

export default function LibraryScreen() {
  const { library, searchQuery, styles } = useReader();
  const query = searchQuery.trim().toLowerCase();
  const books = query
    ? library.filter((item) => {
        const format = kindLabels[item.kind].toLowerCase();

        return item.title.toLowerCase().includes(query) || item.kind.includes(query) || format.includes(query);
      })
    : library;

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader
        eyebrow="Olog reader"
        title="Library"
        subtitle="Your reading desk for PDFs, EPUBs, notes, audio, and saved research."
      />
      <BookGrid books={books} />
    </SafeAreaView>
  );
}

