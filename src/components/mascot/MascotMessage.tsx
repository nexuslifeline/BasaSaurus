import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { fonts, fontSizes } from '@/constants/typography';
import { radii, spacing } from '@/constants/spacing';

interface MascotMessageProps {
  message: string;
  maxWidth?: number;
}

export function MascotMessage({ message, maxWidth = 320 }: MascotMessageProps) {
  return (
    <View style={[styles.bubble, { maxWidth }]}>
      <View style={styles.tail} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 3,
    borderColor: colors.primarySoft,
    shadowColor: colors.shadow,
    shadowOpacity: 1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  tail: {
    position: 'absolute',
    bottom: -10,
    left: 28,
    width: 18,
    height: 18,
    backgroundColor: colors.card,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primarySoft,
    transform: [{ rotate: '45deg' }],
  },
  text: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 26,
  },
});
