import { router, useCanGoBack } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppName } from '@/constants/app';
import { DisplayFont, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  /** Shown under the bar; the home screen passes its greeting here. */
  children?: ReactNode;
  /** The home button is inactive on the home screen itself. */
  isHome?: boolean;
};

/** Red band at the top of every screen: back, app name, home. */
export function AppHeader({ children, isHome = false }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const canGoBack = useCanGoBack();

  return (
    <View style={[styles.band, { backgroundColor: theme.band, paddingTop: insets.top + Spacing.two }]}>
      <View style={styles.inner}>
        <View style={styles.bar}>
          <BandButton
            label="Geri"
            disabled={!canGoBack}
            onPress={() => router.back()}
            icon={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
          />
          <Text
            accessibilityRole="header"
            style={[styles.name, { color: theme.onBand }]}
            maxFontSizeMultiplier={1.4}>
            {AppName.toLocaleUpperCase('tr-TR')}
          </Text>
          <BandButton
            label="Ana sayfa"
            disabled={isHome}
            onPress={() => router.dismissTo('/')}
            icon={{ ios: 'house.fill', android: 'home', web: 'home' }}
          />
        </View>
        {children}
      </View>
    </View>
  );
}

type BandButtonProps = {
  label: string;
  disabled: boolean;
  onPress: () => void;
  icon: React.ComponentProps<typeof SymbolView>['name'];
};

function BandButton({ label, disabled, onPress, icon }: BandButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.button,
        { borderColor: theme.onBand, opacity: disabled ? 0.35 : 1 },
        pressed && { backgroundColor: 'rgba(250, 247, 240, 0.18)' },
      ]}>
      <SymbolView name={icon} size={20} weight="semibold" tintColor={theme.onBand} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  band: {
    paddingHorizontal: Spacing.four - Spacing.one,
    paddingBottom: Spacing.three,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontFamily: DisplayFont,
    fontSize: 22,
    letterSpacing: 1.4,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
