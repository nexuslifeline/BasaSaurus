export const mascotMessages = {
  welcome: 'Tara, magbasa tayo!',
  encourage: "Kaya mo 'yan!",
  correct: 'Tama!',
  great: 'Ang galing mo!',
  incorrect: 'Mali',
  tryAgain: 'Subukan natin ulit!',
  oneMore: 'Isa pa!',
  excellent: 'Mahusay!',
  complete: 'Natapos mo!',
  celebrate: 'Wow! Ang galing!',
  locked: 'Maglaro muna sa ibang laro!',
  comingSoon: 'Malapit na ito!',
} as const;

export const correctFeedbackPhrases = [mascotMessages.correct] as const;

export const incorrectFeedbackPhrases = [mascotMessages.incorrect] as const;

export function pickCorrectFeedback(): string {
  return mascotMessages.correct;
}

export function pickIncorrectFeedback(): string {
  return mascotMessages.incorrect;
}
