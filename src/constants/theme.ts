/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1C1A17',
    background: '#FAF7F0',
    backgroundElement: '#EFE9DC',
    backgroundSelected: '#E4DCCB',
    textSecondary: '#6B6457',
    band: '#C8332B',
    onBand: '#FAF7F0',
    rule: '#1C1A17',
    slot: '#CFC6B5',
  },
  dark: {
    text: '#FAF7F0',
    background: '#1C1A17',
    backgroundElement: '#2A2724',
    backgroundSelected: '#36322D',
    textSecondary: '#B5AD9E',
    band: '#A92A23',
    onBand: '#FAF7F0',
    rule: '#FAF7F0',
    slot: '#4A453D',
  },
} as const;

/** Display face for matchbox-label titles; loaded in the root layout. */
export const DisplayFont = 'Anton_400Regular';

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
