import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { colors } from '@/constants/colors';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useProgress } from '@/hooks/useProgress';
import { audioService } from '@/services/audioService';
import { safeGoBack } from '@/utils/navigation';

export default function SettingsScreen() {
  const router = useRouter();
  const { progress, setSoundEnabled, clearProgress } = useProgress();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [hasFilipinoVoice, setHasFilipinoVoice] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    audioService.hasFilipinoVoice().then((available) => {
      if (mounted) {
        setHasFilipinoVoice(available);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);


  const handleReset = () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      return;
    }

    Alert.alert(
      'I-reset ang progreso?',
      'Mawawala ang mga bituin at koleksyon. Sigurado ka ba?',
      [
        {
          text: 'Hindi',
          style: 'cancel',
          onPress: () => setConfirmingReset(false),
        },
        {
          text: 'Oo, i-reset',
          style: 'destructive',
          onPress: async () => {
            await clearProgress();
            setConfirmingReset(false);
            Alert.alert('Tapos na', 'Na-reset ang progreso.');
          },
        },
      ],
    );
  };

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => safeGoBack(router, '/home')}
          accessibilityLabel="Bumalik"
        />
        <Text style={styles.title}>Para sa Magulang</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tunog</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Bukas ang tunog</Text>
          <Switch
            value={progress.soundEnabled}
            onValueChange={(value) => {
              void setSoundEnabled(value);
            }}
            trackColor={{ false: colors.locked, true: colors.primarySoft }}
            thumbColor={progress.soundEnabled ? colors.primary : colors.cream}
          />
        </View>
        {hasFilipinoVoice ? (
          <Text style={styles.voiceNote}>
            Gumagamit ang app ng naka-record na Filipino audio para sa mga
            salita, pantig, at feedback.
          </Text>
        ) : hasFilipinoVoice === false ? (
          <Text style={styles.voiceNote}>
            Walang Filipino audio/voice sa device na ito. Pansamantalang
            English TTS ang maaaring gamitin.
          </Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Progreso</Text>
        <Text style={styles.stat}>Bituin: {progress.totalStars}</Text>
        <Text style={styles.stat}>Antas: {progress.currentLevel}</Text>
        <Text style={styles.stat}>
          Natapos na tanong: {progress.completedQuestions}
        </Text>
        <Text style={styles.stat}>
          Dinosaur: {progress.unlockedDinosaurIds.length}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tungkol</Text>
        <Text style={styles.about}>
          Basa-Saurus — Tara, magbasa kasama ang mga dinosaur! Offline na
          laro sa pagbasa para sa batang 4–6 taong gulang.
        </Text>
      </View>

      <PrimaryButton
        label={confirmingReset ? 'KUMPIRMAHIN ANG RESET' : 'I-RESET ANG PROGRESO'}
        onPress={handleReset}
        variant={confirmingReset ? 'secondary' : 'ghost'}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
  },
  spacer: {
    width: 52,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 3,
    borderColor: colors.creamDark,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
  },
  stat: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    marginBottom: spacing.xs,
  },
  about: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    lineHeight: 24,
  },
  voiceNote: {
    marginTop: spacing.md,
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: 20,
  },
});
