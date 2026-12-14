import { Redirect, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View, useColorScheme } from 'react-native';

import { Screen } from '@/components/screen';
import { Stamp } from '@/components/stamp';
import { findFeature } from '@/constants/features';
import { DisplayFont, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Placeholder for every section that has no screen of its own yet.
 * When a section is built, add src/app/<id>.tsx; that file wins over this one.
 */
export default function SectionScreen() {
  const { bolum } = useLocalSearchParams<{ bolum: string }>();
  const feature = findFeature(bolum);
  const theme = useTheme();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  if (!feature) return <Redirect href="/" />;

  const { background, foreground } = feature.ink[scheme];

  return (
    <Screen>
      <View style={[styles.label, { backgroundColor: background }]}>
        <View style={[styles.frame, { borderColor: foreground }]}>
          <View style={[styles.innerFrame, { borderColor: foreground }]}>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: foreground }]}
              maxFontSizeMultiplier={1.3}>
              {feature.title.toLocaleUpperCase('tr-TR')}
            </Text>
            <Stamp color={foreground} size="large" />
          </View>
        </View>
      </View>
      <Text style={[styles.body, { color: theme.text }]}>{feature.description}</Text>
      <Text style={[styles.note, { color: theme.textSecondary }]}>
        Bu bölüm henüz hazırlanıyor. Geri ya da ana sayfa butonuyla dönebilirsin.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: {
    borderRadius: 12,
    padding: Spacing.two,
  },
  frame: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 4,
  },
  innerFrame: {
    borderWidth: 1,
    borderRadius: 4,
    minHeight: 220,
    padding: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.four,
  },
  title: {
    fontFamily: DisplayFont,
    fontSize: 48,
    lineHeight: 58,
    letterSpacing: 1,
    textAlign: 'center',
  },
  body: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '600',
    marginTop: Spacing.four,
  },
  note: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: Spacing.two,
  },
});
