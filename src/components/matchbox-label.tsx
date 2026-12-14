import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';

import { Stamp } from '@/components/stamp';
import type { Feature } from '@/constants/features';
import { DisplayFont, Spacing } from '@/constants/theme';

type Props = {
  feature: Feature;
  onPress: () => void;
};

/**
 * A section drawn as a matchbox label: a flat field of ink with a double
 * printed frame inside, the title in heavy caps, and a stamp in the corner.
 */
export function MatchboxLabel({ feature, onPress }: Props) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const { background, foreground } = feature.ink[scheme];
  const info = feature.info?.();
  const isFull = feature.span === 'full';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${feature.title}, yakında`}
      accessibilityHint={feature.description}
      onPress={onPress}
      style={({ pressed }) => [
        styles.label,
        { backgroundColor: background, minHeight: feature.height },
        pressed && styles.pressed,
      ]}>
      <View style={[styles.frame, { borderColor: foreground }]}>
        <View style={[styles.innerFrame, { borderColor: foreground }]}>
          <Text
            style={[styles.title, isFull && styles.titleLarge, { color: foreground }]}
            numberOfLines={2}
            maxFontSizeMultiplier={1.3}>
            {feature.title.toLocaleUpperCase('tr-TR')}
          </Text>
          <View style={styles.row}>
            {info ? (
              <Text style={[styles.info, { color: foreground }]} numberOfLines={1}>
                {info}
              </Text>
            ) : (
              <View />
            )}
            <Stamp color={foreground} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  label: {
    width: '100%',
    borderRadius: 10,
    padding: Spacing.one + 2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
  frame: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 6,
    padding: 3,
  },
  innerFrame: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 3,
    padding: Spacing.two + 2,
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  title: {
    fontFamily: DisplayFont,
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: 0.8,
  },
  titleLarge: {
    fontSize: 40,
    lineHeight: 48,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  info: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '700',
  },
});
