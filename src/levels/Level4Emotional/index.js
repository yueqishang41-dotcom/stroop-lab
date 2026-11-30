// 第四层 - 情绪 Stroop
// 这一层探索情绪内容对注意力的捕获

export { default as Level4Instruction } from './EmotionalInstructionPage';
export { default as Level4Experiment } from './EmotionalExperimentPage';
export { default as Level4Result } from './EmotionalResultPage';
export { useExperiment as useLevel4Experiment } from './useExperiment';
export { generateTrialSequence, generatePracticeSequence } from './trialGenerator';
export { processResults } from './dataProcessor';
export { getInterpretation, getScienceExplanation } from './interpretation';
export {
  NEUTRAL_WORDS,
  POSITIVE_WORDS,
  NEGATIVE_WORDS,
  ALL_WORDS,
  COLORS,
  COLOR_NAMES,
  CATEGORY_NAMES
} from './emotionalWords';