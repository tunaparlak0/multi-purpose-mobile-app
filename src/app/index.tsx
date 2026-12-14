import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { MatchboxLabel } from '@/components/matchbox-label';
import { Screen } from '@/components/screen';
import { Features } from '@/constants/features';
import { DisplayFont, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

function greeting(hour: number) {
  if (hour < 6) return 'İyi geceler.';
  if (hour < 12) return 'Günaydın.';
  if (hour < 18) return 'İyi günler.';
  return 'İyi akşamlar.';
}

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <Screen
      isHome
      headerContent={
        <View style={styles.hero}>
          <Text style={[styles.greeting, { color: theme.onBand }]}>
            {greeting(new Date().getHours())}
          </Text>
          <Text style={[styles.sub, { color: theme.onBand }]}>Bugün ne yapmak istersin?</Text>
        </View>
      }>
      <View style={styles.grid}>
        {Features.map((feature, index) => (
          <Animated.View
            key={feature.id}
            entering={FadeInDown.duration(380).delay(index * 70)}
            style={feature.span === 'full' ? styles.full : styles.half}>
            <MatchboxLabel
              feature={feature}
              onPress={() => router.push({ pathname: '/[bolum]', params: { bolum: feature.id } })}
            />
          </Animated.View>
        ))}
        <View style={[styles.slot, { borderColor: theme.slot }]}>
          <Text style={[styles.slotText, { color: theme.textSecondary }]}>
            Yeni bölümler yolda
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: Spacing.four,
    gap: Spacing.one,
  },
  greeting: {
    fontFamily: DisplayFont,
    fontSize: 44,
    lineHeight: 52,
    letterSpacing: 0.4,
  },
  sub: {
    fontSize: 17,
    opacity: 0.92,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three - Spacing.one,
  },
  full: {
    width: '100%',
  },
  half: {
    // Two halves plus the 12pt gap fill one row.
    width: '47.5%',
    flexGrow: 1,
  },
  slot: {
    width: '100%',
    minHeight: 64,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
