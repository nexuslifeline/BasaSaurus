import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { Screen } from '@/components/common/Screen';
import { Mascot } from '@/components/mascot/Mascot';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { kardDecks } from '@/data/kardDecks';
import { useContentLayout } from '@/hooks/useContentLayout';
import type { KardDeckId } from '@/types/learning';
import { safeGoBack } from '@/utils/navigation';

interface BasahinKardDeckSelectProps {
  onSelectDeck: (deckId: KardDeckId) => void;
}

export function BasahinKardDeckSelect({
  onSelectDeck,
}: BasahinKardDeckSelectProps) {
  const router = useRouter();
  const { isLandscape, introMascotSize } = useContentLayout();

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/map')}
          accessibilityLabel="Bumalik sa mapa"
        />
        <Text style={styles.topTitle}>Basahin ang Kard</Text>
        <View style={styles.topSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, isLandscape && styles.heroLandscape]}>
          <Mascot
            expression="waving"
            size={isLandscape ? Math.min(introMascotSize, 100) : 120}
          />
          <View style={styles.heroCopy}>
            <Text style={styles.heading}>Pumili ng kard</Text>
            <Text style={styles.subheading}>
              Basahin at pakinggan · lahat ng kard sa bawat set
            </Text>
          </View>
        </View>

        <View style={[styles.list, isLandscape && styles.listLandscape]}>
          {kardDecks.map((deck) => (
            <Pressable
              key={deck.id}
              onPress={() => onSelectDeck(deck.id)}
              style={({ pressed }) => [
                styles.card,
                { borderColor: deck.accentColor },
                isLandscape && styles.cardLandscape,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={deck.title}
            >
              <Text style={[styles.cardTitle, { color: deck.accentColor }]}>
                {deck.title}
              </Text>
              <Text style={styles.cardDescription}>{deck.description}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  topTitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.md,
    color: colors.text,
  },
  topSpacer: {
    width: 44,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  hero: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  heroLandscape: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  heroCopy: {
    alignItems: 'center',
    gap: spacing.xs,
    maxWidth: 320,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
    textAlign: 'center',
  },
  subheading: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textSoft,
    textAlign: 'center',
  },
  list: {
    gap: spacing.sm,
  },
  listLandscape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    padding: spacing.md,
    gap: spacing.xs,
  },
  cardLandscape: {
    width: '48%',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardTitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.xl,
  },
  cardDescription: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
  },
});
