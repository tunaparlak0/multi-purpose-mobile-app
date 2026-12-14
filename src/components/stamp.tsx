import { StyleSheet, Text, View } from 'react-native';

type Props = {
  color: string;
  text?: string;
  size?: 'small' | 'large';
};

/** The printed "YAKINDA" mark on sections that are not built yet. */
export function Stamp({ color, text = 'Yakında', size = 'small' }: Props) {
  const large = size === 'large';
  return (
    <View style={[styles.stamp, large && styles.stampLarge, { borderColor: color }]}>
      <Text
        style={[styles.text, large && styles.textLarge, { color }]}
        maxFontSizeMultiplier={1.3}>
        {text.toLocaleUpperCase('tr-TR')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stamp: {
    borderWidth: 1.5,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  stampLarge: {
    borderWidth: 2.5,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    transform: [{ rotate: '-4deg' }],
  },
  text: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  textLarge: {
    fontSize: 18,
    letterSpacing: 2,
  },
});
