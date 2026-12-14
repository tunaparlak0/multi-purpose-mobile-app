import { StyleSheet, Text, View } from 'react-native';

import { AppName, Author } from '@/constants/app';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Printed rule at the foot of every screen: app name and author. */
export function AppFooter() {
  const theme = useTheme();

  return (
    <View style={styles.wrap}>
      <View style={[styles.footer, { borderTopColor: theme.rule }]}>
        <Text style={[styles.text, { color: theme.textSecondary }]}>{AppName}</Text>
        <Text style={[styles.text, { color: theme.text }]}>{Author}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  footer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    borderTopWidth: 2,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
  },
});
