import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { useReader } from '@/providers/ReaderProvider';
import { accentOptions } from '@/screens/home/home.style';
import type { ThemePreference } from '@/screens/home/types';

const themeOptions: ThemePreference[] = ['system', 'light', 'dark'];

export default function ProfileScreen() {
  const {
    accent,
    colors,
    setAccent,
    setThemePreference,
    styles,
    themePreference,
  } = useReader();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View>
              <Text style={styles.eyebrow}>Profile</Text>
              <Text style={styles.screenTitle}>Appearance</Text>
              <Text style={styles.subtitle}>Tune the reading surface without leaving the app.</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>OA</Text>
          </View>
          <Text style={styles.profileTitle}>Olog Reader</Text>
          <Text style={styles.profileText}>Local prototype profile for testing library behavior.</Text>

          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Theme</Text>
            <View style={styles.segmentedRow}>
              {themeOptions.map((option) => {
                const active = option === themePreference;

                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setThemePreference(option)}
                    style={[styles.settingButton, active && styles.activeSettingButton]}
                  >
                    <Text style={[styles.settingButtonText, active && styles.activeSettingButtonText]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Accent</Text>
            <View style={styles.accentRow}>
              {accentOptions.map((option) => (
                <Pressable
                  key={option}
                  accessibilityLabel={`Use accent ${option}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: option === accent }}
                  onPress={() => setAccent(option)}
                  style={[
                    styles.accentSwatch,
                    { backgroundColor: option },
                    option === accent && styles.activeAccentSwatch,
                  ]}
                />
              ))}
            </View>
          </View>

          <View style={styles.settingGroup}>
            <Text style={styles.settingLabel}>Preview</Text>
            <View style={[styles.searchRow, { backgroundColor: colors.accentSoft }]}>
              <Text style={[styles.settingButtonText, { color: colors.accent }]}>
                Reading UI updates live
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

