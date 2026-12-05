export const mascotMessages = {
  welcome: 'Tara, magbasa tayo!',
  homeGreeting: 'Handa ka na bang magbasa?',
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

export const correctFeedbackPhrases = [
  mascotMessages.correct,
  mascotMessages.great,
] as const;

export const incorrectFeedbackPhrases = [
  mascotMessages.incorrect,
  mascotMessages.tryAgain,
] as const;

export function pickCorrectFeedback(): string {
  return correctFeedbackPhrases[
    Math.floor(Math.random() * correctFeedbackPhrases.length)
  ];
}

export function pickIncorrectFeedback(): string {
  return incorrectFeedbackPhrases[
    Math.floor(Math.random() * incorrectFeedbackPhrases.length)
  ];
}
