import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { fonts } from '../../theme/typography';
import { radius, spacing } from '../../theme/spacing';

type Props = {
  size?: 'sm' | 'lg';
  light?: boolean;
};

export function BrandMark({ size = 'sm', light }: Props) {
  const large = size === 'lg';
  return (
    <View style={styles.row}>
      <View
        style={[
          styles.mark,
          large && styles.markLg,
          light && styles.markLight,
        ]}
      >
        <Text style={[styles.markText, large && styles.markTextLg, light && styles.markTextLight]}>
          S
        </Text>
      </View>
      <Text style={[styles.word, large && styles.wordLg, light && styles.wordLight]}>
        Sahay
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  mark: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markLg: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
  },
  markLight: {
    backgroundColor: colors.white,
  },
  markText: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.white,
  },
  markTextLg: {
    fontSize: 26,
  },
  markTextLight: {
    color: colors.primary,
  },
  word: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
    letterSpacing: -0.3,
  },
  wordLg: {
    fontSize: 32,
  },
  wordLight: {
    color: colors.white,
  },
});
