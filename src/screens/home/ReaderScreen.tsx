import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';
import WebView, { type WebViewMessageEvent } from 'react-native-webview';

import { useReader } from '@/providers/ReaderProvider';
import { extractEpubHtml } from '@/utils/bookAssets';
import { buildReaderHtml } from '@/utils/readerHtml';

type ReaderMessage = {
  page?: number;
  progress?: number;
  type?: string;
};

export default function ReaderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, getBook, styles, updateBookProgress } = useReader();
  const book = id ? getBook(id) : undefined;
  const [epubBody, setEpubBody] = useState<string | undefined>();

  useEffect(() => {
    let isMounted = true;

    if (book?.readerType === 'epub') {
      extractEpubHtml(book.base64).then((html) => {
        if (isMounted) {
          setEpubBody(html);
        }
      });
    }

    return () => {
      isMounted = false;
    };
  }, [book?.base64, book?.readerType]);

  const readerHtml = useMemo(() => {
    if (!book) {
      return undefined;
    }

    return buildReaderHtml({
      accent: colors.accent,
      background: colors.background,
      book,
      epubBody,
      ink: colors.ink,
      secondary: colors.secondary,
    });
  }, [book, colors, epubBody]);

  const handleMessage = (event: WebViewMessageEvent) => {
    if (!book) {
      return;
    }

    try {
      const message = JSON.parse(event.nativeEvent.data) as ReaderMessage;

      if (message.type === 'progress' && typeof message.progress === 'number') {
        updateBookProgress(book.id, message.progress, message.page);
      }
    } catch {
      undefined;
    }
  };

  const openExternal = async () => {
    if (book?.uri) {
      await Linking.openURL(book.uri);
    }
  };

  if (!book) {
    return (
      <SafeAreaView style={styles.readerRoot}>
        <View style={styles.readerHeader}>
          <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={styles.readerBackButton}>
            <Text style={styles.readerBackText}>‹</Text>
          </Pressable>
          <View style={styles.readerTitleWrap}>
            <Text style={styles.readerTitle}>Book not found</Text>
            <Text style={styles.readerMeta}>Return to your library and choose another book.</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const canRender = book.readerType === 'pdf' || book.readerType === 'epub';

  return (
    <SafeAreaView style={styles.readerRoot}>
      <View style={styles.readerHeader}>
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} style={styles.readerBackButton}>
          <Text style={styles.readerBackText}>‹</Text>
        </Pressable>
        <View style={styles.readerTitleWrap}>
          <Text style={styles.readerTitle} numberOfLines={1}>
            {book.title}
          </Text>
          <Text style={styles.readerMeta}>
            {book.readerType?.toUpperCase() ?? 'BOOK'} - {book.progress}% read
          </Text>
        </View>
      </View>

      {canRender && readerHtml ? (
        <WebView
          allowFileAccess
          allowUniversalAccessFromFileURLs
          javaScriptEnabled
          originWhitelist={['*']}
          onMessage={handleMessage}
          source={{ html: readerHtml }}
          style={styles.readerWebView}
        />
      ) : (
        <View style={styles.readerFallback}>
          <Text style={styles.readerFallbackTitle}>Reader preview unavailable</Text>
          <Text style={styles.readerFallbackText}>
            Upload a PDF or EPUB to read it here. Other library items keep their 3D cover preview but do not have document content.
          </Text>
          {book.uri ? (
            <Pressable onPress={openExternal} style={styles.readerFallbackButton}>
              <Text style={styles.readerFallbackButtonText}>Open externally</Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
}

