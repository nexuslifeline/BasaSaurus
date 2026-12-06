import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';

import { IconButton } from '@/components/common/IconButton';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import {
  ANSWER_CASING_HINTS,
  ANSWER_CASING_LABELS,
  ANSWER_CASING_OPTIONS,
  type AnswerCasing,
} from '@/constants/answerCasing';
import { colors } from '@/constants/colors';
import {
  QUESTIONS_PER_ROUND_OPTIONS,
  type QuestionsPerRound,
} from '@/constants/gameplay';
import { radii, spacing } from '@/constants/spacing';
import { fonts, fontSizes } from '@/constants/typography';
import { useProgress } from '@/hooks/useProgress';
import { audioService } from '@/services/audioService';
import { safeGoBack } from '@/utils/navigation';

export default function SettingsScreen() {
  const router = useRouter();
  const {
    progress,
    setSoundEnabled,
    setFeedbackSoundEnabled,
    setQuestionsPerRound,
    setAnswerCasing,
    clearProgress,
  } = useProgress();
  const [resetModalVisible, setResetModalVisible] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [resetting, setResetting] = useState(false);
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

  const openResetModal = () => {
    setResetDone(false);
    setResetModalVisible(true);
  };

  const closeResetModal = () => {
    if (resetting) {
      return;
    }
    setResetModalVisible(false);
    setResetDone(false);
  };

  /** After successful reset — acknowledge then return to Home (fresh start). */
  const finishResetAndGoHome = () => {
    if (resetting) {
      return;
    }
    setResetModalVisible(false);
    setResetDone(false);
    router.replace('/home');
  };

  const confirmReset = async () => {
    if (resetting) {
      return;
    }
    setResetting(true);
    try {
      await clearProgress();
      setResetDone(true);
    } finally {
      setResetting(false);
    }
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

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tunog</Text>
          <View style={styles.row}>
            <View style={styles.rowCopy}>
              <Text style={styles.rowLabel}>Bukas ang tunog</Text>
              <Text style={styles.rowHint}>
                Pakinggan ang pantig, salita, pangungusap, at intro ng laro
              </Text>
            </View>
            <Switch
              value={progress.soundEnabled}
              onValueChange={(value) => {
                void setSoundEnabled(value);
              }}
              trackColor={{ false: colors.locked, true: colors.primarySoft }}
              thumbColor={progress.soundEnabled ? colors.primary : colors.cream}
            />
          </View>
          <View style={styles.row}>
            <View style={styles.rowCopy}>
              <Text style={styles.rowLabel}>Tunog sa Tama / Mali</Text>
              <Text style={styles.rowHint}>
                Pakinggan ang feedback kapag tama o mali ang sagot
              </Text>
            </View>
            <Switch
              value={progress.feedbackSoundEnabled}
              onValueChange={(value) => {
                void setFeedbackSoundEnabled(value);
              }}
              disabled={!progress.soundEnabled}
              trackColor={{ false: colors.locked, true: colors.primarySoft }}
              thumbColor={
                progress.feedbackSoundEnabled ? colors.primary : colors.cream
              }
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
          <Text style={styles.sectionTitle}>Bilang ng tanong</Text>
          <Text style={styles.settingHint}>
            Ilang tanong bawat laro (pantig, buoin, hulaan, atbp.)
          </Text>
          <View style={styles.optionRow}>
            {QUESTIONS_PER_ROUND_OPTIONS.map((count) => {
              const selected = progress.questionsPerRound === count;
              return (
                <Pressable
                  key={count}
                  onPress={() => {
                    void setQuestionsPerRound(count as QuestionsPerRound);
                  }}
                  style={[styles.optionChip, selected && styles.optionChipSelected]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${count} tanong`}
                >
                  <Text
                    style={[
                      styles.optionChipText,
                      selected && styles.optionChipTextSelected,
                    ]}
                  >
                    {count}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Titik ng sagot</Text>
          <Text style={styles.settingHint}>
            Paano ipapakita ang sagot sa kahon, pantig, at salita (hal. Hanapin
            ang Larawan). Hindi binabago ang tunog.
          </Text>
          <View style={styles.optionRow}>
            {ANSWER_CASING_OPTIONS.map((casing) => {
              const selected = progress.answerCasing === casing;
              return (
                <Pressable
                  key={casing}
                  onPress={() => {
                    void setAnswerCasing(casing as AnswerCasing);
                  }}
                  style={[styles.optionChip, selected && styles.optionChipSelected]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={ANSWER_CASING_HINTS[casing]}
                >
                  <Text
                    style={[
                      styles.optionChipText,
                      selected && styles.optionChipTextSelected,
                    ]}
                  >
                    {ANSWER_CASING_LABELS[casing]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.casingHint}>
            {ANSWER_CASING_HINTS[progress.answerCasing]}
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
          label="I-RESET ANG PROGRESO"
          onPress={openResetModal}
          variant="danger"
        />
      </ScrollView>

      <Modal
        visible={resetModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeResetModal}
      >
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalBackdrop} onPress={closeResetModal} />
          <View
            style={styles.modalCard}
            accessibilityViewIsModal
            accessibilityLabel="Kumpirmahin ang reset"
          >
            {resetDone ? (
              <>
                <Text style={styles.modalTitle}>Tapos na</Text>
                <Text style={styles.modalBody}>Na-reset ang progreso.</Text>
                <PrimaryButton
                  label="Sige"
                  onPress={finishResetAndGoHome}
                  variant="primary"
                />
              </>
            ) : (
              <>
                <Text style={styles.modalTitle}>I-reset ang progreso?</Text>
                <Text style={styles.modalBody}>
                  Mawawala ang mga bituin, koleksyon, at natapos na laro.
                  Mananatili ang settings ng tunog, bilang ng tanong, at titik
                  ng sagot.
                </Text>
                <View style={styles.modalActions}>
                  <PrimaryButton
                    label="Hindi"
                    onPress={closeResetModal}
                    variant="ghost"
                    style={styles.modalActionBtn}
                    disabled={resetting}
                  />
                  <PrimaryButton
                    label={resetting ? 'Nagre-reset…' : 'Oo, i-reset'}
                    onPress={() => {
                      void confirmReset();
                    }}
                    variant="danger"
                    style={styles.modalActionBtn}
                    disabled={resetting}
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.lg,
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
  settingHint: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionChip: {
    minWidth: 64,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 3,
    borderColor: colors.creamDark,
    backgroundColor: colors.cream,
    alignItems: 'center',
  },
  optionChipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  optionChipText: {
    fontFamily: fonts.heading,
    fontSize: fontSizes.lg,
    color: colors.textSoft,
  },
  optionChipTextSelected: {
    color: colors.primaryDark,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  rowCopy: {
    flex: 1,
    gap: 4,
  },
  rowLabel: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
  },
  rowHint: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: 18,
  },
  casingHint: {
    marginTop: spacing.md,
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: 18,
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
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  modalCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 3,
    borderColor: colors.creamDark,
    padding: spacing.lg,
    gap: spacing.md,
    zIndex: 1,
  },
  modalTitle: {
    fontFamily: fonts.display,
    fontSize: fontSizes.xl,
    color: colors.text,
    textAlign: 'center',
  },
  modalBody: {
    fontFamily: fonts.bodyRegular,
    fontSize: fontSizes.md,
    color: colors.textSoft,
    textAlign: 'center',
    lineHeight: 24,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalActionBtn: {
    flex: 1,
  },
});
